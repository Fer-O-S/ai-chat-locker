// Crea elementos sin innerHTML: algunos sitios exigen Trusted Types
ACL.el = function (tag, props = {}, children = []) {
    const element = document.createElement(tag);
    for (const [name, value] of Object.entries(props)) {
        if (name === "class") element.className = value;
        else if (name === "text") element.textContent = value;
        else element.setAttribute(name, value);
    }
    element.append(...children);
    return element;
};

ACL.svgEl = function (tag, attrs = {}, children = []) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
    node.append(...children);
    return node;
};

ACL.lockIcon = function () {
    const svg = ACL.svgEl("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.9",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true",
        class: "acl-icon"
    }, [
        ACL.svgEl("path", { class: "acl-lock-shackle", d: "M8 11V7.8a4 4 0 0 1 8 0V11" }),
        ACL.svgEl("rect", { class: "acl-lock-body", x: "5", y: "11", width: "14", height: "10", rx: "2.5" }),
        ACL.svgEl("circle", { cx: "12", cy: "15.4", r: "1.2", fill: "currentColor", stroke: "none" }),
        ACL.svgEl("path", { d: "M12 16.5v1.6" })
    ]);
    return ACL.el("span", { class: "acl-badge", "aria-hidden": "true" }, [svg]);
};

ACL.eyeIcon = function (visible) {
    const children = visible
        ? [
            ACL.svgEl("path", { d: "M3 3l18 18" }),
            ACL.svgEl("path", { d: "M10.6 10.6a2 2 0 0 0 2.8 2.8" }),
            ACL.svgEl("path", { d: "M9.9 5.1A10.4 10.4 0 0 1 12 5c4.8 0 8.5 3.2 9.8 7a10.6 10.6 0 0 1-4.1 5.2" }),
            ACL.svgEl("path", { d: "M6.5 6.5A10.6 10.6 0 0 0 2.2 12c1.3 3.8 5 7 9.8 7 1.5 0 2.9-.3 4.2-.9" })
        ]
        : [
            ACL.svgEl("path", { d: "M2.2 12C3.5 8.2 7.2 5 12 5s8.5 3.2 9.8 7c-1.3 3.8-5 7-9.8 7s-8.5-3.2-9.8-7z" }),
            ACL.svgEl("circle", { cx: "12", cy: "12", r: "3" })
        ];
    return ACL.svgEl("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.9",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true"
    }, children);
};

ACL.smallIcon = function (kind) {
    const paths = kind === "shield"
        ? [
            ACL.svgEl("path", { d: "M12 3l7 3v5c0 4.6-3 8.5-7 10-4-1.5-7-5.4-7-10V6l7-3z" }),
            ACL.svgEl("path", { d: "M9.5 12l1.8 1.8 3.6-3.8" })
        ]
        : [
            ACL.svgEl("path", { d: "M8 11V8a4 4 0 0 1 8 0v3" }),
            ACL.svgEl("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2" })
        ];
    return ACL.svgEl("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.9",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true",
        class: "acl-btn-icon"
    }, paths);
};

// Formulario de PIN con botón inline para mostrar/ocultar, errores accesibles,
// animación de sacudida en fallo y cuenta atrás.
// validate(values) devuelve { field, message } o null.
// submit(values) devuelve la respuesta del service worker.
ACL.createPinForm = function ({ fields, submitLabel, validate, submit, onSuccess, onStateChange }) {
    const error = ACL.el("p", { class: "acl-error", id: "acl-error", role: "alert" });
    const button = ACL.el("button", { class: "acl-primary", type: "submit", text: submitLabel });
    const inputs = {};
    const wraps = {};
    const toggles = [];
    const firstField = fields[0].name;
    let pinsVisible = false;
    let busy = false;
    let countdown = null;
    let successTimer = null;

    function notifyState(state) {
        if (onStateChange) onStateChange(state);
    }

    function syncVisibility() {
        const type = pinsVisible ? "text" : "password";
        const label = pinsVisible
            ? (fields.length > 1 ? "Ocultar los PIN" : "Ocultar PIN")
            : (fields.length > 1 ? "Mostrar los PIN" : "Mostrar PIN");
        for (const input of Object.values(inputs)) input.type = type;
        for (const toggle of toggles) {
            toggle.setAttribute("aria-label", label);
            toggle.setAttribute("aria-pressed", String(pinsVisible));
            toggle.title = label;
            toggle.replaceChildren(ACL.eyeIcon(pinsVisible));
        }
    }

    const rows = fields.map(({ name, label }) => {
        const id = `acl-${name}`;
        inputs[name] = ACL.el("input", {
            class: "acl-input",
            id,
            type: "password",
            autocomplete: "off",
            spellcheck: "false",
            maxlength: ACL.MAX_PIN_LENGTH,
            "aria-describedby": "acl-error"
        });
        const toggle = ACL.el("button", {
            class: "acl-toggle-vis",
            type: "button"
        });
        toggle.addEventListener("click", () => {
            pinsVisible = !pinsVisible;
            syncVisibility();
            inputs[name].focus();
        });
        toggles.push(toggle);
        wraps[name] = ACL.el("div", { class: "acl-input-wrap" }, [inputs[name], toggle]);
        return ACL.el("div", { class: "acl-field" }, [
            ACL.el("label", { class: "acl-label", for: id, text: label }),
            wraps[name]
        ]);
    });

    syncVisibility();

    const form = ACL.el("form", { class: "acl-form", novalidate: "" }, [
        ...rows,
        error,
        button
    ]);

    function clearError() {
        if (countdown) return;
        error.textContent = "";
        for (const input of Object.values(inputs)) input.removeAttribute("aria-invalid");
        notifyState("idle");
    }

    function shakeField(field) {
        const wrap = wraps[field];
        if (!wrap) return;
        wrap.classList.remove("is-shaking");
        void wrap.offsetWidth;
        wrap.classList.add("is-shaking");
    }

    function showError(message, field) {
        error.textContent = message;
        inputs[field].setAttribute("aria-invalid", "true");
        shakeField(field);
        notifyState("error");
        inputs[field].focus();
    }

    function setButton(text, disabled, stateClass = "") {
        button.textContent = text;
        button.disabled = disabled;
        button.classList.toggle("is-loading", stateClass === "loading");
        button.classList.toggle("is-success", stateClass === "success");
        button.classList.toggle("is-countdown", stateClass === "countdown");
    }

    function wait(ms) {
        const end = Date.now() + ms;
        clearInterval(countdown);
        error.textContent = "Demasiados intentos fallidos.";
        notifyState("error");

        function tick() {
            const seconds = Math.ceil((end - Date.now()) / 1000);
            if (seconds > 0) {
                const label = seconds >= 60 ? `${Math.floor(seconds / 60)} min ${seconds % 60} s` : `${seconds} s`;
                setButton(`Espera ${label}`, true, "countdown");
                return;
            }
            clearInterval(countdown);
            countdown = null;
            setButton(submitLabel, false);
            clearError();
        }

        countdown = setInterval(tick, 1000);
        tick();
    }

    function hidePins() {
        pinsVisible = false;
        syncVisibility();
    }

    form.addEventListener("submit", async event => {
        event.preventDefault();
        if (busy || countdown || successTimer) return;
        clearError();

        const values = Object.fromEntries(fields.map(({ name }) => [name, inputs[name].value]));
        const empty = fields.find(({ name }) => !values[name]);
        const problem = empty
            ? { field: empty.name, message: "Completa este campo." }
            : validate && validate(values);
        if (problem) {
            showError(problem.message, problem.field);
            return;
        }

        busy = true;
        setButton("Comprobando…", true, "loading");
        notifyState("busy");
        const response = await submit(values);
        busy = false;

        if (response.ok) {
            form.reset();
            hidePins();
            setButton("Listo", true, "success");
            notifyState("success");
            const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (reduced) {
                setButton(submitLabel, false);
                onSuccess(values);
                return;
            }
            successTimer = setTimeout(() => {
                successTimer = null;
                setButton(submitLabel, false);
                onSuccess(values);
            }, 220);
            return;
        }

        setButton(submitLabel, false);
        if (response.reason === "locked") {
            inputs[firstField].value = "";
            wait(response.retryAfterMs);
            return;
        }
        if (response.reason === "wrong-pin") inputs[firstField].value = "";
        showError(ACL.errorText(response), firstField);
    });

    form.addEventListener("input", clearError);

    return {
        element: form,
        clearError,
        wait,
        focus: () => inputs[firstField].focus(),
        destroy: () => {
            clearInterval(countdown);
            clearTimeout(successTimer);
            successTimer = null;
        }
    };
};

ACL.NEW_PIN_FIELDS = [
    { name: "newPin", label: "PIN nuevo" },
    { name: "repeatPin", label: "Repite el PIN" }
];

ACL.validateNewPinPair = function (values) {
    const message = ACL.validateNewPin(values.newPin);
    if (message) return { field: "newPin", message };
    if (values.newPin !== values.repeatPin) return { field: "repeatPin", message: "Los PIN no coinciden." };
    return null;
};
