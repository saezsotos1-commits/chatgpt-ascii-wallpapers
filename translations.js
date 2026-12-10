
// ChatGPT ASCII Wallpapers
// Sistema de idiomas - justware
// English / Español

const ASCIITranslations = (() => {

    "use strict";

    const dictionary = {

        en: {

            // Popup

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
            saveError: "Unable to save settings.",

            // Galeria

            gallery: "Themes",
            settings: "Settings",
            random: "Random",
            closeGallery: "Close gallery",
            gallerySubtitle: "Personalize your workspace.",
            search: "Search wallpapers...",
            all: "All",
            dark: "Dark",
            light: "Light",
            favorites: "Favorites",
            available: "wallpapers available",
            turnOff: "Disable wallpaper",
            turnOn: "Enable wallpaper",
            removeFavorite: "Remove from favorites",
            addFavorite: "Add to favorites",

            // Rendimiento

            performanceHeading: "PERFORMANCE",
            profile: "Performance profile",
            ecoDescription: "Lower resource usage.",
            balancedDescription: "Balance between smoothness and resource usage.",
            maxTitle: "Maximum performance",
            maxDescription: "Smoother animations.",
            backgroundFPS: "Wallpaper FPS",
            previewFPS: "Preview FPS",
            maxGlass: "Max glass blur",
            performanceNote: "Performance limits for this profile. Animations stop automatically in hidden tabs.",

            // Apariencia

            appearance: "APPEARANCE",
            adaptive: "Adaptive colors",
            adaptiveDescription: "Synchronizes ChatGPT colors with the selected wallpaper.",
            glass: "Glass effect",
            glassDescription: "Enables transparency and blur.",
            opacity: "Opacity",
            blur: "Blur",

            // Animacion

            animation: "ASCII ANIMATION",
            autoSaved: "Changes are saved automatically.",
            off: "OFF",
            appliedBlur: "Applied blur:",
            glassDisabled: "Glass effect disabled.",
            limited: " (limited by the performance profile)"
        },

        es: {

            // Popup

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
            saveError: "No se pudieron guardar los ajustes.",

            // Galeria

            gallery: "Temas",
            settings: "Configuración",
            random: "Aleatorio",
            closeGallery: "Cerrar galería",
            gallerySubtitle: "Personaliza tu espacio de trabajo.",
            search: "Buscar fondos...",
            all: "Todos",
            dark: "Oscuros",
            light: "Claros",
            favorites: "Favoritos",
            available: "fondos disponibles",
            turnOff: "Desactivar fondo",
            turnOn: "Activar fondo",
            removeFavorite: "Quitar de favoritos",
            addFavorite: "Añadir a favoritos",

            // Rendimiento

            performanceHeading: "RENDIMIENTO",
            profile: "Perfil de rendimiento",
            ecoDescription: "Menor consumo de recursos.",
            balancedDescription: "Equilibrio entre fluidez y consumo.",
            maxTitle: "Máximo rendimiento",
            maxDescription: "Animaciones con mayor fluidez.",
            backgroundFPS: "FPS fondo",
            previewFPS: "FPS previas",
            maxGlass: "Glass máximo",
            performanceNote: "Límites de rendimiento del perfil. Las animaciones se detienen automáticamente en pestañas ocultas.",

            // Apariencia

            appearance: "APARIENCIA",
            adaptive: "Colores adaptativos",
            adaptiveDescription: "Sincroniza los colores de ChatGPT con el fondo seleccionado.",
            glass: "Efecto Glass",
            glassDescription: "Activa transparencias y desenfoque.",
            opacity: "Opacidad",
            blur: "Desenfoque",

            // Animacion

            animation: "ANIMACIÓN ASCII",
            autoSaved: "Los cambios se guardan automáticamente.",
            off: "NO",
            appliedBlur: "Desenfoque aplicado:",
            glassDisabled: "Efecto Glass desactivado.",
            limited: " (limitado por el perfil de rendimiento)"
        }

    };

    function getDefaultLanguage() {

        return chrome.i18n.getUILanguage()
            .toLowerCase()
            .startsWith("es")
                ? "es"
                : "en";
    }

    function normalizeLanguage(value) {

        return value === "en" || value === "es"
            ? value
            : getDefaultLanguage();
    }

    function translate(key, language) {

        return dictionary[normalizeLanguage(language)][key]
            ?? dictionary.en[key]
            ?? key;
    }

    return Object.freeze({

        getDefaultLanguage,

        normalizeLanguage,

        translate

    });

})();
