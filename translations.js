
// ChatGPT ASCII Wallpapers
// Sistema de idiomas - justware

const ASCIITranslations = (() => {

    "use strict";

    const dictionary = {

        en: {
            language: "Language",
            active: "ACTIVE",
            disabled: "DISABLED",
            currentTheme: "CURRENT THEME",
            openChatGPT: "Open ChatGPT",
            performance: "Performance",
            eco: "Battery saver",
            balanced: "Balanced",
            max: "Maximum",
            advanced: "Advanced settings",
            intensity: "Intensity",
            speed: "Speed",
            fontSize: "Character size",
            reset: "Reset settings",
            themes: "themes",
            renderScale: "render scale",
            originals: "Antigravity Originals",
            classics: "Classic Wallpapers",
            basedOn: "Based on",
            license: "MIT License",
            enableWallpaper: "Enable or disable wallpaper",
            selectWallpaper: "Select wallpaper",
            saveError: "Unable to save settings."
        },

        es: {
            language: "Idioma",
            active: "ACTIVO",
            disabled: "DESACTIVADO",
            currentTheme: "TEMA ACTUAL",
            openChatGPT: "Abrir ChatGPT",
            performance: "Rendimiento",
            eco: "Ahorro de batería",
            balanced: "Equilibrado",
            max: "Máximo",
            advanced: "Configuración avanzada",
            intensity: "Intensidad",
            speed: "Velocidad",
            fontSize: "Tamaño de caracteres",
            reset: "Restablecer configuración",
            themes: "temas",
            renderScale: "escala de resolución",
            originals: "Originales de Antigravity",
            classics: "Fondos clásicos",
            basedOn: "Basado en",
            license: "Licencia MIT",
            enableWallpaper: "Activar o desactivar fondo",
            selectWallpaper: "Seleccionar fondo",
            saveError: "No se pudieron guardar los ajustes."
        }

    };

    function getDefaultLanguage() {

        const browserLanguage =
            chrome.i18n.getUILanguage();

        return browserLanguage
            .toLowerCase()
            .startsWith("es")
                ? "es"
                : "en";
    }

    function translate(key, language) {

        const selected =
            dictionary[language] ||
            dictionary.en;

        return selected[key] ||
            dictionary.en[key] ||
            key;
    }

    return Object.freeze({

        getDefaultLanguage,

        translate

    });

})();

