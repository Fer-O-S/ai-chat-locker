// Estilos comunes de la pantalla de bloqueo y del popup. Se aplican con
// adoptedStyleSheets para no depender de la CSP de cada sitio.
ACL.createStyleSheet = function () {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(`
        :root {
            color-scheme: light dark;
        }

        :host {
            all: initial;
            display: block !important;
            visibility: visible !important;
            opacity: 1 !important;
        }

        .acl-root {
            --font-display: "Charter", "Sitka Subheading", "Sitka Heading", "Bitstream Charter", "Liberation Serif", Georgia, serif;
            --font-ui: "Segoe UI Variable Text", "Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", "Noto Sans", "Liberation Sans", sans-serif;
            --page: #E9EEEC;
            --card: #F8FAF9;
            --card-solid: #F8FAF9;
            --card-border: #CFD8D5;
            --card-highlight: rgba(255, 255, 255, 0.90);
            --card-shadow:
                0 1px 2px rgba(18, 32, 36, 0.06),
                0 16px 32px -16px rgba(18, 32, 36, 0.14);
            --canvas-well: rgba(14, 83, 97, 0.055);
            --text: #122024;
            --muted: #46595F;
            --line: #6F8388;
            --line-hover: #46595F;
            --soft: #E2E8E6;
            --soft-hover: #D5DFDC;
            --input-bg: #EFF3F2;
            --input-focus-bg: #FFFFFF;
            --accent: #0E5361;
            --accent-hover: #0A404B;
            --accent-busy: #0A404B;
            --accent-text: #0B4753;
            --accent-soft: #E2F0F2;
            --accent-soft-hover: #D2E7EA;
            --accent-border: #5C939E;
            --accent-ring: rgba(14, 83, 97, 0.22);
            --on-accent: #FFFFFF;
            --danger: #9F1D35;
            --danger-bg: #FBECEF;
            --danger-border: #E3A9B4;
            --danger-ring: rgba(159, 29, 53, 0.20);
            --ok: #116346;
            --ok-bg: #E8F5EE;
            --ok-border: #99CEB7;
            --warn: #8A4B08;
            --warn-bg: #FAF1E1;
            --warn-border: #DFC08E;
            --site-chatgpt: #138A6B;
            --site-claude: #C46545;
            --site-gemini: #2D6CDF;
            --acl-ease-settle: cubic-bezier(0.22, 1, 0.36, 1);
            --acl-ease-latch: cubic-bezier(0.16, 1, 0.3, 1);
            --acl-ease-press: cubic-bezier(0.2, 0, 0, 1);
            --acl-ease-damp: cubic-bezier(0.36, 0.07, 0.19, 0.97);
            --acl-dur-press: 90ms;
            --acl-dur-ui: 160ms;
            --acl-dur-reveal: 240ms;
            --acl-dur-reject: 280ms;
            color: var(--text);
            color-scheme: light dark;
            font: 400 14.5px/1.52 var(--font-ui);
            letter-spacing: normal;
            word-spacing: normal;
            text-transform: none;
            -webkit-font-smoothing: antialiased;
            text-align: left;
        }

        @media (prefers-color-scheme: dark) {
            .acl-root {
                --page: #121C20;
                --card: #19252A;
                --card-solid: #19252A;
                --card-border: #26353B;
                --card-highlight: rgba(235, 242, 243, 0.06);
                --card-shadow:
                    0 2px 4px rgba(4, 10, 12, 0.42),
                    0 20px 44px -18px rgba(4, 10, 12, 0.65);
                --canvas-well: rgba(100, 181, 194, 0.07);
                --text: #EBF2F3;
                --muted: #94AAB0;
                --line: #677E85;
                --line-hover: #8CA4AC;
                --soft: #0E1619;
                --soft-hover: #213138;
                --input-bg: #0E1619;
                --input-focus-bg: #121D22;
                --accent: #64B5C2;
                --accent-hover: #7AC4D0;
                --accent-busy: #51A0AE;
                --accent-text: #8AD0DC;
                --accent-soft: #1B343B;
                --accent-soft-hover: #23424B;
                --accent-border: #4B8B97;
                --accent-ring: rgba(100, 181, 194, 0.28);
                --on-accent: #0A1A1E;
                --danger: #F08A9B;
                --danger-bg: #31181F;
                --danger-border: #6E323F;
                --danger-ring: rgba(240, 138, 155, 0.24);
                --ok: #68CCA0;
                --ok-bg: #132B23;
                --ok-border: #2B624E;
                --warn: #E5B869;
                --warn-bg: #2E2312;
                --warn-border: #664E27;
                --site-chatgpt: #49C59F;
                --site-claude: #E68F6B;
                --site-gemini: #72A7F8;
            }
        }

        .acl-root, .acl-root * { box-sizing: border-box; }
        .acl-root [hidden] { display: none !important; }

        /* Lienzo completo estático (pantalla de bloqueo y página de opciones) */
        .acl-screen,
        .acl-page {
            isolation: isolate;
            background-color: var(--page);
            background-image: radial-gradient(ellipse 72% 52% at 50% 0%, var(--canvas-well) 0%, transparent 72%);
            background-repeat: no-repeat;
        }

        .acl-screen {
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100%;
            max-width: none;
            max-height: none;
            margin: 0;
            padding: clamp(16px, 3vw, 32px);
            border: none;
            outline: none;
            overflow: auto;
        }

        .acl-screen[open] {
            display: flex;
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

        /* Tarjeta principal compartida (página de opciones) */
        .acl-card {
            position: relative;
            width: 100%;
            max-width: 400px;
            margin: auto;
            padding: 28px;
            background: var(--card);
            border: 1px solid var(--card-border);
            border-radius: 14px;
            box-shadow: inset 0 1px 0 var(--card-highlight), var(--card-shadow);
            animation: acl-card-in var(--acl-dur-reveal) var(--acl-ease-settle) both;
        }

        .acl-card.acl-delayed {
            animation: acl-delayed-in 180ms var(--acl-ease-settle) 0.5s both;
        }

        /* Arquitectura exclusiva de la pantalla de bloqueo */
        .acl-lock-shell {
            width: 100%;
            max-width: 920px;
            margin: auto;
            display: flex;
            flex-direction: column;
            gap: clamp(28px, 5.5vh, 56px);
        }

        .acl-lock-shell.acl-delayed {
            animation: acl-delayed-in 180ms var(--acl-ease-settle) 0.5s both;
        }

        .acl-lock-shell[data-revealed="enter"] {
            animation: acl-shell-in var(--acl-dur-reveal) var(--acl-ease-settle) both;
        }

        .acl-lock-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            min-height: 52px;
            padding-bottom: 16px;
            border-bottom: 1px solid var(--card-border);
        }

        .acl-lock-brand {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-size: 13.5px;
            font-weight: 600;
            letter-spacing: 0.005em;
            color: var(--muted);
        }

        .acl-lock-brand .acl-btn-icon {
            width: 15px;
            height: 15px;
            color: var(--accent-text);
        }

        .acl-lock-settings {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 7px;
            min-height: 36px;
            padding: 6px 14px;
            border-radius: 8px;
            border: 1px solid var(--line);
            background: var(--card);
            color: var(--text);
            font-size: 13.5px;
            font-weight: 500;
            transition:
                transform var(--acl-dur-press) var(--acl-ease-press),
                background-color 150ms var(--acl-ease-press),
                border-color 150ms var(--acl-ease-press),
                color 150ms var(--acl-ease-press);
        }

        .acl-lock-settings .acl-btn-icon {
            width: 15px;
            height: 15px;
            color: var(--muted);
            transition: color 150ms var(--acl-ease-press);
        }

        .acl-lock-settings:hover:enabled {
            background: var(--soft);
            border-color: var(--line-hover);
        }

        .acl-lock-settings:hover:enabled .acl-btn-icon {
            color: var(--text);
        }

        .acl-lock-settings:active:enabled {
            transform: scale(0.988);
        }

        .acl-lock-stage {
            display: grid;
            grid-template-columns: minmax(0, 1.08fr) minmax(340px, 400px);
            align-items: start;
            gap: clamp(28px, 5vw, 64px);
        }

        .acl-lock-shell[data-mode="loading"] .acl-lock-stage,
        .acl-lock-shell[data-mode="unavailable"] .acl-lock-stage {
            grid-template-columns: minmax(0, 520px);
        }

        .acl-lock-context {
            min-width: 0;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
        }

        .acl-lock-context .acl-text {
            max-width: 44ch;
            margin-top: 12px;
            font-size: 15.5px;
            line-height: 1.55;
        }

        .acl-lock-context-action {
            margin-top: 24px;
        }

        .acl-lock-context-action .acl-primary {
            width: auto;
            min-width: 190px;
            padding: 11px 22px;
        }

        .acl-lock-panel {
            min-width: 0;
            padding: 28px;
            background: var(--card);
            border: 1px solid var(--card-border);
            border-radius: 14px;
            box-shadow: inset 0 1px 0 var(--card-highlight), var(--card-shadow);
        }

        .acl-lock-panel .acl-form {
            margin-top: 0;
        }

        .acl-lock-hint {
            margin: 14px 0 0;
            font-size: 13px;
            line-height: 1.48;
            color: var(--muted);
        }

        /* Encabezado y emblema «Obturador de Precisión» */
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
            width: 52px;
            height: 52px;
            margin-bottom: 14px;
            border-radius: 50%;
            background: transparent;
            border: none;
            box-shadow: none;
            color: var(--accent);
            transition: color 180ms var(--acl-ease-press);
        }

        .acl-screen .acl-badge {
            width: 76px;
            height: 76px;
            margin-bottom: 22px;
        }

        .acl-page .acl-badge {
            width: 52px;
            height: 52px;
            margin-bottom: 14px;
        }

        .acl-icon {
            display: block;
            width: 100%;
            height: 100%;
            overflow: visible;
        }

        .acl-emblem-well {
            fill: var(--soft);
            stroke: var(--card-border);
            transition:
                fill 180ms var(--acl-ease-press),
                stroke var(--acl-dur-ui) var(--acl-ease-press);
        }

        .acl-emblem-ticks {
            opacity: 0.42;
            transition: opacity var(--acl-dur-ui) var(--acl-ease-press);
        }

        .acl-emblem-dial {
            transform-box: view-box;
            transform-origin: 40px 40px;
            transition: transform var(--acl-dur-ui) var(--acl-ease-latch);
        }

        .acl-emblem-body {
            fill: var(--accent-soft);
            transition: fill 180ms var(--acl-ease-press);
        }

        .acl-emblem-shackle {
            transform-box: view-box;
            transform-origin: 47.5px 39px;
            transition: transform var(--acl-dur-ui) var(--acl-ease-latch);
        }

        .acl-lock-stage:has(.acl-lock-panel .acl-form:focus-within) .acl-badge:not(.is-error):not(.is-countdown):not(.is-unlocked) .acl-emblem-well,
        .acl-card:has(.acl-form:focus-within) .acl-badge:not(.is-error):not(.is-countdown):not(.is-unlocked) .acl-emblem-well,
        .acl-popup:has(.acl-form:focus-within) .acl-badge:not(.is-error):not(.is-countdown):not(.is-unlocked) .acl-emblem-well {
            stroke: var(--accent-border);
        }

        .acl-lock-stage:has(.acl-lock-panel .acl-form:focus-within) .acl-badge:not(.is-error):not(.is-countdown):not(.is-unlocked) .acl-emblem-ticks {
            opacity: 0.62;
        }

        .acl-badge.is-loading .acl-emblem-dial {
            animation: acl-dial-spin 1.5s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
        }

        .acl-badge.is-error {
            color: var(--danger);
        }

        .acl-badge.is-error .acl-emblem-dial {
            animation: acl-dial-recoil var(--acl-dur-reject) var(--acl-ease-damp);
        }

        .acl-badge.is-error .acl-emblem-body {
            fill: var(--danger-bg);
        }

        .acl-badge.is-error .acl-emblem-well {
            stroke: var(--danger-border);
        }

        .acl-badge.is-countdown {
            color: var(--warn);
        }

        .acl-badge.is-countdown .acl-emblem-body {
            fill: var(--warn-bg);
        }

        .acl-badge.is-countdown .acl-emblem-well {
            stroke: var(--warn-border);
        }

        .acl-badge.is-unlocked {
            color: var(--ok);
        }

        .acl-badge.is-unlocked .acl-emblem-body {
            fill: var(--ok-bg);
        }

        .acl-badge.is-unlocked .acl-emblem-well {
            stroke: var(--ok-border);
        }

        .acl-badge.is-unlocked .acl-emblem-dial {
            transform: rotate(45deg);
        }

        .acl-badge.is-unlocked .acl-emblem-shackle {
            transform: translateY(-3.2px) rotate(22deg);
        }

        /* Tipografía de títulos y textos */
        .acl-title {
            margin: 0 0 4px;
            font-size: 20px;
            line-height: 1.25;
            font-weight: 600;
            letter-spacing: -0.015em;
            color: var(--text);
        }

        .acl-screen .acl-title {
            margin: 0;
            font-family: var(--font-display);
            font-size: clamp(28px, 3.2vw, 38px);
            line-height: 1.14;
            font-weight: 600;
            letter-spacing: -0.018em;
            text-wrap: balance;
        }

        .acl-page .acl-title {
            font-family: var(--font-display);
            font-size: 22px;
            line-height: 1.2;
            font-weight: 600;
            letter-spacing: -0.015em;
        }

        .acl-text {
            margin: 0;
            color: var(--muted);
            font-size: 13.5px;
            line-height: 1.48;
        }

        /* Transición suave al cambiar de vista */
        .acl-view {
            animation: acl-view-in 180ms var(--acl-ease-settle) both;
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
            animation: acl-shake var(--acl-dur-reject) var(--acl-ease-damp);
        }

        .acl-input {
            width: 100%;
            height: 44px;
            padding: 0 46px 0 14px;
            border: 1.5px solid var(--line);
            border-radius: 9px;
            background: var(--input-bg);
            color: var(--text);
            font: inherit;
            font-size: 15.5px;
            font-variant-numeric: tabular-nums;
            letter-spacing: 0.015em;
            transition:
                border-color var(--acl-dur-ui) var(--acl-ease-press),
                background-color var(--acl-dur-ui) var(--acl-ease-press),
                box-shadow var(--acl-dur-ui) var(--acl-ease-press);
        }

        .acl-input[type="password"] {
            letter-spacing: 0.08em;
        }

        .acl-input[type="text"] {
            letter-spacing: 0.015em;
        }

        .acl-input:hover:not(:focus):not([aria-invalid="true"]) {
            border-color: var(--line-hover);
        }

        .acl-input:focus {
            outline: 2px solid transparent;
            border-color: var(--accent);
            background: var(--input-focus-bg);
            box-shadow: 0 0 0 3px var(--accent-ring);
        }

        .acl-input[aria-invalid="true"] {
            border-color: var(--danger);
            box-shadow: 0 0 0 3px var(--danger-ring);
        }

        .acl-form:has(.acl-primary.is-countdown) .acl-input {
            background: var(--soft);
            border-color: var(--line);
        }

        .acl-form:has(.acl-primary.is-countdown) .acl-input:focus {
            border-color: var(--accent);
            background: var(--input-focus-bg);
        }

        .acl-toggle-vis {
            position: absolute;
            right: 4px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 36px;
            height: 36px;
            padding: 0;
            border: none;
            border-radius: 7px;
            background: transparent;
            color: var(--muted);
            transition:
                background-color 150ms var(--acl-ease-press),
                color 150ms var(--acl-ease-press),
                transform var(--acl-dur-press) var(--acl-ease-press);
        }

        .acl-toggle-vis:hover {
            background: var(--soft);
            color: var(--text);
        }

        .acl-toggle-vis:active {
            transform: scale(0.94);
        }

        .acl-toggle-vis svg {
            width: 18px;
            height: 18px;
            display: block;
            animation: acl-eye-swap 140ms var(--acl-ease-press) both;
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
        }

        .acl-root button:disabled:not(.is-loading):not(.is-success):not(.is-countdown) {
            opacity: 0.72;
        }

        /* Botones principales y secundarios planos */
        .acl-primary,
        .acl-secondary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            width: 100%;
            min-height: 44px;
            padding: 10px 16px;
            border-radius: 9px;
            font-size: 14.5px;
            font-weight: 600;
            transition:
                transform var(--acl-dur-press) var(--acl-ease-press),
                background-color 150ms var(--acl-ease-press),
                border-color 150ms var(--acl-ease-press),
                color 150ms var(--acl-ease-press);
        }

        .acl-primary {
            border: 1px solid transparent;
            background: var(--accent);
            color: var(--on-accent);
        }

        .acl-primary:hover:enabled {
            background: var(--accent-hover);
        }

        .acl-primary:active:enabled {
            transform: scale(0.988);
        }

        .acl-primary.is-loading {
            background: var(--accent-busy);
            opacity: 1;
        }

        .acl-primary.is-loading::before {
            content: "";
            width: 15px;
            height: 15px;
            border: 2px solid currentColor;
            border-right-color: transparent;
            border-radius: 50%;
            flex-shrink: 0;
            animation:
                acl-spin 720ms linear 120ms infinite,
                acl-spinner-in 140ms var(--acl-ease-press) 120ms both;
        }

        .acl-primary.is-success {
            background: var(--ok);
            color: var(--on-accent);
            opacity: 1;
        }

        .acl-primary.is-countdown {
            background: var(--warn-bg);
            border-color: var(--warn-border);
            color: var(--warn);
            opacity: 1;
            font-variant-numeric: tabular-nums;
            transition:
                background-color 180ms var(--acl-ease-press),
                border-color 180ms var(--acl-ease-press),
                color 180ms var(--acl-ease-press);
        }

        .acl-secondary {
            border: 1.5px solid var(--line);
            background: transparent;
            color: var(--text);
            font-weight: 500;
        }

        .acl-secondary:hover:enabled {
            background: var(--soft);
            border-color: var(--line-hover);
        }

        .acl-secondary:active:enabled {
            transform: scale(0.988);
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
            margin-top: 10px;
        }

        /* Avisos de estado y error */
        .acl-error,
        .acl-ok {
            margin: 0 0 12px;
            padding: 10px 12px;
            border-radius: 9px;
            font-size: 13.5px;
            font-weight: 500;
            line-height: 1.42;
            animation: acl-banner-in 170ms var(--acl-ease-settle) both;
        }

        .acl-error {
            background: var(--danger-bg);
            border: 1px solid var(--danger-border);
            border-left: 3px solid var(--danger);
            color: var(--danger);
        }

        .acl-form:has(.acl-primary.is-countdown) .acl-error {
            background: var(--warn-bg);
            border-color: var(--warn-border);
            border-left-color: var(--warn);
            color: var(--warn);
        }

        .acl-ok {
            background: var(--ok-bg);
            border: 1px solid var(--ok-border);
            border-left: 3px solid var(--ok);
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
            transition: color 150ms var(--acl-ease-press);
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
            transition: transform var(--acl-dur-ui) var(--acl-ease-settle);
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
        }

        .acl-help[open] p {
            animation: acl-help-in 180ms var(--acl-ease-settle) both;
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
            border-radius: 11px;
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
            border-radius: 8px;
            font-size: 13px;
            font-weight: 500;
            color: var(--muted);
            text-align: center;
            cursor: pointer;
            transition: background-color 150ms var(--acl-ease-press), color 150ms var(--acl-ease-press);
        }

        .acl-option:hover {
            color: var(--text);
            background: var(--soft-hover);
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
            background: var(--accent);
            color: var(--on-accent);
            font-weight: 600;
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
            border-radius: 9px;
            background: var(--soft);
            border: 1px solid var(--card-border);
            font-size: 13px;
            transition: background-color 150ms var(--acl-ease-press), border-color 150ms var(--acl-ease-press);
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
            box-shadow: 0 0 0 3px rgba(19, 138, 107, 0.16);
        }

        .acl-site-dot[data-site="claude"] {
            background: var(--site-claude);
            box-shadow: 0 0 0 3px rgba(196, 101, 69, 0.18);
        }

        .acl-site-dot[data-site="gemini"] {
            background: var(--site-gemini);
            box-shadow: 0 0 0 3px rgba(45, 108, 223, 0.18);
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
            transition: background-color 140ms var(--acl-ease-press), color 140ms var(--acl-ease-press);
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
            background: #F8FAF9;
        }

        @media (prefers-color-scheme: dark) {
            html:has(> body.acl-popup) {
                background: #19252A;
            }
        }

        .acl-popup {
            width: 360px;
            max-width: 100%;
            margin: 0;
            padding: 16px 18px;
            overflow-x: hidden;
            background-color: var(--card-solid);
        }

        .acl-popup .acl-head {
            flex-direction: row;
            align-items: center;
            gap: 12px;
        }

        .acl-popup .acl-badge {
            width: 40px;
            height: 40px;
            margin-bottom: 0;
            flex-shrink: 0;
        }

        .acl-popup .acl-emblem-ticks {
            display: none;
        }

        .acl-popup .acl-title {
            font-family: var(--font-ui);
            font-size: 17px;
            font-weight: 600;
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

        /* Responsive de la pantalla de bloqueo */
        @media (max-width: 859px) {
            .acl-lock-shell {
                max-width: 440px;
                gap: 22px;
            }

            .acl-lock-bar {
                min-height: 48px;
                padding-bottom: 12px;
            }

            .acl-lock-settings {
                min-height: 40px;
            }

            .acl-lock-stage,
            .acl-lock-shell[data-mode="loading"] .acl-lock-stage,
            .acl-lock-shell[data-mode="unavailable"] .acl-lock-stage {
                grid-template-columns: minmax(0, 1fr);
                gap: 20px;
            }

            .acl-screen .acl-badge {
                width: 52px;
                height: 52px;
                margin-bottom: 16px;
            }

            .acl-screen .acl-title {
                font-size: clamp(24px, 6.5vw, 30px);
            }

            .acl-lock-panel {
                padding: 22px 20px;
            }

            .acl-lock-context-action {
                width: 100%;
            }

            .acl-lock-context-action .acl-primary {
                width: 100%;
            }
        }

        @media (max-height: 640px) and (min-width: 860px) {
            .acl-lock-shell {
                gap: 20px;
            }

            .acl-lock-bar {
                min-height: 48px;
                padding-bottom: 12px;
            }

            .acl-screen .acl-badge {
                width: 60px;
                height: 60px;
                margin-bottom: 14px;
            }
        }

        @media (max-height: 500px) and (max-width: 859px) {
            .acl-screen {
                padding: 14px 16px;
            }

            .acl-lock-shell {
                gap: 16px;
            }

            .acl-lock-panel {
                padding: 18px 16px;
            }
        }

        /* Animaciones de precisión */
        @keyframes acl-appear {
            from { visibility: hidden; }
            to { visibility: visible; }
        }

        @keyframes acl-delayed-in {
            0% {
                visibility: hidden;
                opacity: 0;
            }
            1% {
                visibility: visible;
                opacity: 0;
            }
            100% {
                visibility: visible;
                opacity: 1;
            }
        }

        @keyframes acl-shell-in {
            from {
                opacity: 0;
                transform: translateY(8px) scale(0.992);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        @keyframes acl-card-in {
            from {
                opacity: 0;
                transform: translateY(8px) scale(0.992);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        @keyframes acl-view-in {
            from {
                opacity: 0;
                transform: translateY(4px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes acl-banner-in {
            from {
                opacity: 0;
                transform: translateY(-3px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes acl-help-in {
            from {
                opacity: 0;
                transform: translateY(-4px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes acl-eye-swap {
            from {
                opacity: 0.45;
                transform: scale(0.9);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        @keyframes acl-shake {
            0%, 100% { transform: translateX(0); }
            20% { transform: translateX(-4px); }
            42% { transform: translateX(4px); }
            64% { transform: translateX(-2.5px); }
            82% { transform: translateX(1px); }
        }

        @keyframes acl-dial-recoil {
            0%, 100% { transform: rotate(0deg); }
            24% { transform: rotate(-10deg); }
            52% { transform: rotate(7deg); }
            78% { transform: rotate(-3deg); }
        }

        @keyframes acl-spin {
            to { transform: rotate(360deg); }
        }

        @keyframes acl-spinner-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes acl-dial-spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }

        @media (prefers-reduced-motion: reduce) {
            .acl-lock-shell[data-revealed="enter"],
            .acl-card:not(.acl-delayed),
            .acl-view,
            .acl-error,
            .acl-ok,
            .acl-help[open] p,
            .acl-help p,
            .acl-badge,
            .acl-emblem-dial,
            .acl-badge.is-loading .acl-emblem-dial,
            .acl-badge.is-error .acl-emblem-dial,
            .acl-input-wrap.is-shaking,
            .acl-toggle-vis svg {
                animation: none !important;
            }

            .acl-lock-shell.acl-delayed,
            .acl-card.acl-delayed {
                animation: acl-appear 0s 0.5s both !important;
            }

            .acl-primary.is-loading::before {
                display: none !important;
                animation: none !important;
            }

            .acl-primary:active:enabled,
            .acl-secondary:active:enabled,
            .acl-lock-settings:active:enabled,
            .acl-toggle-vis:active {
                transform: none !important;
            }

            .acl-root,
            .acl-root *,
            .acl-root *::before,
            .acl-root *::after {
                transition-duration: 0.01ms !important;
            }
        }

        @media (forced-colors: active) {
            .acl-lock-panel,
            .acl-card,
            .acl-lock-bar,
            .acl-lock-settings,
            .acl-input,
            .acl-primary,
            .acl-secondary,
            .acl-error,
            .acl-ok,
            .acl-options-grid,
            .acl-row {
                border-color: CanvasText;
                box-shadow: none;
            }

            .acl-badge {
                color: CanvasText;
            }

            .acl-emblem-well {
                fill: Canvas;
                stroke: CanvasText !important;
            }

            .acl-emblem-body {
                fill: Canvas;
            }

            .acl-option:has(input:checked) {
                border-color: Highlight;
                outline: 2px solid Highlight;
            }
        }
    `);
    return sheet;
};
