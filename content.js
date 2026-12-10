
// ChatGPT ASCII Wallpapers
// Version 0.5.0
// Motor grafico optimizado
// Licencia original: LICENSE-ANTIGRAVITY

(() => {

    "use strict";

    if (document.getElementById("ascii-wallpaper")) return;

    const canvas = document.createElement("canvas");

    canvas.id = "ascii-wallpaper";

    canvas.style.width = "100vw";
    canvas.style.height = "100vh";

    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        canvas.remove();
        return;
    }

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

    let renderedFrames = 0;
    let totalRenderTime = 0;
    let statsStart = performance.now();

    // Reiniciar estadisticas

    function resetStats() {

        renderedFrames = 0;
        totalRenderTime = 0;
        statsStart = performance.now();

        canvas.dataset.fps = "0";
        canvas.dataset.renderMs = "0";
    }

    // Actualizar estadisticas

    function updateStats(renderTime) {

        renderedFrames++;
        totalRenderTime += renderTime;

        const now = performance.now();
        const elapsed = now - statsStart;

        if (elapsed >= 1000) {

            const fps =
                renderedFrames * 1000 / elapsed;

            const averageRender =
                totalRenderTime / renderedFrames;

            canvas.dataset.fps =
                fps.toFixed(1);

            canvas.dataset.renderMs =
                averageRender.toFixed(2);

            renderedFrames = 0;
            totalRenderTime = 0;
            statsStart = now;
        }
    }

    // Resolucion dinamica

    function resize() {

        const scale =
            ASCIIPerformance.getRenderScale();

        const width = Math.max(
            1,
            Math.round(window.innerWidth * scale)
        );

        const height = Math.max(
            1,
            Math.round(window.innerHeight * scale)
        );

        if (canvas.width !== width) {
            canvas.width = width;
        }

        if (canvas.height !== height) {
            canvas.height = height;
        }

        canvas.dataset.renderScale =
            String(scale);

        canvas.dataset.resolution =
            width + "x" + height;
    }

    // Motor original de nuestra extension

    function drawClassic(width, height) {

        ctx.clearRect(0, 0, width, height);

        const fontSize = Math.max(
            8,
            Number(settings.fontSize) || 12
        );

        ctx.font = `${fontSize}px monospace`;

        const stepX = fontSize * 0.65;
        const stepY = fontSize;

        const halfWidth = width / 2;
        const halfHeight = height / 2;

        const scene =
            WallpaperScenes[settings.theme] ||
            WallpaperScenes.galaxy;

        const isMatrix =
            settings.theme === "matrix";

        const intensity = settings.intensity;

        for (let y = 0; y < height; y += stepY) {

            const ny = isMatrix
                ? Math.floor(y / stepY)
                : (y - halfHeight) / halfHeight;

            for (let x = 0; x < width; x += stepX) {

                const nx = isMatrix
                    ? Math.floor(x / stepX)
                    : (x - halfWidth) / halfHeight;

                const result = scene(nx, ny, time);

                const value = Math.max(
                    0,
                    Math.min(1, result.intensity)
                );

                const index = Math.floor(
                    value * (characters.length - 1)
                );

                if (index === 0) continue;

                const opacity = value * intensity;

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

    // Dibujar fotograma

    function renderFrame() {

        const width = canvas.width;
        const height = canvas.height;

        if (width <= 0 || height <= 0) return;

        const start = performance.now();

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

        updateStats(
            performance.now() - start
        );
    }

    // Comprobar estado de animacion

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

    // Bucle principal optimizado

    function draw(timestamp) {

        animationId = null;

        if (!canAnimate()) {

            stopAnimation();

            return;
        }

        const fps =
            ASCIIPerformance.getFPS();

        const interval =
            1000 / fps;

        if (
            nextFrame === null ||
            timestamp >= nextFrame - 0.5
        ) {

            const delta =
                lastFrame !== null
                    ? Math.min(
                        (timestamp - lastFrame) / 1000,
                        0.1
                    )
                    : 0;

            lastFrame = timestamp;

            time += delta * settings.speed;

            renderFrame();

            if (nextFrame === null) {

                nextFrame =
                    timestamp + interval;

            } else {

                nextFrame += interval;

                if (nextFrame <= timestamp) {

                    nextFrame =
                        timestamp + interval;
                }
            }
        }

        animationId =
            requestAnimationFrame(draw);
    }

    // Iniciar animacion

    function startAnimation() {

        if (!canAnimate()) return;

        if (animationId !== null) return;

        lastFrame = null;
        nextFrame = null;

        animationId =
            requestAnimationFrame(draw);
    }

    // Reiniciar segun el perfil

    function restartAnimation() {

        stopAnimation();

        resetStats();

        if (!ready || !settings.enabled) return;

        if (document.hidden) return;

        resize();

        if (canAnimate()) {

            startAnimation();

        } else {

            // Fondo estatico en movimiento reducido

            renderFrame();
        }
    }

    // Actualizar preferencias

    function updateSettings() {

        canvas.style.display =
            settings.enabled ? "block" : "none";

        document.documentElement.classList.toggle(
            "ascii-wallpaper-enabled",
            settings.enabled
        );

        restartAnimation();
    }

    // Cambios de tamano de la ventana

    window.addEventListener(
        "resize",
        restartAnimation
    );

    // Cargar preferencias guardadas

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

    // Cambios de perfil de rendimiento

    ASCIIPerformance.subscribe(() => {

        restartAnimation();
    });

})();

