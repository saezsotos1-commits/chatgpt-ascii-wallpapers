
// ChatGPT ASCII Wallpapers
// Popup bilingue by justware - Version 0.5.0
// English / Espanol

(() => {

    "use strict";

    const defaults = {
        enabled: true,
        theme: "galaxy",
        intensity: 0.45,
        speed: 1,
        fontSize: 12,
        performanceMode: "balanced",
        language: ASCIITranslations.getDefaultLanguage()
    };

    const classicThemes = {

        galaxy: {
            name: "Spiral Galaxy",
            background: "#09071c"
        },

        matrix: {
            name: "Digital Rain",
            background: "#030d07"
        },

        aurora: {
            name: "Aurora",
            background: "#0a1724"
        }
    };

    const performanceProfiles = {

        eco: {
            fps: 15,
            scale: 50
        },

        balanced: {
            fps: 30,
            scale: 75
        },

        max: {
            fps: 60,
            scale: 100
        }
    };

    const get = id =>
        document.getElementById(id);

    const enabled = get("enabled");
    const theme = get("theme");
    const intensity = get("intensity");
    const speed = get("speed");
    const fontSize = get("fontSize");
    const language = get("language");

    const performanceMode =
        get("performanceMode");

    const canvas = get("previewCanvas");
    const ctx = canvas.getContext("2d");

    let settings = { ...defaults };

    let ready = false;

    // Obtener traducciones

    function t(key) {

        return ASCIITranslations.translate(
            key,
            settings.language
        );
    }

    // Validar idioma

    function normalizeLanguage(value) {

        return value === "es" || value === "en"
            ? value
            : defaults.language;
    }

    // Aplicar idioma a la interfaz

    function applyLanguage() {

        settings.language =
            normalizeLanguage(settings.language);

        document.documentElement.lang =
            settings.language;

        language.value =
            settings.language;

        // Traducir elementos de texto

        document.querySelectorAll(
            "[data-i18n]"
        ).forEach(element => {

            const key =
                element.dataset.i18n;

            element.textContent =
                t(key);
        });

        // Traducir estado del fondo

        get("statusText").textContent =
            settings.enabled
                ? t("active")
                : t("disabled");

        // Traducir grupos del catalogo

        const groups =
            theme.querySelectorAll("optgroup");

        if (groups[0]) {

            groups[0].label =
                t("originals");
        }

        if (groups[1]) {

            groups[1].label =
                t("classics");
        }

        // Traducir cantidad de temas

        get("themeCount").textContent =
            theme.options.length +
            " " +
            t("themes");

        // Accesibilidad

        get("powerLabel").title =
            t("enableWallpaper");

        enabled.setAttribute(
            "aria-label",
            t("enableWallpaper")
        );

        theme.setAttribute(
            "aria-label",
            t("selectWallpaper")
        );
    }

    // Cargar catalogo completo

    function loadCatalog() {

        const originalGroup =
            document.createElement("optgroup");

        originalGroup.label =
            t("originals");

        const catalog =
            Object.entries(AntigravityThemes)
                .sort((a, b) =>
                    a[1].name.localeCompare(
                        b[1].name
                    )
                );

        for (const [id, data] of catalog) {

            const option =
                document.createElement("option");

            option.value = id;
            option.textContent = data.name;

            originalGroup.appendChild(option);
        }

        const classicGroup =
            document.createElement("optgroup");

        classicGroup.label =
            t("classics");

        for (
            const [id, data]
            of Object.entries(classicThemes)
        ) {

            const option =
                document.createElement("option");

            option.value = id;
            option.textContent = data.name;

            classicGroup.appendChild(option);
        }

        theme.replaceChildren(
            originalGroup,
            classicGroup
        );

        get("themeCount").textContent =
            theme.options.length +
            " " +
            t("themes");

        get("version").textContent =
            "v" +
            chrome.runtime.getManifest().version;
    }

    // Dibujar temas clasicos

    function drawClassicPreview(id) {

        const width = canvas.width;
        const height = canvas.height;

        const data =
            classicThemes[id] ||
            classicThemes.galaxy;

        ctx.fillStyle =
            data.background;

        ctx.fillRect(
            0,
            0,
            width,
            height
        );

        const characters =
            " .:-=+*#%@";

        const scene =
            WallpaperScenes[id] ||
            WallpaperScenes.galaxy;

        const size =
            Math.max(
                8,
                Number(settings.fontSize) || 12
            );

        ctx.font =
            size + "px monospace";

        const stepX = size * 0.65;
        const stepY = size;

        for (
            let y = 0;
            y < height;
            y += stepY
        ) {

            for (
                let x = 0;
                x < width;
                x += stepX
            ) {

                let nx =
                    (x - width / 2) /
                    (height / 2);

                let ny =
                    (y - height / 2) /
                    (height / 2);

                if (id === "matrix") {

                    nx = Math.floor(
                        x / stepX
                    );

                    ny = Math.floor(
                        y / stepY
                    );
                }

                const result =
                    scene(nx, ny, 5);

                const value = Math.max(
                    0,
                    Math.min(
                        1,
                        result.intensity
                    )
                );

                const index = Math.floor(
                    value *
                    (characters.length - 1)
                );

                if (index === 0) continue;

                const opacity =
                    value * settings.intensity;

                ctx.fillStyle =
                    `hsla(${result.hue}, 80%, 65%, ${opacity})`;

                ctx.fillText(
                    characters[index],
                    x,
                    y
                );
            }
        }
    }

    // Obtener escala de caracteres

    function getGlyphScale() {

        if (settings.fontSize <= 11) {

            return "fine";
        }

        if (settings.fontSize >= 17) {

            return "chunky";
        }

        return "normal";
    }

    // Actualizar estado visual

    function updateStatus() {

        get("preview").classList.toggle(
            "disabled",
            !settings.enabled
        );

        get("statusText").textContent =
            settings.enabled
                ? t("active")
                : t("disabled");
    }

    // Dibujar vista previa estatica

    function updatePreview() {

        const original =
            AntigravityThemes[settings.theme];

        const classic =
            classicThemes[settings.theme];

        get("themeName").textContent =
            original?.name ||
            classic?.name ||
            "Spiral Galaxy";

        updateStatus();

        if (!ctx) return;

        try {

            if (original) {

                drawAsciiScene(

                    ctx,

                    canvas.width,

                    canvas.height,

                    original,

                    5,

                    settings.intensity,

                    { l: 0, r: 0 },

                    {
                        glyphs: "ascii",
                        scale: getGlyphScale(),
                        energy: 0,
                        pulse: 0
                    }
                );

            } else {

                drawClassicPreview(
                    settings.theme
                );
            }

        } catch (error) {

            console.warn(
                "ASCII popup preview:",
                error
            );

            ctx.fillStyle =
                original?.sky ||
                classic?.background ||
                "#09071c";

            ctx.fillRect(
                0,
                0,
                canvas.width,
                canvas.height
            );
        }
    }

    // Actualizar etiquetas

    function updateLabels() {

        get("intensityValue").textContent =
            intensity.value + "%";

        get("speedValue").textContent =
            Number(speed.value).toFixed(1) + "x";

        get("fontSizeValue").textContent =
            fontSize.value + "px";

        const profile =
            performanceProfiles[
                performanceMode.value
            ] ||
            performanceProfiles.balanced;

        get("performanceInfo").textContent =
            profile.fps +
            " FPS · " +
            profile.scale +
            "% " +
            t("renderScale");
    }

    // Actualizar todos los controles

    function updateControls() {

        enabled.checked =
            settings.enabled;

        theme.value =
            settings.theme;

        if (!theme.value) {

            theme.value =
                defaults.theme;

            settings.theme =
                defaults.theme;
        }

        intensity.value =
            Math.round(
                settings.intensity * 100
            );

        speed.value =
            settings.speed;

        fontSize.value =
            settings.fontSize;

        performanceMode.value =
            settings.performanceMode;

        if (!performanceMode.value) {

            performanceMode.value =
                defaults.performanceMode;

            settings.performanceMode =
                defaults.performanceMode;
        }

        applyLanguage();

        updateLabels();

        updatePreview();
    }

    // Mostrar errores

    function showError(error) {

        console.error(
            "ASCII Wallpapers:",
            error
        );

        const message =
            get("message");

        message.textContent =
            t("saveError");

        message.hidden = false;
    }

    // Ocultar errores

    function clearError() {

        get("message").hidden = true;
    }

    // Guardar un ajuste individual

    async function save(key, value) {

        if (!ready) return;

        const previousValue =
            settings[key];

        settings[key] = value;

        if (key === "language") {

            applyLanguage();
        }

        updateLabels();

        if (
            key === "theme" ||
            key === "intensity" ||
            key === "fontSize"
        ) {

            updatePreview();

        } else if (key === "enabled") {

            updateStatus();
        }

        try {

            await chrome.storage.local.set({

                [key]: value
            });

            clearError();

        } catch (error) {

            settings[key] =
                previousValue;

            updateControls();

            showError(error);
        }
    }

    // Activar o desactivar fondo

    enabled.addEventListener(
        "change",
        () => save(
            "enabled",
            enabled.checked
        )
    );

    // Cambiar tema

    theme.addEventListener(
        "change",
        () => save(
            "theme",
            theme.value
        )
    );

    // Cambiar intensidad

    intensity.addEventListener(
        "input",
        updateLabels
    );

    intensity.addEventListener(
        "change",
        () => save(
            "intensity",
            Number(intensity.value) / 100
        )
    );

    // Cambiar velocidad

    speed.addEventListener(
        "input",
        updateLabels
    );

    speed.addEventListener(
        "change",
        () => save(
            "speed",
            Number(speed.value)
        )
    );

    // Cambiar tamano de caracteres

    fontSize.addEventListener(
        "input",
        updateLabels
    );

    fontSize.addEventListener(
        "change",
        () => save(
            "fontSize",
            Number(fontSize.value)
        )
    );

    // Cambiar perfil de rendimiento

    performanceMode.addEventListener(
        "change",
        () => save(
            "performanceMode",
            performanceMode.value
        )
    );

    // Cambiar idioma

    language.addEventListener(
        "change",
        () => save(
            "language",
            normalizeLanguage(language.value)
        )
    );

    // Abrir ChatGPT

    get("openChatGPT").addEventListener(
        "click",
        async () => {

            try {

                const tabs =
                    await chrome.tabs.query({

                        url: "https://chatgpt.com/*",

                        currentWindow: true
                    });

                if (tabs.length > 0) {

                    const activeTab =
                        tabs.find(tab => tab.active) ||
                        tabs[0];

                    await chrome.tabs.update(

                        activeTab.id,

                        { active: true }
                    );

                } else {

                    await chrome.tabs.create({

                        url: "https://chatgpt.com/"
                    });
                }

                window.close();

            } catch (error) {

                showError(error);
            }
        }
    );

    // Restablecer ajustes
    // Conservando el idioma seleccionado

    get("reset").addEventListener(
        "click",
        async () => {

            if (!ready) return;

            const previousSettings =
                { ...settings };

            const selectedLanguage =
                settings.language;

            settings = {

                ...defaults,

                language: selectedLanguage
            };

            updateControls();

            try {

                await chrome.storage.local.set(
                    settings
                );

                clearError();

            } catch (error) {

                settings =
                    previousSettings;

                updateControls();

                showError(error);
            }
        }
    );

    // Sincronizar preferencias

    chrome.storage.onChanged.addListener(
        (changes, area) => {

            if (area !== "local") return;

            let changed = false;

            let previewChanged = false;

            for (const key in changes) {

                if (key in defaults) {

                    const value =
                        changes[key].newValue ??
                        defaults[key];

                    if (settings[key] === value) {
                        continue;
                    }

                    settings[key] = value;

                    changed = true;

                    if (
                        key === "theme" ||
                        key === "intensity" ||
                        key === "fontSize"
                    ) {

                        previewChanged = true;
                    }
                }
            }

            if (!changed) return;

            if (previewChanged) {

                updateControls();

            } else {

                enabled.checked =
                    settings.enabled;

                speed.value =
                    settings.speed;

                performanceMode.value =
                    settings.performanceMode;

                applyLanguage();

                updateLabels();

                updateStatus();
            }
        }
    );

    // Inicializar popup

    async function initialize() {

        try {

            const saved =
                await chrome.storage.local.get(
                    defaults
                );

            settings = {

                ...defaults,

                ...saved
            };

            settings.language =
                normalizeLanguage(
                    settings.language
                );

            loadCatalog();

            ready = true;

            updateControls();

        } catch (error) {

            showError(error);
        }
    }

    initialize();

})();
