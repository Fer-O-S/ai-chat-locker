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
    const tickAttrs = {
        stroke: "currentColor",
        "stroke-width": "2",
        "stroke-linecap": "round"
    };
    const svg = ACL.svgEl("svg", {
        viewBox: "0 0 80 80",
        fill: "none",
        "aria-hidden": "true",
        class: "acl-icon"
    }, [
        ACL.svgEl("circle", {
            class: "acl-emblem-well",
            cx: "40",
            cy: "40",
            r: "36.5",
            "stroke-width": "2"
        }),
        ACL.svgEl("g", { class: "acl-emblem-ticks" }, [
            ACL.svgEl("line", { x1: "40", y1: "8.5", x2: "40", y2: "12.5", ...tickAttrs }),
            ACL.svgEl("line", { x1: "71.5", y1: "40", x2: "67.5", y2: "40", ...tickAttrs }),
            ACL.svgEl("line", { x1: "40", y1: "71.5", x2: "40", y2: "67.5", ...tickAttrs }),
            ACL.svgEl("line", { x1: "8.5", y1: "40", x2: "12.5", y2: "40", ...tickAttrs })
        ]),
        ACL.svgEl("g", { class: "acl-emblem-dial" }, [
            ACL.svgEl("path", {
                d: "M 40 14.5 A 25.5 25.5 0 0 1 65.5 40",
                stroke: "currentColor",
                "stroke-width": "2.4",
                "stroke-linecap": "round"
            }),
            ACL.svgEl("path", {
                d: "M 40 65.5 A 25.5 25.5 0 0 1 14.5 40",
                stroke: "currentColor",
                "stroke-width": "2.4",
                "stroke-linecap": "round"
            }),
            ACL.svgEl("circle", { cx: "14.5", cy: "40", r: "2.2", fill: "currentColor" }),
            ACL.svgEl("circle", { cx: "65.5", cy: "40", r: "2.2", fill: "currentColor" })
        ]),
        ACL.svgEl("g", { class: "acl-emblem-core" }, [
            ACL.svgEl("path", {
                class: "acl-lock-shackle acl-emblem-shackle",
                d: "M 32.5 39 V 33 A 7.5 7.5 0 0 1 47.5 33 V 39",
                stroke: "currentColor",
                "stroke-width": "3",
                "stroke-linecap": "round"
            }),
            ACL.svgEl("path", {
                class: "acl-lock-body acl-emblem-body",
                d: "M 29.5 39 H 50.5 L 53.5 42 V 53.5 L 50.5 56.5 H 29.5 L 26.5 53.5 V 42 Z",
                stroke: "currentColor",
                "stroke-width": "2.5",
                "stroke-linejoin": "round"
            }),
            ACL.svgEl("circle", { cx: "40", cy: "46.2", r: "2.3", fill: "currentColor" }),
            ACL.svgEl("line", {
                x1: "40",
                y1: "48.4",
                x2: "40",
                y2: "52.2",
                stroke: "currentColor",
                "stroke-width": "2.4",
                "stroke-linecap": "round"
            })
        ])
    ]);
    return ACL.el("span", { class: "acl-badge", "aria-hidden": "true" }, [svg]);
};

ACL.eyeIcon = function (visible) {
    const children = visible
        ? [
            ACL.svgEl("path", { d: "M3.5 3.5L20.5 20.5" }),
            ACL.svgEl("path", { d: "M10.4 10.4a2.25 2.25 0 0 0 3.2 3.2" }),
            ACL.svgEl("path", { d: "M9.6 6.1A9.8 9.8 0 0 1 12 5.75c4.4 0 8.1 2.55 9.75 6.25a10.4 10.4 0 0 1-3.85 4.6" }),
            ACL.svgEl("path", { d: "M6.4 7.2A10.4 10.4 0 0 0 2.25 12c1.65 3.7 5.35 6.25 9.75 6.25 1.55 0 3-.32 4.35-.9" })
        ]
        : [
            ACL.svgEl("path", { d: "M2.25 12C3.9 8.3 7.6 5.75 12 5.75S20.1 8.3 21.75 12C20.1 15.7 16.4 18.25 12 18.25S3.9 15.7 2.25 12Z" }),
            ACL.svgEl("circle", { cx: "12", cy: "12", r: "3" })
        ];
    return ACL.svgEl("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.8",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true"
    }, children);
};

ACL.smallIcon = function (kind) {
    let paths;
    if (kind === "shield") {
        paths = [
            ACL.svgEl("path", { d: "M12 3.2L18.5 5.8V11.2C18.5 15.6 15.7 19.2 12 20.8C8.3 19.2 5.5 15.6 5.5 11.2V5.8L12 3.2Z" }),
            ACL.svgEl("path", { d: "M9.5 12.1L11.2 13.8L14.8 10.2" })
        ];
    } else if (kind === "sliders" || kind === "settings") {
        paths = [
            ACL.svgEl("path", { d: "M4 7H8.5M12.5 7H20" }),
            ACL.svgEl("circle", { cx: "10.5", cy: "7", r: "2" }),
            ACL.svgEl("path", { d: "M4 12H13.5M17.5 12H20" }),
            ACL.svgEl("circle", { cx: "15.5", cy: "12", r: "2" }),
            ACL.svgEl("path", { d: "M4 17H7.5M11.5 17H20" }),
            ACL.svgEl("circle", { cx: "9.5", cy: "17", r: "2" })
        ];
    } else {
        paths = [
            ACL.svgEl("path", { d: "M8.5 11V8A3.5 3.5 0 0 1 15.5 8V11" }),
            ACL.svgEl("path", { d: "M6.5 11H17.5L19 12.5V19L17.5 20.5H6.5L5 19V12.5Z" })
        ];
    }
    return ACL.svgEl("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.8",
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
        error.textContent = "Demasiados intentos fallidos. Espera a que termine la cuenta regresiva.";
        notifyState("countdown");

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
        // Enviando el PIN o mostrando el acierto
        isSubmitting: () => busy || successTimer !== null,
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
