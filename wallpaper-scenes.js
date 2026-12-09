
// ChatGPT ASCII Wallpapers
// Motor de animaciones - Version 0.1.0

const WallpaperScenes = {
    matrix(x, y, t) {
        const seed = Math.abs(Math.sin(x * 78.233) * 43758.5453) % 1;
        const position = ((y - t * (0.5 + seed) + seed * 100) % 30 + 30) % 30;

        return {
            intensity: Math.exp(-position / 5),
            hue: 135
        };
    },

    galaxy(x, y, t) {
        const radius = Math.sqrt(x * x + y * y);
        const angle = Math.atan2(y, x);

        const spiral = Math.pow(
            Math.max(0, Math.cos(angle * 3 - radius * 7 + t * 0.2)),
            5
        );

        return {
            intensity: spiral * Math.exp(-radius * 0.8),
            hue: 240 + radius * 35
        };
    },

    aurora(x, y, t) {
        const wave =
            Math.sin(x * 3 + t * 0.3) * 0.35 +
            Math.sin(x * 6 - t * 0.2) * 0.15;

        return {
            intensity: Math.exp(-Math.pow((y - wave) * 4, 2)),
            hue: 150 + 45 * Math.sin(x + t * 0.2)
        };
    }
};
