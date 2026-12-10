
// ChatGPT ASCII Wallpapers
// Configuracion avanzada - Version 0.4.0
// Integracion de perfiles de rendimiento

(() => {
    "use strict";

    const host = document.getElementById("ascii-theme-button");

    if (!host || !host.shadowRoot) return;

    const shadow = host.shadowRoot;
    const panel = shadow.getElementById("panel");
    const root = document.documentElement;

    if (!panel || shadow.getElementById("settingsButton")) return;

    const defaults = {
        adaptiveColors: true,
        glassEnabled: true,
        glassOpacity: 65,
        glassBlur: 12,
        intensity: 0.45,
        speed: 1,
        fontSize: 12
    };

    let settings = { ...defaults };

    // Estilos del menu

    const style = document.createElement("style");

    style.textContent = `
        #settingsView {
            margin-top: 18px;
        }

        #settingsView[hidden] {
            display: none !important;
        }

        #panel.settings-open > :not(.header):not(#settingsView) {
            display: none !important;
        }

        .settings-heading {
            font-size: 10px;
            font-weight: bold;
            letter-spacing: 1.4px;
            color: var(--ascii-muted, #9ca8bb);
            margin: 22px 0 12px;
        }

        .setting-row {
            padding: 13px;
            margin-bottom: 9px;
            border: 1px solid var(--ascii-border, #364052);
            border-radius: 10px;
            background: var(--ascii-card, #171e29);
            color: var(--ascii-fg, #eeeeee);
        }

        .setting-line {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            font-size: 13px;
        }

        .setting-description {
            font-size: 11px;
            color: var(--ascii-muted, #9ca8bb);
            margin-top: 5px;
            line-height: 1.5;
        }

        .setting-value {
            color: var(--ascii-accent, #a5b4fc);
            font-size: 12px;
        }

        #settingsView input[type="range"] {
            width: 100%;
            margin: 12px 0 0;
            accent-color: var(--ascii-accent, #a5b4fc);
            cursor: pointer;
        }

        #settingsView input[type="range"]:disabled {
            opacity: 0.35;
            cursor: not-allowed;
        }

        #settingsView input[type="checkbox"] {
            appearance: none;
            width: 36px;
            height: 20px;
            min-width: 36px;
            background: #555555;
            border-radius: 20px;
            position: relative;
            cursor: pointer;
            transition: background 0.2s;
        }

        #settingsView input[type="checkbox"]::after {
            content: "";
            position: absolute;
            width: 14px;
            height: 14px;
            top: 3px;
            left: 3px;
            border-radius: 50%;
            background: #ffffff;
            transition: transform 0.2s;
        }

        #settingsView input[type="checkbox"]:checked {
            background: var(--ascii-accent, #a5b4fc);
        }

        #settingsView input[type="checkbox"]:checked::after {
            transform: translateX(16px);
        }

        #settingsReset {
            width: 100%;
            margin-top: 15px;
            padding: 12px;
        }

        #settingsButton {
            display: flex;
            align-items: center;
            justify-content: center;
        }

        #settingsButton svg {
            width: 17px;
            height: 17px;
        }

        #settingsButton.active {
            border-color: var(--ascii-accent, #a5b4fc);
        }

        .settings-footer {
            text-align: center;
            margin-top: 15px;
            font-size: 10px;
            color: var(--ascii-muted, #9ca8bb);
        }

        /* Perfiles de rendimiento */

        .performance-options {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        .performance-option {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px;
            background: var(--ascii-panel, #101319);
            border: 1px solid var(--ascii-border, #364052);
            border-radius: 9px;
            cursor: pointer;
            transition: border-color 0.2s;
        }

        .performance-option:hover,
        .performance-option.selected {
            border-color: var(--ascii-accent, #a5b4fc);
        }

        .performance-option input {
            accent-color: var(--ascii-accent, #a5b4fc);
        }

        .performance-option-title {
            font-size: 13px;
            font-weight: bold;
            color: var(--ascii-fg, #eeeeee);
        }

        .performance-option-description {
            margin-top: 4px;
            font-size: 11px;
            color: var(--ascii-muted, #9ca8bb);
        }

        .performance-stats {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 8px;
            margin-top: 14px;
        }

        .performance-stat {
            padding: 10px 4px;
            text-align: center;
            background: var(--ascii-panel, #101319);
            border: 1px solid var(--ascii-border, #364052);
            border-radius: 8px;
        }

        .performance-number {
            display: block;
            font-size: 20px;
            font-weight: bold;
            color: var(--ascii-accent, #a5b4fc);
        }

        .performance-label {
            display: block;
            margin-top: 5px;
            font-size: 10px;
            color: var(--ascii-muted, #9ca8bb);
        }

        .performance-note {
            margin-top: 12px;
            font-size: 11px;
            line-height: 1.6;
            color: var(--ascii-muted, #9ca8bb);
        }
    `;

    shadow.appendChild(style);

    // Boton de configuracion

    const button = document.createElement("button");

    button.id = "settingsButton";
    button.className = "icon-button";
    button.title = "Configuración";

    button.setAttribute("aria-label", "Configuración");
    button.setAttribute("aria-expanded", "false");

    button.innerHTML = `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.6"
             stroke-linecap="round"
             stroke-linejoin="round">

            <circle cx="12" cy="12" r="3"/>

            <path d="M12 2v4 M12 18v4
                     M2 12h4 M18 12h4
                     M5 5l3 3 M16 16l3 3
                     M19 5l-3 3 M8 16l-3 3"/>

            <circle cx="12" cy="12" r="8"/>
        </svg>
    `;

    const closeButton = shadow.getElementById("close");

    closeButton.before(button);

    // Contenido del menu

    const view = document.createElement("div");

    view.id = "settingsView";
    view.hidden = true;

    view.innerHTML = `

        <div class="settings-heading">
            RENDIMIENTO
        </div>

        <div class="setting-row">

            <div class="performance-options"
                 role="radiogroup"
                 aria-label="Perfil de rendimiento">

                <label class="performance-option">

                    <input type="radio"
                           name="performanceMode"
                           value="eco">

                    <div>
                        <div class="performance-option-title">
                            Ahorro de batería
                        </div>

                        <div class="performance-option-description">
                            Menor consumo de recursos.
                        </div>
                    </div>

                </label>

                <label class="performance-option">

                    <input type="radio"
                           name="performanceMode"
                           value="balanced">

                    <div>
                        <div class="performance-option-title">
                            Equilibrado
                        </div>

                        <div class="performance-option-description">
                            Equilibrio entre fluidez y consumo.
                        </div>
                    </div>

                </label>

                <label class="performance-option">

                    <input type="radio"
                           name="performanceMode"
                           value="max">

                    <div>
                        <div class="performance-option-title">
                            Máximo rendimiento
                        </div>

                        <div class="performance-option-description">
                            Animaciones con mayor fluidez.
                        </div>
                    </div>

                </label>

            </div>

            <div class="performance-stats">

                <div class="performance-stat">
                    <span class="performance-number"
                          id="performanceFPS">30</span>

                    <span class="performance-label">
                        FPS fondo
                    </span>
                </div>

                <div class="performance-stat">
                    <span class="performance-number"
                          id="performancePreview">15</span>

                    <span class="performance-label">
                        FPS previas
                    </span>
                </div>

                <div class="performance-stat">
                    <span class="performance-number"
                          id="performanceBlur">12px</span>

                    <span class="performance-label">
                        Glass máximo
                    </span>
                </div>

            </div>

            <div class="performance-note">
                Límites de rendimiento del perfil.
                Las animaciones se detienen automáticamente
                en pestañas ocultas.
            </div>

        </div>

        <div class="settings-heading">
            APARIENCIA
        </div>

        <div class="setting-row">

            <div class="setting-line">
                <label for="settingAdaptive">
                    Colores adaptativos
                </label>

                <input type="checkbox"
                       id="settingAdaptive">
            </div>

            <div class="setting-description">
                Sincroniza los colores de ChatGPT
                con el fondo seleccionado.
            </div>

        </div>

        <div class="setting-row">

            <div class="setting-line">
                <label for="settingGlass">
                    Efecto Glass
                </label>

                <input type="checkbox"
                       id="settingGlass">
            </div>

            <div class="setting-description">
                Activa transparencias y desenfoque.
            </div>

        </div>

        <div class="setting-row">

            <div class="setting-line">
                <label for="settingOpacity">
                    Opacidad
                </label>

                <span class="setting-value"
                      id="opacityLabel">65%</span>
            </div>

            <input type="range"
                   id="settingOpacity"
                   min="20" max="100" step="1">

        </div>

        <div class="setting-row">

            <div class="setting-line">
                <label for="settingBlur">
                    Desenfoque
                </label>

                <span class="setting-value"
                      id="blurLabel">12px</span>
            </div>

            <input type="range"
                   id="settingBlur"
                   min="0" max="30" step="1">

            <div class="setting-description"
                 id="effectiveBlurLabel">
            </div>

        </div>

        <div class="settings-heading">
            ANIMACIÓN ASCII
        </div>

        <div class="setting-row">

            <div class="setting-line">
                <label for="settingIntensity">
                    Intensidad
                </label>

                <span class="setting-value"
                      id="intensityLabel">45%</span>
            </div>

            <input type="range"
                   id="settingIntensity"
                   min="10" max="100" step="1">

        </div>

        <div class="setting-row">

            <div class="setting-line">
                <label for="settingSpeed">
                    Velocidad
                </label>

                <span class="setting-value"
                      id="speedLabel">1.0x</span>
            </div>

            <input type="range"
                   id="settingSpeed"
                   min="0.2" max="3" step="0.1">

        </div>

        <div class="setting-row">

            <div class="setting-line">
                <label for="settingFont">
                    Tamaño de caracteres
                </label>

                <span class="setting-value"
                      id="fontLabel">12px</span>
            </div>

            <input type="range"
                   id="settingFont"
                   min="8" max="24" step="1">

        </div>

        <button class="icon-button"
                id="settingsReset">
            Restablecer configuración
        </button>

        <div class="settings-footer">
            ChatGPT ASCII Wallpapers v0.4.0
            <br>
            Los cambios se guardan automáticamente.
        </div>
    `;

    panel.appendChild(view);

    const get = id => shadow.getElementById(id);

    // Actualizar indicadores de rendimiento

    function updatePerformance() {

        const profile = ASCIIPerformance.getProfile();
        const mode = ASCIIPerformance.getMode();

        view.querySelectorAll(
            'input[name="performanceMode"]'
        ).forEach(input => {

            input.checked = input.value === mode;

            input.closest(".performance-option")
                .classList.toggle(
                    "selected",
                    input.checked
                );
        });

        get("performanceFPS").textContent =
            ASCIIPerformance.getFPS() || "OFF";

        get("performancePreview").textContent =
            ASCIIPerformance.getPreviewFPS() || "OFF";

        get("performanceBlur").textContent =
            profile.maxBlur + "px";
    }

    // Aplicar transparencia y desenfoque

    function applyGlass() {

        const opacity = settings.glassEnabled
            ? settings.glassOpacity
            : 100;

        const blur = settings.glassEnabled
            ? ASCIIPerformance.getBlur(settings.glassBlur)
            : 0;

        root.style.setProperty(
            "--ascii-glass-opacity",
            opacity + "%"
        );

        root.style.setProperty(
            "--ascii-glass-blur",
            blur + "px"
        );

        get("effectiveBlurLabel").textContent =
            settings.glassEnabled
                ? "Desenfoque aplicado: " + blur + "px"
                : "Efecto Glass desactivado.";

        if (
            settings.glassEnabled &&
            blur < settings.glassBlur
        ) {

            get("effectiveBlurLabel").textContent +=
                " (limitado por el perfil de rendimiento)";
        }
    }

    // Actualizar controles

    function updateControls() {

        get("settingAdaptive").checked =
            settings.adaptiveColors;

        get("settingGlass").checked =
            settings.glassEnabled;

        get("settingOpacity").value =
            settings.glassOpacity;

        get("settingBlur").value =
            settings.glassBlur;

        get("settingIntensity").value =
            settings.intensity * 100;

        get("settingSpeed").value =
            settings.speed;

        get("settingFont").value =
            settings.fontSize;

        get("opacityLabel").textContent =
            settings.glassOpacity + "%";

        get("blurLabel").textContent =
            settings.glassBlur + "px";

        get("intensityLabel").textContent =
            Math.round(settings.intensity * 100) + "%";

        get("speedLabel").textContent =
            Number(settings.speed).toFixed(1) + "x";

        get("fontLabel").textContent =
            settings.fontSize + "px";

        get("settingOpacity").disabled =
            !settings.glassEnabled;

        get("settingBlur").disabled =
            !settings.glassEnabled;

        updatePerformance();

        applyGlass();
    }

    // Guardado automatico

    function save(key, value) {

        settings[key] = value;

        updateControls();

        chrome.storage.local.set({
            [key]: value
        });
    }

    // Seleccionar perfil de rendimiento

    view.querySelectorAll(
        'input[name="performanceMode"]'
    ).forEach(input => {

        input.addEventListener("change", () => {

            if (input.checked) {

                ASCIIPerformance.setMode(
                    input.value
                );
            }
        });
    });

    // Sincronizar con el gestor de rendimiento

    ASCIIPerformance.subscribe(() => {

        updatePerformance();

        applyGlass();
    });

    // Eventos de apariencia

    get("settingAdaptive")
        .addEventListener("change", event => {
            save("adaptiveColors", event.target.checked);
        });

    get("settingGlass")
        .addEventListener("change", event => {
            save("glassEnabled", event.target.checked);
        });

    get("settingOpacity")
        .addEventListener("input", event => {
            save("glassOpacity", Number(event.target.value));
        });

    get("settingBlur")
        .addEventListener("input", event => {
            save("glassBlur", Number(event.target.value));
        });

    // Eventos de animacion

    get("settingIntensity")
        .addEventListener("input", event => {
            save(
                "intensity",
                Number(event.target.value) / 100
            );
        });

    get("settingSpeed")
        .addEventListener("input", event => {
            save("speed", Number(event.target.value));
        });

    get("settingFont")
        .addEventListener("input", event => {
            save("fontSize", Number(event.target.value));
        });

    // Restablecer todos los ajustes

    get("settingsReset")
        .addEventListener("click", () => {

            settings = { ...defaults };

            ASCIIPerformance.setMode("balanced");

            chrome.storage.local.set(defaults);

            updateControls();
        });

    // Cambiar entre galeria y configuracion

    function showSettings(open) {

        view.hidden = !open;

        panel.classList.toggle(
            "settings-open",
            open
        );

        button.classList.toggle(
            "active",
            open
        );

        button.setAttribute(
            "aria-expanded",
            String(open)
        );

        const heading = panel.querySelector("h2");

        if (heading) {

            heading.textContent =
                open ? "Settings" : "Themes";
        }

        get("random").hidden = open;

        panel.scrollTop = 0;

        if (open) {
            updateControls();
        }
    }

    button.addEventListener("click", () => {

        showSettings(view.hidden);
    });

    // Regresar a la galeria al cerrar el panel

    const panelObserver = new MutationObserver(() => {

        if (panel.hidden) {

            showSettings(false);
        }
    });

    panelObserver.observe(panel, {
        attributes: true,
        attributeFilter: ["hidden"]
    });

    // Recuperar preferencias guardadas

    chrome.storage.local.get(defaults, saved => {

        settings = {
            ...defaults,
            ...saved
        };

        updateControls();
    });

    // Sincronizar con el menu de Chrome

    chrome.storage.onChanged.addListener(
        (changes, area) => {

            if (area !== "local") return;

            let changed = false;

            for (const key in changes) {

                if (key in defaults) {

                    settings[key] =
                        changes[key].newValue ??
                        defaults[key];

                    changed = true;
                }
            }

            if (changed) {

                updateControls();
            }
        }
    );

})();
