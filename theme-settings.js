
// ChatGPT ASCII Wallpapers
// Configuracion avanzada bilingue - justware
// Integracion de perfiles de rendimiento

(() => {

    "use strict";

    const host =
        document.getElementById("ascii-theme-button");

    if (!host || !host.shadowRoot) return;

    const shadow = host.shadowRoot;

    const panel =
        shadow.getElementById("panel");

    const root =
        document.documentElement;

    if (
        !panel ||
        shadow.getElementById("settingsButton")
    ) return;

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

    let language =
        ASCIITranslations.getDefaultLanguage();

    const t = key =>
        ASCIITranslations.translate(
            key,
            language
        );

    // Estilos del menu

    const style =
        document.createElement("style");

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

    const button =
        document.createElement("button");

    button.id = "settingsButton";

    button.className = "icon-button";

    button.title =
        t("settings");

    button.setAttribute(
        "aria-label",
        t("settings")
    );

    button.setAttribute(
        "aria-expanded",
        "false"
    );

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

    const closeButton =
        shadow.getElementById("close");

    closeButton.before(button);

    // Contenido del menu

    const view =
        document.createElement("div");

    view.id = "settingsView";

    view.hidden = true;

    view.innerHTML = `

        <div class="settings-heading"
             data-i18n="performanceHeading">
            PERFORMANCE
        </div>

        <div class="setting-row">

            <div class="performance-options"
                 role="radiogroup"
                 aria-label="Performance profile">

                <label class="performance-option">

                    <input type="radio"
                           name="performanceMode"
                           value="eco">

                    <div>

                        <div class="performance-option-title"
                             data-i18n="eco">
                            Battery saver
                        </div>

                        <div class="performance-option-description"
                             data-i18n="ecoDescription">
                            Lower resource usage.
                        </div>

                    </div>

                </label>

                <label class="performance-option">

                    <input type="radio"
                           name="performanceMode"
                           value="balanced">

                    <div>

                        <div class="performance-option-title"
                             data-i18n="balanced">
                            Balanced
                        </div>

                        <div class="performance-option-description"
                             data-i18n="balancedDescription">
                            Balance between smoothness
                            and resource usage.
                        </div>

                    </div>

                </label>

                <label class="performance-option">

                    <input type="radio"
                           name="performanceMode"
                           value="max">

                    <div>

                        <div class="performance-option-title"
                             data-i18n="maxTitle">
                            Maximum performance
                        </div>

                        <div class="performance-option-description"
                             data-i18n="maxDescription">
                            Smoother animations.
                        </div>

                    </div>

                </label>

            </div>

            <div class="performance-stats">

                <div class="performance-stat">

                    <span class="performance-number"
                          id="performanceFPS">30</span>

                    <span class="performance-label"
                          data-i18n="backgroundFPS">
                        Wallpaper FPS
                    </span>

                </div>

                <div class="performance-stat">

                    <span class="performance-number"
                          id="performancePreview">15</span>

                    <span class="performance-label"
                          data-i18n="previewFPS">
                        Preview FPS
                    </span>

                </div>

                <div class="performance-stat">

                    <span class="performance-number"
                          id="performanceBlur">12px</span>

                    <span class="performance-label"
                          data-i18n="maxGlass">
                        Max glass blur
                    </span>

                </div>

            </div>

            <div class="performance-note"
                 data-i18n="performanceNote">

                Performance limits for this profile.
                Animations stop automatically
                in hidden tabs.

            </div>

        </div>

        <div class="settings-heading"
             data-i18n="appearance">
            APPEARANCE
        </div>

        <div class="setting-row">

            <div class="setting-line">

                <label for="settingAdaptive"
                       data-i18n="adaptive">
                    Adaptive colors
                </label>

                <input type="checkbox"
                       id="settingAdaptive">

            </div>

            <div class="setting-description"
                 data-i18n="adaptiveDescription">

                Synchronizes ChatGPT colors
                with the selected wallpaper.

            </div>

        </div>

        <div class="setting-row">

            <div class="setting-line">

                <label for="settingGlass"
                       data-i18n="glass">
                    Glass effect
                </label>

                <input type="checkbox"
                       id="settingGlass">

            </div>

            <div class="setting-description"
                 data-i18n="glassDescription">

                Enables transparency and blur.

            </div>

        </div>

        <div class="setting-row">

            <div class="setting-line">

                <label for="settingOpacity"
                       data-i18n="opacity">
                    Opacity
                </label>

                <span class="setting-value"
                      id="opacityLabel">65%</span>

            </div>

            <input type="range"
                   id="settingOpacity"
                   min="20"
                   max="100"
                   step="1">

        </div>

        <div class="setting-row">

            <div class="setting-line">

                <label for="settingBlur"
                       data-i18n="blur">
                    Blur
                </label>

                <span class="setting-value"
                      id="blurLabel">12px</span>

            </div>

            <input type="range"
                   id="settingBlur"
                   min="0"
                   max="30"
                   step="1">

            <div class="setting-description"
                 id="effectiveBlurLabel">
            </div>

        </div>

        <div class="settings-heading"
             data-i18n="animation">
            ASCII ANIMATION
        </div>

        <div class="setting-row">

            <div class="setting-line">

                <label for="settingIntensity"
                       data-i18n="intensity">
                    Intensity
                </label>

                <span class="setting-value"
                      id="intensityLabel">45%</span>

            </div>

            <input type="range"
                   id="settingIntensity"
                   min="10"
                   max="100"
                   step="1">

        </div>

        <div class="setting-row">

            <div class="setting-line">

                <label for="settingSpeed"
                       data-i18n="speed">
                    Speed
                </label>

                <span class="setting-value"
                      id="speedLabel">1.0x</span>

            </div>

            <input type="range"
                   id="settingSpeed"
                   min="0.2"
                   max="3"
                   step="0.1">

        </div>

        <div class="setting-row">

            <div class="setting-line">

                <label for="settingFont"
                       data-i18n="fontSize">
                    Character size
                </label>

                <span class="setting-value"
                      id="fontLabel">12px</span>

            </div>

            <input type="range"
                   id="settingFont"
                   min="8"
                   max="24"
                   step="1">

        </div>

        <button class="icon-button"
                id="settingsReset"
                data-i18n="reset">

            Reset settings

        </button>

        <div class="settings-footer">

            <span id="settingsVersion"></span>

            <br>

            <span data-i18n="autoSaved">

                Changes are saved automatically.

            </span>

        </div>

    `;

    panel.appendChild(view);

    const get = id =>
        shadow.getElementById(id);

    // Aplicar idioma

    function applyLanguage() {

        view.querySelectorAll("[data-i18n]")
            .forEach(element => {

                element.textContent =
                    t(element.dataset.i18n);
            });

        button.title =
            t("settings");

        button.setAttribute(
            "aria-label",
            t("settings")
        );

        view.querySelector('[role="radiogroup"]')
            .setAttribute(
                "aria-label",
                t("profile")
            );

        get("settingsVersion").textContent =
            "ChatGPT ASCII Wallpapers v" +
            chrome.runtime.getManifest().version;

        panel.querySelector("h2")
            .textContent = t(
                view.hidden
                    ? "gallery"
                    : "settings"
            );

        updatePerformance();

        applyGlass();
    }

    // Actualizar indicadores de rendimiento

    function updatePerformance() {

        const profile =
            ASCIIPerformance.getProfile();

        const mode =
            ASCIIPerformance.getMode();

        view.querySelectorAll(
            'input[name="performanceMode"]'
        ).forEach(input => {

            input.checked =
                input.value === mode;

            input.closest(".performance-option")
                .classList.toggle(
                    "selected",
                    input.checked
                );
        });

        get("performanceFPS").textContent =
            ASCIIPerformance.getFPS() ||
            t("off");

        get("performancePreview").textContent =
            ASCIIPerformance.getPreviewFPS() ||
            t("off");

        get("performanceBlur").textContent =
            profile.maxBlur + "px";
    }

    // Aplicar transparencia y desenfoque

    function applyGlass() {

        const opacity =
            settings.glassEnabled
                ? settings.glassOpacity
                : 100;

        const blur =
            settings.glassEnabled
                ? ASCIIPerformance.getBlur(
                    settings.glassBlur
                )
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
                ? t("appliedBlur") +
                  " " + blur + "px"
                : t("glassDisabled");

        if (
            settings.glassEnabled &&
            blur < settings.glassBlur
        ) {

            get("effectiveBlurLabel").textContent +=
                t("limited");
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
            Math.round(
                settings.intensity * 100
            ) + "%";

        get("speedLabel").textContent =
            Number(settings.speed)
                .toFixed(1) + "x";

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

        input.addEventListener(
            "change",
            () => {

                if (input.checked) {

                    ASCIIPerformance.setMode(
                        input.value
                    );
                }
            }
        );
    });

    // Sincronizar gestor de rendimiento

    ASCIIPerformance.subscribe(() => {

        updatePerformance();

        applyGlass();
    });

    // Eventos de apariencia

    get("settingAdaptive")
        .addEventListener(
            "change",
            event => {

                save(
                    "adaptiveColors",
                    event.target.checked
                );
            }
        );

    get("settingGlass")
        .addEventListener(
            "change",
            event => {

                save(
                    "glassEnabled",
                    event.target.checked
                );
            }
        );

    get("settingOpacity")
        .addEventListener(
            "input",
            event => {

                save(
                    "glassOpacity",
                    Number(event.target.value)
                );
            }
        );

    get("settingBlur")
        .addEventListener(
            "input",
            event => {

                save(
                    "glassBlur",
                    Number(event.target.value)
                );
            }
        );

    // Eventos de animacion

    get("settingIntensity")
        .addEventListener(
            "input",
            event => {

                save(
                    "intensity",
                    Number(event.target.value) / 100
                );
            }
        );

    get("settingSpeed")
        .addEventListener(
            "input",
            event => {

                save(
                    "speed",
                    Number(event.target.value)
                );
            }
        );

    get("settingFont")
        .addEventListener(
            "input",
            event => {

                save(
                    "fontSize",
                    Number(event.target.value)
                );
            }
        );

    // Restablecer ajustes
    // El idioma seleccionado se conserva

    get("settingsReset")
        .addEventListener(
            "click",
            () => {

                settings = { ...defaults };

                ASCIIPerformance.setMode(
                    "balanced"
                );

                chrome.storage.local.set(
                    defaults
                );

                updateControls();
            }
        );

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

        const heading =
            panel.querySelector("h2");

        if (heading) {

            heading.textContent =
                t(
                    open
                        ? "settings"
                        : "gallery"
                );
        }

        get("random").hidden = open;

        panel.scrollTop = 0;

        if (open) {

            updateControls();
        }
    }

    button.addEventListener(
        "click",
        () => {

            showSettings(view.hidden);
        }
    );

    // Regresar a la galeria al cerrar

    const panelObserver =
        new MutationObserver(() => {

            if (panel.hidden) {

                showSettings(false);
            }
        });

    panelObserver.observe(

        panel,

        {
            attributes: true,

            attributeFilter: ["hidden"]
        }
    );

    // Recuperar preferencias guardadas

    chrome.storage.local.get({

        ...defaults,

        language:
            ASCIITranslations.getDefaultLanguage()

    }, saved => {

        language =
            ASCIITranslations.normalizeLanguage(
                saved.language
            );

        delete saved.language;

        settings = {

            ...defaults,

            ...saved
        };

        applyLanguage();

        updateControls();
    });

    // Sincronizar con el popup de Chrome

    chrome.storage.onChanged.addListener(
        (changes, area) => {

            if (area !== "local") return;

            // Actualizar idioma

            if (changes.language) {

                language =
                    ASCIITranslations.normalizeLanguage(
                        changes.language.newValue
                    );

                applyLanguage();
            }

            // Actualizar configuracion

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
