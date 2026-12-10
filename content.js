
// ChatGPT ASCII Wallpapers
// Version 0.4.0
// Motor grafico con perfiles de rendimiento
// Licencia original: LICENSE-ANTIGRAVITY

(() => {
    "use strict";

    if (document.getElementById("ascii-wallpaper")) return;

    const canvas = document.createElement("canvas");
    canvas.id = "ascii-wallpaper";

    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");
    const characters = " .:-=+*#%@";

    const defaults = {
        enabled: true,
        theme: "galaxy",
        intensity: 0.45,
        speed: 1,
        fontSize: 12
    };

    let settings = { ...defaults };

    let time = 0;
    let lastFrame = null;
    let nextFrame = null;
    let animationId = null;
    let ready = false;

    // Ajustar el fondo al tamano de la pantalla

    function resize() {

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        if (ready) {
            restartAnimation();
        }
    }

    window.addEventListener("resize", resize);

    resize();

    // Motor original de nuestra extension

    function drawClassic(width, height) {

        ctx.clearRect(0, 0, width, height);

        ctx.font = `${settings.fontSize}px monospace`;

        const stepX = settings.fontSize * 0.65;
        const stepY = settings.fontSize;

        const scene =
            WallpaperScenes[settings.theme] ||
            WallpaperScenes.galaxy;

        for (let y = 0; y < height; y += stepY) {

            for (let x = 0; x < width; x += stepX) {

                let nx = (x - width / 2) / (height / 2);
                let ny = (y - height / 2) / (height / 2);

                if (settings.theme === "matrix") {

                    nx = Math.floor(x / stepX);
                    ny = Math.floor(y / stepY);
                }

                const result = scene(nx, ny, time);

                const value = Math.max(
                    0,
                    Math.min(1, result.intensity)
                );

                const index = Math.floor(
                    value * (characters.length - 1)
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

    // Motor original de Antigravity

    function drawAntigravity(width, height, theme) {

        let scale = "normal";

        if (settings.fontSize <= 11) {
            scale = "fine";
        }

        if (settings.fontSize >= 17) {
            scale = "chunky";
        }

        drawAsciiScene(
            ctx,
            width,
            height,
            theme,
            time,
            settings.intensity,
            undefined,
            {
                glyphs: "ascii",
                scale: scale,
                energy: 0,
                pulse: 0
            }
        );
    }

    // Dibujar el fotograma actual

    function renderFrame() {

        const width = canvas.width;
        const height = canvas.height;

        if (width <= 0 || height <= 0) return;

        const originalTheme =
            AntigravityThemes[settings.theme];

        if (originalTheme) {

            drawAntigravity(
                width,
                height,
                originalTheme
            );

        } else {

            drawClassic(width, height);
        }
    }

    // Comprobar si debemos animar

    function canAnimate() {

        return (
            ready &&
            settings.enabled &&
            ASCIIPerformance.shouldAnimate() &&
            ASCIIPerformance.getFPS() > 0
        );
    }

    // Detener completamente la animacion

    function stopAnimation() {

        if (animationId !== null) {

            cancelAnimationFrame(animationId);

            animationId = null;
        }

        lastFrame = null;
        nextFrame = null;
    }

    // Bucle principal con FPS dinamicos

    function draw(timestamp) {

        animationId = null;

        if (!canAnimate()) {

            stopAnimation();

            return;
        }

        const fps = ASCIIPerformance.getFPS();
        const frameInterval = 1000 / fps;

        if (
            nextFrame === null ||
            timestamp >= nextFrame - 0.5
        ) {

            const delta = lastFrame !== null
                ? Math.min(
                    (timestamp - lastFrame) / 1000,
                    0.1
                )
                : 0;

            lastFrame = timestamp;

            time += delta * settings.speed;

            renderFrame();

            if (nextFrame === null) {

                nextFrame = timestamp + frameInterval;

            } else {

                nextFrame += frameInterval;

                if (nextFrame <= timestamp) {
                    nextFrame =
                        timestamp + frameInterval;
                }
            }
        }

        animationId = requestAnimationFrame(draw);
    }

    // Iniciar la animacion

    function startAnimation() {

        if (!canAnimate()) return;

        if (animationId !== null) return;

        lastFrame = null;
        nextFrame = null;

        animationId = requestAnimationFrame(draw);
    }

    // Reiniciar segun las preferencias

    function restartAnimation() {

        stopAnimation();

        startAnimation();
    }

    // Actualizar preferencias visuales

    function updateSettings() {

        canvas.style.display =
            settings.enabled ? "block" : "none";

        document.documentElement.classList.toggle(
            "ascii-wallpaper-enabled",
            settings.enabled
        );

        restartAnimation();
    }

    // Recuperar configuracion guardada

    chrome.storage.local.get(defaults, saved => {

        settings = {
            ...defaults,
            ...saved
        };

        ready = true;

        updateSettings();
    });

    // Detectar cambios de configuracion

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

                updateSettings();
            }
        }
    );

    // Reaccionar a los cambios de rendimiento

    ASCIIPerformance.subscribe(() => {

        restartAnimation();
    });

})();
