
// ChatGPT ASCII Wallpapers
// Colores adaptativos - Version 0.4.0
// Sincronizacion automatica de temas claros y oscuros

(() => {
    "use strict";

    const root = document.documentElement;

    const classicPalettes = {
        galaxy: {
            light: false,
            chrome: "#09071c",
            panel: "#0a081e",
            card: "#181436",
            fg: "#eeeaff",
            muted: "#b8b0d8",
            border: "#3c3570",
            accent: "#b9a3ff"
        },

        matrix: {
            light: false,
            chrome: "#030d07",
            panel: "#04110a",
            card: "#0c2214",
            fg: "#d9ffe4",
            muted: "#8fc9a2",
            border: "#1f5a34",
            accent: "#5dff8a"
        },

        aurora: {
            light: false,
            chrome: "#0a1724",
            panel: "#0b1826",
            card: "#16283a",
            fg: "#e9f4f2",
            muted: "#a9c4c4",
            border: "#35506a",
            accent: "#7cf2b4"
        }
    };

    const defaults = {
        enabled: true,
        theme: "galaxy",
        adaptiveColors: true
    };

    let settings = { ...defaults };

    const properties = [
        "chrome",
        "panel",
        "card",
        "fg",
        "muted",
        "border",
        "accent"
    ];

    // Conservar la apariencia nativa

    let originalTheme = root.getAttribute("data-theme");
    let managedTheme = null;

    // Sincronizar apariencia de ChatGPT

    function syncAppearance(isLight) {

        if (managedTheme === null) {
            originalTheme = root.getAttribute("data-theme");
        }

        managedTheme = isLight ? "light" : "dark";

        if (root.getAttribute("data-theme") !== managedTheme) {
            root.setAttribute("data-theme", managedTheme);
        }
    }

    // Restaurar apariencia original

    function restoreAppearance() {

        if (managedTheme === null) return;

        managedTheme = null;

        if (originalTheme === null) {
            root.removeAttribute("data-theme");
        } else {
            root.setAttribute("data-theme", originalTheme);
        }
    }

    function removeColors() {

        root.classList.remove("ascii-adaptive");
        root.classList.remove("ascii-light-theme");

        root.style.removeProperty("--ascii-color-scheme");

        for (const property of properties) {
            root.style.removeProperty("--ascii-" + property);
        }

        restoreAppearance();
    }

    // Aplicar colores del tema seleccionado

    function applyColors() {

        if (!settings.enabled || !settings.adaptiveColors) {
            removeColors();
            return;
        }

        const palette =
            AntigravityThemes[settings.theme] ||
            classicPalettes[settings.theme] ||
            classicPalettes.galaxy;

        for (const property of properties) {

            const color =
                palette[property] ||
                classicPalettes.galaxy[property];

            root.style.setProperty(
                "--ascii-" + property,
                color
            );
        }

        const isLight = Boolean(palette.light);

        root.classList.add("ascii-adaptive");

        root.classList.toggle(
            "ascii-light-theme",
            isLight
        );

        root.style.setProperty(
            "--ascii-color-scheme",
            isLight ? "light" : "dark"
        );

        syncAppearance(isLight);
    }

    // Detectar cambios externos de apariencia

    const appearanceObserver = new MutationObserver(() => {

        const currentTheme = root.getAttribute("data-theme");

        if (managedTheme === null) {
            originalTheme = currentTheme;
            return;
        }

        if (currentTheme !== managedTheme) {

            originalTheme = currentTheme;

            root.setAttribute("data-theme", managedTheme);
        }
    });

    appearanceObserver.observe(root, {
        attributes: true,
        attributeFilter: ["data-theme"]
    });

    // Cargar preferencias guardadas

    chrome.storage.local.get(defaults, saved => {

        settings = { ...defaults, ...saved };

        applyColors();
    });

    // Detectar cambios en tiempo real

    chrome.storage.onChanged.addListener((changes, area) => {

        if (area !== "local") return;

        let changed = false;

        for (const key in changes) {

            if (key in defaults) {

                settings[key] =
                    changes[key].newValue ?? defaults[key];

                changed = true;
            }
        }

        if (changed) {
            applyColors();
        }
    });

})();
