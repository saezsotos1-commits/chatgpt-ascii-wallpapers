
// ChatGPT ASCII Wallpapers
// Vistas previas optimizadas - Version 0.4.0

(() => {
    "use strict";

    const host = document.getElementById("ascii-theme-button");

    if (!host || !host.shadowRoot) return;

    const shadow = host.shadowRoot;
    const panel = shadow.getElementById("panel");
    const grid = shadow.getElementById("grid");

    if (!panel || !grid) return;

    let activeCanvas = null;
    let activeTheme = null;
    let animationId = null;

    let startTime = 0;
    let nextFrame = null;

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

    // Comprobar visibilidad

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

    // Comprobar perfil de rendimiento

    function canAnimate() {

        return (
            ASCIIPerformance.shouldAnimate() &&
            ASCIIPerformance.getPreviewFPS() > 0
        );
    }

    // Detener vista previa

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
        nextFrame = null;
    }

    // Bucle con FPS dinamicos

    function animate(timestamp) {

        animationId = null;

        if (
            !activeCanvas ||
            !activeTheme ||
            !canAnimate() ||
            !isVisible(activeCanvas)
        ) {

            stopPreview();
            return;
        }

        const fps =
            ASCIIPerformance.getPreviewFPS();

        const frameInterval = 1000 / fps;

        if (
            nextFrame === null ||
            timestamp >= nextFrame - 0.5
        ) {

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

            if (nextFrame === null) {

                nextFrame =
                    timestamp + frameInterval;

            } else {

                nextFrame += frameInterval;

                if (nextFrame <= timestamp) {

                    nextFrame =
                        timestamp + frameInterval;
                }
            }
        }

        animationId =
            requestAnimationFrame(animate);
    }

    // Iniciar vista previa

    function startPreview(card) {

        if (!canAnimate() || panel.hidden) {
            return;
        }

        const canvas = card.querySelector("canvas");

        if (!canvas) return;

        const theme =
            AntigravityThemes[canvas.dataset.id];

        if (!theme) return;

        if (canvas === activeCanvas) return;

        stopPreview();

        activeCanvas = canvas;
        activeTheme = theme;

        startTime = performance.now();
        nextFrame = null;

        card.classList.add("preview-playing");

        animationId =
            requestAnimationFrame(animate);
    }

    // Detectar entrada del cursor

    grid.addEventListener("pointerover", event => {

        if (event.pointerType === "touch") return;

        const card =
            event.target.closest?.(".card");

        if (!card || !grid.contains(card)) return;

        startPreview(card);
    });

    // Detectar salida del cursor

    grid.addEventListener("pointerout", event => {

        const card =
            event.target.closest?.(".card");

        if (!card) return;

        if (
            event.relatedTarget instanceof Node &&
            card.contains(event.relatedTarget)
        ) {
            return;
        }

        if (
            card.querySelector("canvas") ===
            activeCanvas
        ) {

            stopPreview();
        }
    });

    grid.addEventListener(
        "pointerleave",
        stopPreview
    );

    window.addEventListener(
        "blur",
        stopPreview
    );

    // Detectar cierre de galeria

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

    // Detectar cambios del catalogo

    const gridObserver = new MutationObserver(() => {

        if (
            activeCanvas &&
            !activeCanvas.isConnected
        ) {

            stopPreview();
        }
    });

    gridObserver.observe(grid, {
        childList: true
    });

    // Sincronizar con el gestor de rendimiento

    ASCIIPerformance.subscribe(() => {

        if (!canAnimate()) {

            stopPreview();

        } else {

            nextFrame = null;
        }
    });

    // Estilos de tarjeta animada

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
