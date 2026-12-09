
// ChatGPT ASCII Wallpapers
// Version 0.2.0
// Integracion del motor original de Antigravity.
// Licencia original: LICENSE-ANTIGRAVITY

(() => {
    "use strict";

    if (document.getElementById("ascii-wallpaper")) return;

    const canvas = document.createElement("canvas");
    canvas.id = "ascii-wallpaper";

    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");
    const characters = " .:-=+*#%@";

    let settings = {
        enabled: true,
        theme: "galaxy",
        intensity: 0.45,
        speed: 1,
        fontSize: 12
    };

    let time = 0;
    let lastFrame = 0;

    // Ajustar el fondo al tamaño de la pantalla

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener("resize", resize);
    resize();

    // Actualizar preferencias

    function updateSettings() {
        canvas.style.display =
            settings.enabled ? "block" : "none";

        document.documentElement.classList.toggle(
            "ascii-wallpaper-enabled",
            settings.enabled
        );
    }

    chrome.storage.local.get(settings, (saved) => {
        settings = saved;
        updateSettings();
    });

    chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== "local") return;

        for (const key in changes) {
            if (key in settings) {
                settings[key] = changes[key].newValue;
            }
        }

        updateSettings();
    });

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

                const opacity = value * settings.intensity;

                ctx.fillStyle =
                    `hsla(${result.hue}, 80%, 65%, ${opacity})`;

                ctx.fillText(characters[index], x, y);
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

    // Bucle principal de animacion

    function draw(timestamp) {

        requestAnimationFrame(draw);

        if (!settings.enabled || document.hidden) {
            lastFrame = 0;
            return;
        }

        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) return;

        // Limitar a aproximadamente 30 FPS

        if (lastFrame && timestamp - lastFrame < 33) return;

        const delta = lastFrame
            ? Math.min((timestamp - lastFrame) / 1000, 0.1)
            : 0;

        lastFrame = timestamp;

        time += delta * settings.speed;

        const width = canvas.width;
        const height = canvas.height;

        if (width <= 0 || height <= 0) return;

        // Seleccionar el motor correspondiente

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

    requestAnimationFrame(draw);

})();
