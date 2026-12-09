
// ChatGPT ASCII Wallpapers
// Integracion con ChatGPT - Version 0.1.0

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

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener("resize", resize);
    resize();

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

    function draw(timestamp) {
        requestAnimationFrame(draw);

        if (!settings.enabled || document.hidden) return;

        // Limitar la animacion a 30 FPS
        if (timestamp - lastFrame < 33) return;

        lastFrame = timestamp;
        time += 0.05 * settings.speed;

        const width = canvas.width;
        const height = canvas.height;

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

    requestAnimationFrame(draw);

})();
