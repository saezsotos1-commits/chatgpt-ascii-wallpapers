
// ChatGPT ASCII Wallpapers
// Gestor de rendimiento - Version 0.4.0

const ASCIIPerformance = (() => {

    "use strict";

    const profiles = Object.freeze({

        eco: Object.freeze({
            name: "Ahorro de bateria",
            fps: 15,
            previewFPS: 0,
            maxBlur: 4
        }),

        balanced: Object.freeze({
            name: "Equilibrado",
            fps: 30,
            previewFPS: 15,
            maxBlur: 12
        }),

        max: Object.freeze({
            name: "Maximo rendimiento",
            fps: 60,
            previewFPS: 30,
            maxBlur: 30
        })

    });

    let currentMode = "balanced";

    const listeners = new Set();

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    // Obtener el perfil actual

    function getProfile() {
        return profiles[currentMode];
    }

    function getMode() {
        return currentMode;
    }

    // Notificar a los modulos

    function notify() {

        for (const listener of listeners) {

            try {
                listener(getProfile(), currentMode);
            } catch (error) {
                console.warn(
                    "ASCII Performance:",
                    error
                );
            }
        }
    }

    // Actualizar el perfil local

    function applyMode(mode) {

        const nextMode =
            Object.hasOwn(profiles, mode)
                ? mode
                : "balanced";

        if (currentMode === nextMode) return;

        currentMode = nextMode;

        notify();
    }

    // Cambiar y guardar el perfil

    function setMode(mode) {

        if (!Object.hasOwn(profiles, mode)) return;

        applyMode(mode);

        chrome.storage.local.set({
            performanceMode: mode
        });
    }

    // Obtener limites de fotogramas

    function getFPS() {

        if (reducedMotion.matches) return 0;

        return getProfile().fps;
    }

    function getPreviewFPS() {

        if (reducedMotion.matches) return 0;

        return getProfile().previewFPS;
    }

    // Limitar el desenfoque Glass

    function getBlur(requestedBlur) {

        return Math.min(
            getProfile().maxBlur,
            Math.max(0, Number(requestedBlur) || 0)
        );
    }

    // Comprobar visibilidad de la pagina

    function shouldAnimate() {

        return (
            !document.hidden &&
            !reducedMotion.matches
        );
    }

    // Suscripcion de otros modulos

    function subscribe(listener) {

        listeners.add(listener);

        return () => {
            listeners.delete(listener);
        };
    }

    // Recuperar configuracion guardada

    chrome.storage.local.get({
        performanceMode: "balanced"
    }, saved => {

        applyMode(saved.performanceMode);
    });

    // Sincronizar cambios de configuracion

    chrome.storage.onChanged.addListener(
        (changes, area) => {

            if (area !== "local") return;

            if (changes.performanceMode) {

                applyMode(
                    changes.performanceMode.newValue
                );
            }
        }
    );

    document.addEventListener(
        "visibilitychange",
        notify
    );

    reducedMotion.addEventListener(
        "change",
        notify
    );

    return Object.freeze({
        getProfile,
        getMode,
        setMode,
        getFPS,
        getPreviewFPS,
        getBlur,
        shouldAnimate,
        subscribe
    });

})();

