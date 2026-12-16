// Estilos comunes de la pantalla de bloqueo y del popup. Se aplican con
// adoptedStyleSheets para no depender de la CSP de cada sitio.
ACL.createStyleSheet = function () {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(`
        :root {
            color-scheme: light dark;
        }

        :host {
            display: block !important;
            visibility: visible !important;
            opacity: 1 !important;
        }

        .acl-root {
            --page: #f4f6fb;
            --glow-1: rgba(99, 102, 241, 0.16);
            --glow-2: rgba(14, 165, 233, 0.13);
            --glow-3: rgba(168, 85, 247, 0.08);
            --card: rgba(255, 255, 255, 0.90);
            --card-solid: #ffffff;
            --card-border: rgba(15, 23, 42, 0.08);
            --card-highlight: rgba(255, 255, 255, 0.95);
            --card-shadow:
                0 1px 2px rgba(15, 23, 42, 0.05),
                0 20px 44px -12px rgba(15, 23, 42, 0.14),
                0 0 0 1px rgba(15, 23, 42, 0.04);
            --text: #0f172a;
            --muted: #526075;
            --line: rgba(15, 23, 42, 0.14);
            --line-hover: rgba(15, 23, 42, 0.28);
            --soft: #eef2f7;
            --soft-hover: #e2e8f0;
            --input-bg: #f8fafc;
            --accent: #4f46e5;
            --accent-2: #6366f1;
            --accent-hover: #4338ca;
            --accent-text: #4338ca;
            --accent-soft: rgba(79, 70, 229, 0.10);
            --accent-soft-hover: rgba(79, 70, 229, 0.16);
            --accent-border: rgba(79, 70, 229, 0.26);
            --accent-ring: rgba(79, 70, 229, 0.24);
            --accent-shadow: 0 8px 20px -6px rgba(79, 70, 229, 0.45);
            --on-accent: #ffffff;
            --danger: #be123c;
            --danger-bg: rgba(225, 29, 72, 0.08);
            --danger-border: rgba(225, 29, 72, 0.24);
            --danger-ring: rgba(225, 29, 72, 0.20);
            --ok: #047857;
            --ok-2: #059669;
            --ok-bg: rgba(5, 150, 105, 0.10);
            --ok-border: rgba(5, 150, 105, 0.26);
            --warn: #b45309;
            --warn-bg: rgba(217, 119, 6, 0.11);
            --warn-border: rgba(217, 119, 6, 0.28);
            --site-chatgpt: #10a37f;
            --site-claude: #d97757;
            --site-gemini: #3b82f6;
            --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
            --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
            color: var(--text);
            color-scheme: light dark;
            font: 400 14.5px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
            -webkit-font-smoothing: antialiased;
            text-align: left;
        }

        @media (prefers-color-scheme: dark) {
            .acl-root {
                --page: #090b12;
                --glow-1: rgba(99, 102, 241, 0.24);
                --glow-2: rgba(20, 184, 166, 0.15);
                --glow-3: rgba(139, 92, 246, 0.13);
                --card: rgba(18, 22, 34, 0.86);
                --card-solid: #121622;
                --card-border: rgba(148, 163, 184, 0.14);
                --card-highlight: rgba(255, 255, 255, 0.08);
                --card-shadow:
                    0 2px 4px rgba(0, 0, 0, 0.38),
                    0 24px 56px -12px rgba(0, 0, 0, 0.72),
                    0 0 42px -14px rgba(99, 102, 241, 0.18);
                --text: #f4f6fb;
                --muted: #94a3b8;
                --line: rgba(148, 163, 184, 0.20);
                --line-hover: rgba(148, 163, 184, 0.38);
                --soft: rgba(30, 38, 56, 0.85);
                --soft-hover: rgba(41, 51, 74, 0.95);
                --input-bg: rgba(9, 11, 18, 0.62);
                --accent: #6366f1;
                --accent-2: #818cf8;
                --accent-hover: #7578f8;
                --accent-text: #a5b4fc;
                --accent-soft: rgba(99, 102, 241, 0.16);
                --accent-soft-hover: rgba(99, 102, 241, 0.24);
                --accent-border: rgba(129, 140, 248, 0.32);
                --accent-ring: rgba(129, 140, 248, 0.32);
                --accent-shadow: 0 8px 24px -6px rgba(99, 102, 241, 0.54);
                --on-accent: #ffffff;
                --danger: #fda4af;
                --danger-bg: rgba(244, 63, 94, 0.13);
                --danger-border: rgba(251, 113, 133, 0.28);
                --danger-ring: rgba(251, 113, 133, 0.25);
                --ok: #6ee7b7;
                --ok-2: #10b981;
                --ok-bg: rgba(16, 185, 129, 0.14);
                --ok-border: rgba(52, 211, 153, 0.28);
                --warn: #fcd34d;
                --warn-bg: rgba(245, 158, 11, 0.14);
                --warn-border: rgba(251, 191, 36, 0.30);
                --site-chatgpt: #34d399;
                --site-claude: #fb923c;
                --site-gemini: #60a5fa;
            }
        }

        .acl-root, .acl-root * { box-sizing: border-box; }
        .acl-root [hidden] { display: none !important; }

        /* Pantalla completa (bloqueo y página de opciones) con fondo aurora */
        .acl-screen,
        .acl-page {
            isolation: isolate;
            background-color: var(--page);
        }

        .acl-screen::before,
        .acl-page::before {
            content: "";
            position: fixed;
            inset: -25%;
            z-index: -1;
            pointer-events: none;
            background:
                radial-gradient(circle at 22% 24%, var(--glow-1) 0%, transparent 48%),
                radial-gradient(circle at 78% 76%, var(--glow-2) 0%, transparent 46%),
                radial-gradient(circle at 72% 22%, var(--glow-3) 0%, transparent 42%);
            animation: acl-aurora 18s ease-in-out infinite alternate;
            will-change: transform;
        }

        .acl-screen {
            position: fixed;
            inset: 0;
            width: 100vw;
            height: 100vh;
            max-width: none;
            max-height: none;
            margin: 0;
            padding: 24px;
            border: none;
            overflow: auto;
        }

        .acl-screen[open] {
            display: flex;
            animation: acl-fade-in 220ms var(--ease-out) both;
        }

        .acl-screen::backdrop {
            background: var(--page);
        }

        .acl-page {
            display: flex;
            min-height: 100vh;
            margin: 0;
            padding: 24px;
        }

        /* Tarjeta principal */
        .acl-card {
            position: relative;
            width: 100%;
            max-width: 384px;
            margin: auto;
            padding: 30px 28px 28px;
            background: var(--card);
            border: 1px solid var(--card-border);
            border-radius: 20px;
            box-shadow: inset 0 1px 0 var(--card-highlight), var(--card-shadow);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            animation: acl-card-in 380ms var(--ease-out) both;
        }

        .acl-card.acl-delayed {
            animation: acl-appear 0s 0.5s both;
        }

        /* Encabezado e insignia animada del candado */
        .acl-head {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
        }

        .acl-badge {
            position: relative;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 48px;
            height: 48px;
            margin-bottom: 16px;
            border-radius: 14px;
            background: linear-gradient(135deg, var(--accent-soft) 0%, transparent 100%);
            border: 1px solid var(--accent-border);
            color: var(--accent-text);
            box-shadow: 0 6px 16px -6px var(--accent-ring);
            transition:
                background-color 260ms var(--ease-out),
                border-color 260ms var(--ease-out),
                color 260ms var(--ease-out),
                box-shadow 260ms var(--ease-out),
                transform 320ms var(--ease-spring);
        }

        .acl-badge::after {
            content: "";
            position: absolute;
            inset: -4px;
            border-radius: 18px;
            border: 1.5px solid var(--accent);
            opacity: 0;
            pointer-events: none;
        }

        .acl-badge.is-loading::after {
            animation: acl-pulse-ring 1.7s var(--ease-out) infinite;
        }

        .acl-badge.is-error {
            background: var(--danger-bg);
            border-color: var(--danger-border);
            color: var(--danger);
            box-shadow: 0 6px 16px -6px var(--danger-ring);
            animation: acl-shake 360ms ease-in-out;
        }

        .acl-badge.is-unlocked {
            background: var(--ok-bg);
            border-color: var(--ok-border);
            color: var(--ok);
            box-shadow: 0 8px 22px -6px var(--ok-border);
            transform: scale(1.06);
        }

        .acl-icon {
            display: block;
            width: 24px;
            height: 24px;
            overflow: visible;
        }

        .acl-lock-shackle {
            transform-origin: 16px 11px;
            transition: transform 300ms var(--ease-spring);
        }

        .acl-badge.is-unlocked .acl-lock-shackle {
            transform: translateY(-2.4px) rotate(18deg);
        }

        .acl-badge.is-loading .acl-icon {
            animation: acl-breathe 1.6s ease-in-out infinite;
        }

        .acl-title {
            margin: 0 0 4px;
            font-size: 20px;
            line-height: 1.25;
            font-weight: 700;
            letter-spacing: -0.02em;
            color: var(--text);
        }

        .acl-text {
            margin: 0;
            color: var(--muted);
            font-size: 13.5px;
            line-height: 1.45;
        }

        /* Transición suave al cambiar de vista */
        .acl-view {
            animation: acl-view-in 240ms var(--ease-out) both;
        }

        .acl-form {
            margin: 20px 0 0;
        }

        .acl-field {
            margin-bottom: 14px;
        }

        .acl-label {
            display: block;
            margin-bottom: 6px;
            font-size: 13px;
            font-weight: 600;
            letter-spacing: 0.01em;
            color: var(--text);
        }

        /* Campo PIN con botón inline para mostrar/ocultar */
        .acl-input-wrap {
            position: relative;
            display: flex;
            align-items: center;
        }

        .acl-input-wrap.is-shaking {
            animation: acl-shake 360ms ease-in-out;
        }

        .acl-input {
            width: 100%;
            height: 44px;
            padding: 0 44px 0 14px;
            border: 1.5px solid var(--line);
            border-radius: 12px;
            background: var(--input-bg);
            color: var(--text);
            font: inherit;
            font-size: 15.5px;
            letter-spacing: 0.03em;
            transition:
                border-color 180ms ease,
                background-color 180ms ease,
                box-shadow 180ms ease;
        }

        .acl-input:hover:not(:focus):not([aria-invalid="true"]) {
            border-color: var(--line-hover);
        }

        .acl-input:focus {
            outline: none;
            border-color: var(--accent);
            background: var(--card-solid);
            box-shadow: 0 0 0 3.5px var(--accent-ring);
        }

        .acl-input[aria-invalid="true"] {
            border-color: var(--danger);
            box-shadow: 0 0 0 3px var(--danger-ring);
        }

        .acl-toggle-vis {
            position: absolute;
            right: 6px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            padding: 0;
            border: none;
            border-radius: 8px;
            background: transparent;
            color: var(--muted);
            transition: background-color 150ms ease, color 150ms ease, transform 120ms ease;
        }

        .acl-toggle-vis:hover {
            background: var(--soft);
            color: var(--text);
        }

        .acl-toggle-vis:active {
            transform: scale(0.92);
        }

        .acl-toggle-vis svg {
            width: 18px;
            height: 18px;
            display: block;
        }

        .acl-root button:focus-visible,
        .acl-root summary:focus-visible,
        .acl-root a:focus-visible {
            outline: 2px solid var(--accent);
            outline-offset: 2px;
        }

        .acl-root button {
            font: inherit;
            cursor: pointer;
        }

        .acl-root button:disabled {
            cursor: default;
            opacity: 0.72;
        }

        /* Botones principales y secundarios */
        .acl-primary,
        .acl-secondary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            width: 100%;
            min-height: 44px;
            padding: 10px 16px;
            border-radius: 12px;
            font-size: 14.5px;
            font-weight: 600;
            transition:
                transform 140ms var(--ease-out),
                background-color 180ms ease,
                border-color 180ms ease,
                box-shadow 180ms ease,
                color 180ms ease,
                filter 180ms ease;
        }

        .acl-primary {
            border: 1px solid transparent;
            background: linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%);
            color: var(--on-accent);
            box-shadow: var(--accent-shadow);
        }

        .acl-primary:hover:enabled {
            filter: brightness(1.07);
            transform: translateY(-1px);
            box-shadow: 0 12px 24px -6px var(--accent-ring);
        }

        .acl-primary:active:enabled {
            transform: translateY(0) scale(0.985);
        }

        .acl-primary.is-loading::before {
            content: "";
            width: 15px;
            height: 15px;
            border: 2px solid currentColor;
            border-right-color: transparent;
            border-radius: 50%;
            animation: acl-spin 650ms linear infinite;
            flex-shrink: 0;
        }

        .acl-primary.is-success {
            background: linear-gradient(135deg, var(--ok-2) 0%, var(--ok) 100%);
            box-shadow: 0 10px 22px -6px var(--ok-border);
            opacity: 1;
        }

        .acl-primary.is-countdown {
            background: var(--warn-bg);
            border-color: var(--warn-border);
            color: var(--warn);
            box-shadow: none;
            opacity: 1;
            font-variant-numeric: tabular-nums;
        }

        .acl-secondary {
            border: 1px solid var(--line);
            background: transparent;
            color: var(--text);
            font-weight: 500;
        }

        .acl-secondary:hover:enabled {
            background: var(--soft);
            border-color: var(--line-hover);
            transform: translateY(-1px);
        }

        .acl-secondary:active:enabled {
            transform: translateY(0) scale(0.985);
        }

        .acl-secondary-accent {
            border-color: var(--accent-border);
            background: var(--accent-soft);
            color: var(--accent-text);
            font-weight: 600;
        }

        .acl-secondary-accent:hover:enabled {
            background: var(--accent-soft-hover);
            border-color: var(--accent);
        }

        .acl-btn-icon {
            width: 16px;
            height: 16px;
            flex-shrink: 0;
        }

        .acl-secondary + .acl-secondary,
        .acl-form + .acl-secondary {
            margin-top: 8px;
        }

        /* Avisos de estado y error */
        .acl-error,
        .acl-ok {
            margin: 0 0 12px;
            padding: 9px 12px;
            border-radius: 10px;
            font-size: 13.5px;
            font-weight: 500;
            line-height: 1.4;
            animation: acl-banner-in 220ms var(--ease-out) both;
        }

        .acl-error {
            background: var(--danger-bg);
            border: 1px solid var(--danger-border);
            color: var(--danger);
        }

        .acl-ok {
            background: var(--ok-bg);
            border: 1px solid var(--ok-border);
            color: var(--ok);
        }

        .acl-error:empty,
        .acl-ok:empty {
            display: none;
        }

        /* Ayuda desplegable */
        .acl-help {
            margin-top: 18px;
            padding-top: 14px;
            border-top: 1px solid var(--card-border);
            font-size: 13px;
            color: var(--muted);
        }

        .acl-help summary {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            width: fit-content;
            cursor: pointer;
            border-radius: 6px;
            font-weight: 500;
            list-style: none;
            transition: color 150ms ease;
        }

        .acl-help summary::-webkit-details-marker {
            display: none;
        }

        .acl-help summary::before {
            content: "";
            width: 6px;
            height: 6px;
            border-right: 1.8px solid currentColor;
            border-bottom: 1.8px solid currentColor;
            transform: rotate(-45deg);
            transition: transform 200ms var(--ease-out);
            margin-right: 2px;
        }

        .acl-help[open] summary::before {
            transform: rotate(45deg) translateY(-1px);
        }

        .acl-help summary:hover {
            color: var(--text);
        }

        .acl-help p {
            margin: 8px 0 0;
            line-height: 1.5;
            animation: acl-banner-in 200ms var(--ease-out) both;
        }

        /* Controles segmentados (modo y tiempo) */
        .acl-options {
            margin: 16px 0;
            padding: 0;
            border: none;
        }

        .acl-options legend {
            margin-bottom: 8px;
            padding: 0;
            font-size: 13px;
            font-weight: 600;
            letter-spacing: 0.01em;
            color: var(--text);
        }

        .acl-options-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 4px;
            padding: 4px;
            border-radius: 13px;
            background: var(--soft);
            border: 1px solid var(--card-border);
        }

        .acl-times .acl-options-grid {
            grid-template-columns: repeat(4, 1fr);
        }

        .acl-times .acl-option:first-of-type {
            grid-column: span 2;
        }

        .acl-option {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 36px;
            padding: 4px 6px;
            border: 1px solid transparent;
            border-radius: 9px;
            font-size: 13px;
            font-weight: 500;
            color: var(--muted);
            text-align: center;
            cursor: pointer;
            transition:
                background-color 180ms ease,
                color 180ms ease,
                box-shadow 180ms ease,
                transform 120ms ease;
        }

        .acl-option:hover {
            color: var(--text);
            background: var(--soft-hover);
        }

        .acl-option:active {
            transform: scale(0.97);
        }

        .acl-option input {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            margin: 0;
            opacity: 0;
            cursor: pointer;
        }

        .acl-option:has(input:checked) {
            background: linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%);
            color: var(--on-accent);
            font-weight: 600;
            box-shadow: 0 4px 12px -3px var(--accent-ring);
        }

        .acl-option:has(input:focus-visible) {
            outline: 2px solid var(--accent);
            outline-offset: 2px;
        }

        .acl-note {
            margin: 12px 0 0;
        }

        /* Sección de chats protegidos */
        .acl-section {
            margin: 0 0 16px;
        }

        .acl-subtitle {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin: 0 0 8px;
            font-size: 13px;
            line-height: 1.5;
            font-weight: 600;
            color: var(--text);
        }

        .acl-count {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 22px;
            height: 20px;
            padding: 0 6px;
            border-radius: 999px;
            background: var(--accent-soft);
            color: var(--accent-text);
            font-size: 12px;
            font-weight: 700;
            font-variant-numeric: tabular-nums;
        }

        .acl-list {
            display: flex;
            flex-direction: column;
            gap: 6px;
            max-height: 164px;
            margin: 8px 0 0;
            padding: 2px 2px 2px 0;
            overflow: auto;
            list-style: none;
            scrollbar-width: thin;
            scrollbar-color: var(--line) transparent;
        }

        .acl-row {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 8px 10px;
            border-radius: 11px;
            background: var(--soft);
            border: 1px solid var(--card-border);
            font-size: 13px;
            transition: background-color 150ms ease, border-color 150ms ease;
        }

        .acl-row:hover {
            background: var(--soft-hover);
            border-color: var(--line);
        }

        .acl-site-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            flex-shrink: 0;
            background: var(--accent);
            box-shadow: 0 0 0 3px var(--accent-soft);
        }

        .acl-site-dot[data-site="chatgpt"] {
            background: var(--site-chatgpt);
            box-shadow: 0 0 0 3px rgba(16, 163, 127, 0.16);
        }

        .acl-site-dot[data-site="claude"] {
            background: var(--site-claude);
            box-shadow: 0 0 0 3px rgba(217, 119, 87, 0.18);
        }

        .acl-site-dot[data-site="gemini"] {
            background: var(--site-gemini);
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.18);
        }

        .acl-row-label {
            flex: 1;
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            font-weight: 500;
            color: var(--text);
        }

        .acl-root .acl-link {
            padding: 3px 8px;
            border: none;
            border-radius: 7px;
            background: transparent;
            color: var(--accent-text);
            font-size: 12.5px;
            font-weight: 600;
            text-decoration: none;
            transition: background-color 140ms ease, color 140ms ease;
        }

        .acl-root .acl-link:hover {
            background: var(--accent-soft);
        }

        .acl-root .acl-link-danger {
            color: var(--danger);
        }

        .acl-root .acl-link-danger:hover {
            background: var(--danger-bg);
        }

        .acl-actions {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
            margin-top: 6px;
        }

        .acl-actions .acl-secondary {
            margin: 0;
            padding: 9px 10px;
            font-size: 13.5px;
            gap: 6px;
            white-space: nowrap;
        }

        /* Ajustes específicos del popup de la barra del navegador */
        html:has(> body.acl-popup) {
            background: #ffffff;
        }

        @media (prefers-color-scheme: dark) {
            html:has(> body.acl-popup) {
                background: #121622;
            }
        }

        .acl-popup {
            width: 360px;
            max-width: 100%;
            margin: 0;
            padding: 16px 18px;
            overflow-x: hidden;
            background-color: var(--card-solid);
            background-image:
                radial-gradient(circle at 12% 0%, var(--glow-1) 0%, transparent 55%),
                radial-gradient(circle at 92% 100%, var(--glow-2) 0%, transparent 50%);
            background-repeat: no-repeat;
        }

        .acl-popup .acl-head {
            flex-direction: row;
            align-items: center;
            gap: 12px;
        }

        .acl-popup .acl-badge {
            width: 38px;
            height: 38px;
            margin-bottom: 0;
            border-radius: 11px;
            flex-shrink: 0;
        }

        .acl-popup .acl-icon {
            width: 19px;
            height: 19px;
        }

        .acl-popup .acl-title {
            font-size: 17px;
            margin-bottom: 1px;
        }

        .acl-popup .acl-form {
            margin-top: 14px;
        }

        .acl-popup .acl-options {
            margin: 12px 0;
        }

        .acl-popup .acl-section {
            margin: 0 0 12px;
        }

        .acl-popup .acl-option {
            min-height: 32px;
        }

        .acl-popup .acl-primary,
        .acl-popup .acl-secondary {
            min-height: 40px;
            padding: 8px 12px;
        }

        .acl-popup .acl-row {
            padding: 6px 9px;
            gap: 8px;
        }

        .acl-popup .acl-list {
            max-height: 132px;
        }

        /* Animaciones */
        @keyframes acl-appear {
            from { visibility: hidden; }
            to { visibility: visible; }
        }

        @keyframes acl-fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes acl-card-in {
            from {
                opacity: 0;
                transform: translateY(14px) scale(0.97);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        @keyframes acl-view-in {
            from {
                opacity: 0;
                transform: translateY(6px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes acl-banner-in {
            from {
                opacity: 0;
                transform: translateY(-4px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes acl-shake {
            0%, 100% { transform: translateX(0); }
            20% { transform: translateX(-6px); }
            40% { transform: translateX(6px); }
            60% { transform: translateX(-4px); }
            80% { transform: translateX(3px); }
        }

        @keyframes acl-spin {
            to { transform: rotate(360deg); }
        }

        @keyframes acl-pulse-ring {
            0% {
                opacity: 0.55;
                transform: scale(0.94);
            }
            100% {
                opacity: 0;
                transform: scale(1.26);
            }
        }

        @keyframes acl-breathe {
            0%, 100% { opacity: 0.72; transform: scale(0.96); }
            50% { opacity: 1; transform: scale(1.04); }
        }

        @keyframes acl-aurora {
            0% {
                transform: translate3d(-2%, -2%, 0) scale(1);
            }
            100% {
                transform: translate3d(2%, 2%, 0) scale(1.06);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .acl-screen::before,
            .acl-page::before,
            .acl-card,
            .acl-view,
            .acl-error,
            .acl-ok,
            .acl-help p,
            .acl-badge,
            .acl-badge::after,
            .acl-badge.is-loading .acl-icon,
            .acl-input-wrap.is-shaking {
                animation: none !important;
            }
            .acl-root * {
                transition-duration: 0.01ms !important;
            }
        }
    `);
    return sheet;
};
