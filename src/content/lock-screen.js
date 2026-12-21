// Pantalla de bloqueo dentro de un Shadow DOM cerrado y un <dialog> modal,
// para quedar por encima de los modales del sitio y aislada de sus estilos.
ACL.createLockScreen = function ({ onUnlock }) {
    const host = document.createElement("ai-chat-locker");
    const root = host.attachShadow({ mode: "closed" });
    root.adoptedStyleSheets = [ACL.createStyleSheet()];

    const brand = ACL.el("div", { class: "acl-lock-brand" }, [
        ACL.smallIcon("lock"),
        ACL.el("span", { text: "AI Chat Locker" })
    ]);
    const settingsBtn = ACL.el("button", {
        type: "button",
        class: "acl-lock-settings",
        hidden: ""
    }, [ACL.smallIcon("sliders"), "Ajustes"]);
    settingsBtn.addEventListener("click", () => ACL.send({ type: "open-settings" }));

    const bar = ACL.el("div", { class: "acl-lock-bar" }, [brand, settingsBtn]);

    const badge = ACL.lockIcon();
    const title = ACL.el("h1", { class: "acl-title", id: "acl-title" });
    const text = ACL.el("p", { class: "acl-text", id: "acl-text" });
    const head = ACL.el("header", { class: "acl-head acl-lock-head" }, [badge, title, text]);
    const contextAction = ACL.el("div", { class: "acl-lock-context-action", hidden: "" });
    const context = ACL.el("section", { class: "acl-lock-context" }, [head, contextAction]);

    const panelBody = ACL.el("div", { class: "acl-lock-panel-body" });
    const panel = ACL.el("section", { class: "acl-lock-panel", hidden: "" }, [panelBody]);

    const stage = ACL.el("div", { class: "acl-lock-stage" }, [context, panel]);
    const shell = ACL.el("div", { class: "acl-lock-shell", "data-mode": "loading" }, [bar, stage]);
    const dialog = ACL.el("dialog", {
        class: "acl-root acl-screen",
        "aria-labelledby": "acl-title",
        "aria-describedby": "acl-text"
    }, [shell]);
    root.append(dialog);

    let form = null;
    let shown = false;
    let mode = "loading";
    let loadingShown = false;
    let loadingTimer = null;

    function clearLoadingTimer() {
        if (loadingTimer !== null) {
            clearTimeout(loadingTimer);
            loadingTimer = null;
        }
    }

    function scheduleLoadingReveal() {
        clearLoadingTimer();
        loadingShown = false;
        if (!shown || mode !== "loading") return;
        loadingTimer = setTimeout(() => {
            loadingTimer = null;
            if (shown && mode === "loading") loadingShown = true;
        }, 500);
    }

    function animateView(target, shouldAnimate) {
        target.classList.remove("acl-view");
        if (!shouldAnimate) return;
        void target.offsetWidth;
        target.classList.add("acl-view");
    }

    function resolveSiteContext() {
        const hostname = location.hostname.toLowerCase();
        const site = ACL.siteByHost(hostname);
        if (site) return { label: site.label, isAI: true };
        if (hostname === "www.instagram.com" || hostname === "instagram.com") {
            return { label: "Instagram", isAI: false };
        }
        return { label: null, isAI: false };
    }

    function setBadgeState(state) {
        badge.classList.remove("is-loading", "is-error", "is-countdown", "is-unlocked");
        if (state === "loading" || state === "busy") {
            badge.classList.add("is-loading");
        } else if (state === "error") {
            void badge.offsetWidth;
            badge.classList.add("is-error");
        } else if (state === "countdown") {
            badge.classList.add("is-countdown");
        } else if (state === "success") {
            badge.classList.add("is-unlocked");
        }
    }

    function focusTarget() {
        if (form) {
            form.focus();
            return;
        }
        if (!contextAction.hidden) {
            const actionButton = contextAction.querySelector(".acl-primary");
            if (actionButton) actionButton.focus();
        }
    }

    function isPlaced() {
        return host.isConnected && host.parentNode === document.documentElement;
    }

    function open() {
        if (!document.documentElement) return;
        if (!isPlaced()) document.documentElement.append(host);
        // Un dialog que salió del DOM puede conservar "open" sin ser modal
        if (dialog.open && !dialog.matches(":modal")) dialog.close();
        if (!dialog.open) dialog.showModal();
        focusTarget();
    }

    dialog.addEventListener("cancel", event => event.preventDefault());
    dialog.addEventListener("close", () => {
        if (shown && !dialog.open) open();
    });

    function render(newMode, titleText, bodyText, {
        formOptions = null,
        panelExtra = [],
        contextActions = []
    } = {}) {
        mode = newMode;
        shell.setAttribute("data-mode", mode);
        // En un chat público la carga dura un instante: el contenido solo aparece si se alarga
        shell.classList.toggle("acl-delayed", mode === "loading");

        let animateContent = false;
        if (mode === "loading") {
            shell.removeAttribute("data-revealed");
            if (shown) {
                scheduleLoadingReveal();
            } else {
                clearLoadingTimer();
                loadingShown = false;
            }
        } else {
            clearLoadingTimer();
            const alreadyVisible = loadingShown || shell.hasAttribute("data-revealed");
            loadingShown = false;
            shell.setAttribute("data-revealed", alreadyVisible ? "steady" : "enter");
            animateContent = alreadyVisible;
        }

        setBadgeState(mode === "loading" ? "loading" : mode === "unavailable" ? "error" : "idle");

        if (form) form.destroy();
        form = formOptions
            ? ACL.createPinForm({ ...formOptions, onStateChange: setBadgeState })
            : null;

        title.textContent = titleText;
        text.textContent = bodyText;

        settingsBtn.hidden = mode !== "unlock";

        contextAction.replaceChildren(...contextActions);
        contextAction.hidden = contextActions.length === 0;
        animateView(contextAction, animateContent && !contextAction.hidden);

        const panelNodes = [...(form ? [form.element] : []), ...panelExtra];
        panelBody.replaceChildren(...panelNodes);
        panel.hidden = panelNodes.length === 0;
        animateView(panelBody, animateContent && !panel.hidden);

        if (shown) focusTarget();
    }

    return {
        host,
        // Falso en la pestaña que está creando el PIN: ella misma se desbloquea al terminar
        isWaitingForSetup: () => mode === "setup" && !form.isSubmitting(),

        show() {
            const wasShown = shown;
            shown = true;
            open();
            if (!wasShown && mode === "loading") scheduleLoadingReveal();
        },

        hide() {
            shown = false;
            clearLoadingTimer();
            loadingShown = false;
            dialog.close();
            host.remove();
            shell.removeAttribute("data-revealed");
            render("loading", "", "");
        },

        // Restaura la pantalla si algo la quitó o alteró
        ensure() {
            if (!shown) return;
            for (const name of host.getAttributeNames()) host.removeAttribute(name);
            if (!isPlaced() || !dialog.matches(":modal")) open();
        },

        focus() {
            if (shown && !root.activeElement) focusTarget();
        },

        clearError() {
            if (form) form.clearError();
        },

        renderLoading() {
            render("loading", "Comprobando protección", "Verificando el estado de esta pestaña.");
        },

        renderUnavailable() {
            const reload = ACL.el("button", { class: "acl-primary", type: "button", text: "Recargar página" });
            reload.addEventListener("click", () => location.reload());
            render("unavailable", "La extensión no responde", "Recarga la página para reconectar AI Chat Locker.", {
                contextActions: [reload]
            });
        },

        renderSetup() {
            const hint = ACL.el("p", {
                class: "acl-lock-hint",
                text: "El PIN no se puede recuperar si lo olvidas."
            });
            render(
                "setup",
                "Crea tu PIN",
                `Protegerá tus sesiones en este navegador. Usa entre ${ACL.MIN_PIN_LENGTH} y ${ACL.MAX_PIN_LENGTH} caracteres: números, letras o una frase corta.`,
                {
                    formOptions: {
                        fields: ACL.NEW_PIN_FIELDS,
                        submitLabel: "Guardar PIN",
                        validate: ACL.validateNewPinPair,
                        submit: values => ACL.send({ type: "create-pin", pin: values.newPin }),
                        onSuccess: onUnlock
                    },
                    panelExtra: [hint]
                }
            );
        },

        // onLeave: salida hacia el resto del sitio cuando solo está bloqueado un chat
        renderUnlock({ retryAfterMs, onLeave }) {
            const siteInfo = resolveSiteContext();
            const titleText = onLeave
                ? (siteInfo.label ? `Este chat de ${siteInfo.label} está protegido` : "Este chat está protegido")
                : (siteInfo.label ? `${siteInfo.label} está protegido` : "Este sitio está protegido");
            const bodyText = onLeave
                ? "Los demás chats siguen disponibles."
                : (siteInfo.isAI ? "Escribe tu PIN para volver a tus conversaciones." : "Escribe tu PIN para volver a esta sesión.");

            const panelExtra = [];
            if (onLeave) {
                const leave = ACL.el("button", { class: "acl-secondary", type: "button", text: "Salir de este chat" });
                leave.addEventListener("click", onLeave);
                panelExtra.push(leave);
            }
            const help = ACL.el("details", { class: "acl-help" }, [
                ACL.el("summary", { text: "¿Olvidaste tu PIN?" }),
                ACL.el("p", { text: "El PIN no se puede recuperar. Quita AI Chat Locker en las extensiones del navegador y vuelve a instalarlo para crear uno nuevo." })
            ]);
            panelExtra.push(help);

            render("unlock", titleText, bodyText, {
                formOptions: {
                    fields: [{ name: "pin", label: "PIN" }],
                    submitLabel: "Desbloquear",
                    submit: values => ACL.send({ type: "verify-pin", pin: values.pin }),
                    onSuccess: onUnlock
                },
                panelExtra
            });
            if (retryAfterMs > 0) form.wait(retryAfterMs);
        }
    };
};
