
// ChatGPT ASCII Wallpapers
// Colores adaptativos - Version 0.3.0

(() => {
    "use strict";

    const root = document.documentElement;

    const classicPalettes = {
        galaxy: {
            chrome: "#09071c",
            panel: "#0a081e",
            card: "#181436",
            fg: "#eeeaff",
            muted: "#b8b0d8",
            border: "#3c3570",
            accent: "#b9a3ff"
        },

        matrix: {
            chrome: "#030d07",
            panel: "#04110a",
            card: "#0c2214",
            fg: "#d9ffe4",
            muted: "#8fc9a2",
            border: "#1f5a34",
            accent: "#5dff8a"
        },

        aurora: {
            chrome: "#0a1724",
            panel: "#0b1826",
            card: "#16283a",
            fg: "#e9f4f2",
            muted: "#a9c4c4",
            border: "#35506a",
            accent: "#7cf2b4"
        }
    };

    let settings = {
        enabled: true,
        theme: "galaxy",
        adaptiveColors: true
    };

    const properties = [
        "chrome",
        "panel",
        "card",
        "fg",
        "muted",
        "border",
        "accent"
    ];

    function removeColors() {
        root.classList.remove("ascii-adaptive");

        for (const property of properties) {
            root.style.removeProperty("--ascii-" + property);
        }
    }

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

        root.classList.add("ascii-adaptive");
    }

    chrome.storage.local.get(settings, saved => {
        settings = saved;
        applyColors();
    });

    chrome.storage.onChanged.addListener((changes, area) => {

        if (area !== "local") return;

        for (const key in changes) {
            if (key in settings) {
                settings[key] = changes[key].newValue;
            }
        }

        applyColors();
    });

})();
