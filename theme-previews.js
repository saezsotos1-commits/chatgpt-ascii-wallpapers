
// ChatGPT ASCII Wallpapers
// Vistas previas animadas - Version 0.4.0

(() => {
    "use strict";

    const host = document.getElementById("ascii-theme-button");

    if (!host || !host.shadowRoot) return;

    const shadow = host.shadowRoot;

    const panel = shadow.getElementById("panel");
    const grid = shadow.getElementById("grid");

    if (!panel || !grid) return;

    // Configuracion de rendimiento

    const FPS = 15;
    const FRAME_INTERVAL = 1000 / FPS;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let activeCanvas = null;
    let activeTheme = null;
    let animationId = null;

    let startTime = 0;
    let lastFrame = 0;

    // Dibujar una escena

    function drawPreview(canvas, theme, seconds) {

        const ctx = canvas.getContext("2d");

        if (!ctx) return;

        drawAsciiScene(
            ctx,
            canvas.width,
            canvas.height,
            theme,
            seconds,
            1,
            { l: 0, r: 0, t: 0 },
            {
                glyphs: "ascii",
                scale: "fine",
                energy: 0,
                pulse: 0
            }
        );
    }

    // Comprobar si la tarjeta sigue visible

    function isVisible(canvas) {

        if (!canvas || !canvas.isConnected) {
            return false;
        }

        if (panel.hidden || document.hidden) {
            return false;
        }

        if (panel.classList.contains("settings-open")) {
            return false;
        }

        const rect = canvas.getBoundingClientRect();
        const panelRect = panel.getBoundingClientRect();

        return (
            rect.width > 0 &&
            rect.height > 0 &&
            rect.bottom > panelRect.top &&
            rect.top < panelRect.bottom &&
            rect.right > panelRect.left &&
            rect.left < panelRect.right
        );
    }

    // Detener la animacion activa

    function stopPreview() {

        if (animationId !== null) {
            cancelAnimationFrame(animationId);
        }

        animationId = null;

        if (activeCanvas) {

            activeCanvas.closest(".card")
                ?.classList.remove("preview-playing");
        }

        activeCanvas = null;
        activeTheme = null;

        startTime = 0;
        lastFrame = 0;
    }

    // Bucle de animacion limitado a 15 FPS

    function animate(timestamp) {

        if (
            !activeCanvas ||
            !activeTheme ||
            reducedMotion.matches ||
            !isVisible(activeCanvas)
        ) {
            stopPreview();
            return;
        }

        if (timestamp - lastFrame >= FRAME_INTERVAL) {

            lastFrame = timestamp;

            const seconds =
                5 + (timestamp - startTime) / 1000;

            try {

                drawPreview(
                    activeCanvas,
                    activeTheme,
                    seconds
                );

            } catch (error) {

                console.warn(
                    "ASCII preview error:",
                    error
                );

                stopPreview();
                return;
            }
        }

        animationId = requestAnimationFrame(animate);
    }

    // Iniciar una vista previa

    function startPreview(card) {

        if (
            reducedMotion.matches ||
            panel.hidden ||
            document.hidden
        ) {
            return;
        }

        const canvas = card.querySelector("canvas");

        if (!canvas) return;

        const theme = AntigravityThemes[canvas.dataset.id];

        if (!theme) return;

        if (canvas === activeCanvas) return;

        stopPreview();

        activeCanvas = canvas;
        activeTheme = theme;

        startTime = performance.now();
        lastFrame = 0;

        card.classList.add("preview-playing");

        animationId = requestAnimationFrame(animate);
    }

    // Detectar el cursor sobre las tarjetas

    grid.addEventListener("pointerover", event => {

        if (event.pointerType === "touch") return;

        const card = event.target.closest?.(".card");

        if (!card || !grid.contains(card)) return;

        startPreview(card);
    });

    // Detener cuando el cursor abandona la tarjeta

    grid.addEventListener("pointerout", event => {

        const card = event.target.closest?.(".card");

        if (!card) return;

        if (
            event.relatedTarget instanceof Node &&
            card.contains(event.relatedTarget)
        ) {
            return;
        }

        if (card.querySelector("canvas") === activeCanvas) {
            stopPreview();
        }
    });

    // Detener al salir completamente de la galeria

    grid.addEventListener("pointerleave", stopPreview);

    // Detener al cambiar de pestana

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            stopPreview();
        }
    });

    window.addEventListener("blur", stopPreview);

    // Detectar cierre de la galeria o apertura de Settings

    const panelObserver = new MutationObserver(() => {

        if (
            panel.hidden ||
            panel.classList.contains("settings-open")
        ) {
            stopPreview();
        }
    });

    panelObserver.observe(panel, {
        attributes: true,
        attributeFilter: ["hidden", "class"]
    });

    // Detener si cambia el catalogo

    const gridObserver = new MutationObserver(() => {

        if (activeCanvas && !activeCanvas.isConnected) {
            stopPreview();
        }
    });

    gridObserver.observe(grid, {
        childList: true
    });

    // Respetar movimiento reducido

    reducedMotion.addEventListener("change", () => {

        if (reducedMotion.matches) {
            stopPreview();
        }
    });

    // Estilos de la tarjeta animada

    const style = document.createElement("style");

    style.textContent = `
        .card.preview-playing {

            border-color:
                var(--ascii-accent, #a5b4fc);

            box-shadow:
                0 0 14px
                color-mix(
                    in srgb,
                    var(--ascii-accent, #a5b4fc) 20%,
                    transparent
                );
        }

        .card.preview-playing::after {

            content: "LIVE";

            position: absolute;

            top: 8px;
            right: 8px;

            padding: 4px 6px;

            background: rgba(0, 0, 0, 0.65);

            color: #ffffff;

            border: 1px solid
                rgba(255, 255, 255, 0.2);

            border-radius: 4px;

            font-size: 9px;

            letter-spacing: 1px;

            pointer-events: none;
        }
    `;

    shadow.appendChild(style);

})();
