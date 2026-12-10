
// ChatGPT ASCII Wallpapers
// Galeria integrada bilingue - justware
// Motor original de Antigravity - Licencia MIT

(() => {

    "use strict";

    if (document.getElementById("ascii-theme-button")) return;

    const host = document.createElement("div");

    host.id = "ascii-theme-button";

    document.body.appendChild(host);

    const shadow = host.attachShadow({ mode: "open" });

    shadow.innerHTML = `
        <style>

            :host {
                all: initial;
                position: fixed;
                top: 12px;
                right: 65px;
                z-index: 10000;
                font-family: Arial, sans-serif;
                color: #eeeeee;
                color-scheme: dark;
            }

            * {
                box-sizing: border-box;
            }

            button, input {
                font: inherit;
            }

            button {
                cursor: pointer;
                color: #eeeeee;
            }

            button:focus-visible,
            input:focus-visible {
                outline: 2px solid #a5b4fc;
                outline-offset: 2px;
            }

            #togglePanel {
                padding: 9px 16px;
                border: 1px solid #465064;
                border-radius: 9px;
                background: rgba(20, 25, 35, 0.88);
                backdrop-filter: blur(12px);
                font-size: 13px;
                transition: background 0.2s;
            }

            #togglePanel:hover {
                background: #303c50;
            }

            #panel {
                position: fixed;
                top: 58px;
                right: 16px;
                width: min(420px, calc(100vw - 32px));
                max-height: calc(100vh - 80px);
                background: rgba(14, 19, 28, 0.97);
                border: 1px solid #364052;
                border-radius: 16px;
                box-shadow: 0 20px 70px #0008;
                backdrop-filter: blur(20px);
                padding: 18px;
                overflow-y: auto;
                overscroll-behavior: contain;
            }

            #panel[hidden] {
                display: none;
            }

            .header {
                display: flex;
                align-items: center;
                gap: 8px;
            }

            h2 {
                font-size: 22px;
                margin: 0;
                flex: 1;
            }

            .icon-button {
                padding: 8px 12px;
                border: 1px solid #364052;
                border-radius: 8px;
                background: #1b2330;
                font-size: 13px;
            }

            .subtitle {
                font-size: 12px;
                color: #9ca8bb;
                margin: 10px 0 16px;
            }

            #search {
                width: 100%;
                border: 1px solid #364052;
                border-radius: 9px;
                background: #171e29;
                color: #eeeeee;
                padding: 12px;
                outline: none;
                font-size: 13px;
                margin-bottom: 12px;
            }

            .filters {
                display: flex;
                gap: 6px;
                margin-bottom: 16px;
            }

            .filter {
                border: 1px solid #364052;
                border-radius: 7px;
                background: transparent;
                padding: 7px 10px;
                font-size: 12px;
            }

            .filter.active {
                background: #303e57;
                border-color: #8297c4;
            }

            #grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 12px;
            }

            .card {
                position: relative;
                background: #171e29;
                border: 1px solid #364052;
                border-radius: 10px;
                overflow: hidden;
            }

            .card:hover {
                border-color: #8599c3;
            }

            .card.selected {
                border-color: #a5b4fc;
                box-shadow: 0 0 0 1px #a5b4fc;
            }

            .choose {
                display: block;
                width: 100%;
                padding: 0;
                border: 0;
                background: transparent;
                text-align: left;
            }

            canvas {
                display: block;
                width: 100%;
                height: auto;
                aspect-ratio: 16 / 9;
            }

            .name {
                display: block;
                padding: 10px 32px 10px 10px;
                font-size: 12px;
            }

            .favorite {
                position: absolute;
                bottom: 3px;
                right: 5px;
                border: 0;
                background: transparent;
                color: #aaaaaa;
                font-size: 19px;
                padding: 4px;
            }

            .favorite.saved {
                color: #f28caf;
            }

            .bottom {
                display: flex;
                gap: 8px;
                margin-top: 16px;
            }

            .bottom button {
                flex: 1;
            }

            #count {
                color: #9ca8bb;
                font-size: 11px;
                margin-bottom: 12px;
            }

        </style>

        <button id="togglePanel"
                aria-expanded="false">
            Themes
        </button>

        <section id="panel" hidden>

            <div class="header">

                <h2>Themes</h2>

                <button class="icon-button"
                        id="random">
                    Random
                </button>

                <button class="icon-button"
                        id="close"
                        aria-label="Close gallery">
                    X
                </button>

            </div>

            <div class="subtitle">
                Personalize your workspace.
            </div>

            <input id="search"
                   type="search"
                   placeholder="Search wallpapers..."
                   aria-label="Search wallpapers">

            <div class="filters">

                <button class="filter active"
                        data-filter="all">
                    All
                </button>

                <button class="filter"
                        data-filter="dark">
                    Dark
                </button>

                <button class="filter"
                        data-filter="light">
                    Light
                </button>

                <button class="filter"
                        data-filter="favorites">
                    Favorites
                </button>

            </div>

            <div id="count"></div>

            <div id="grid"></div>

            <div class="bottom">

                <button class="icon-button"
                        id="off">
                    Disable wallpaper
                </button>

            </div>

        </section>
    `;

    const panel =
        shadow.getElementById("panel");

    const toggle =
        shadow.getElementById("togglePanel");

    const grid =
        shadow.getElementById("grid");

    const search =
        shadow.getElementById("search");

    const count =
        shadow.getElementById("count");

    const off =
        shadow.getElementById("off");

    let selected = "galaxy";

    let enabled = true;

    let favorites = [];

    let filter = "all";

    let language =
        ASCIITranslations.getDefaultLanguage();

    const t = key =>
        ASCIITranslations.translate(
            key,
            language
        );

    const themes =
        Object.entries(AntigravityThemes)
            .sort((a, b) =>
                a[1].name.localeCompare(
                    b[1].name
                )
            );

    // Aplicar idioma seleccionado

    function applyLanguage() {

        host.lang = language;

        toggle.textContent =
            t("gallery");

        panel.querySelector("h2").textContent =
            t(
                panel.classList.contains("settings-open")
                    ? "settings"
                    : "gallery"
            );

        shadow.getElementById("random")
            .textContent = t("random");

        shadow.getElementById("close")
            .setAttribute(
                "aria-label",
                t("closeGallery")
            );

        shadow.querySelector(".subtitle")
            .textContent = t("gallerySubtitle");

        search.placeholder =
            t("search");

        search.setAttribute(
            "aria-label",
            t("search")
        );

        shadow.querySelectorAll(".filter")
            .forEach(button => {

                button.textContent =
                    t(button.dataset.filter);
            });

        count.textContent =
            `${visibleThemes().length} ${t("available")}`;

        grid.querySelectorAll(".card")
            .forEach(card => {

                const saved =
                    favorites.includes(
                        card.dataset.id
                    );

                card.querySelector(".favorite")
                    .setAttribute(
                        "aria-label",
                        t(
                            saved
                                ? "removeFavorite"
                                : "addFavorite"
                        )
                    );
            });

        updateSelection();
    }

    // Renderizar solamente las vistas previas visibles

    const observer = new IntersectionObserver(

        entries => {

            for (const entry of entries) {

                if (!entry.isIntersecting) continue;

                const canvas = entry.target;

                const data =
                    AntigravityThemes[
                        canvas.dataset.id
                    ];

                if (data && !panel.hidden) {

                    try {

                        drawAsciiScene(

                            canvas.getContext("2d"),

                            canvas.width,

                            canvas.height,

                            data,

                            5,

                            1,

                            {
                                l: 0,
                                r: 0,
                                t: 0
                            },

                            {
                                glyphs: "ascii",
                                scale: "fine"
                            }
                        );

                        observer.unobserve(canvas);

                    } catch (error) {

                        console.warn(
                            "ASCII preview error:",
                            error
                        );

                        observer.unobserve(canvas);
                    }
                }
            }
        },

        {
            root: panel,
            rootMargin: "80px"
        }
    );

    // Seleccionar fondo

    function selectTheme(id) {

        selected = id;

        enabled = true;

        chrome.storage.local.set({

            theme: id,

            enabled: true
        });

        updateSelection();
    }

    // Actualizar seleccion

    function updateSelection() {

        grid.querySelectorAll(".card")
            .forEach(card => {

                const active =
                    enabled &&
                    card.dataset.id === selected;

                card.classList.toggle(
                    "selected",
                    active
                );

                card.querySelector(".choose")
                    .setAttribute(
                        "aria-pressed",
                        String(active)
                    );
            });

        off.textContent =
            enabled
                ? t("turnOff")
                : t("turnOn");
    }

    // Filtrar temas disponibles

    function visibleThemes() {

        const query =
            search.value.trim().toLowerCase();

        return themes.filter(([id, data]) => {

            const matchesSearch =
                data.name.toLowerCase()
                    .includes(query);

            let matchesFilter = true;

            if (filter === "dark") {

                matchesFilter =
                    !data.light;
            }

            if (filter === "light") {

                matchesFilter =
                    Boolean(data.light);
            }

            if (filter === "favorites") {

                matchesFilter =
                    favorites.includes(id);
            }

            return matchesSearch &&
                   matchesFilter;
        });
    }

    // Renderizar galeria

    function renderGallery() {

        observer.disconnect();

        grid.replaceChildren();

        const results =
            visibleThemes();

        count.textContent =
            `${results.length} ${t("available")}`;

        for (const [id, data] of results) {

            const card =
                document.createElement("div");

            card.className = "card";

            card.dataset.id = id;

            const choose =
                document.createElement("button");

            choose.className = "choose";

            const canvas =
                document.createElement("canvas");

            canvas.width = 240;

            canvas.height = 135;

            canvas.dataset.id = id;

            const name =
                document.createElement("span");

            name.className = "name";

            name.textContent = data.name;

            const favorite =
                document.createElement("button");

            favorite.className = "favorite";

            function updateFavorite() {

                const saved =
                    favorites.includes(id);

                favorite.textContent =
                    saved ? "♥" : "♡";

                favorite.classList.toggle(
                    "saved",
                    saved
                );

                favorite.setAttribute(

                    "aria-label",

                    t(
                        saved
                            ? "removeFavorite"
                            : "addFavorite"
                    )
                );

                favorite.setAttribute(
                    "aria-pressed",
                    String(saved)
                );
            }

            choose.addEventListener(
                "click",
                () => {

                    selectTheme(id);
                }
            );

            favorite.addEventListener(
                "click",
                () => {

                    if (favorites.includes(id)) {

                        favorites =
                            favorites.filter(
                                item => item !== id
                            );

                    } else {

                        favorites.push(id);
                    }

                    chrome.storage.local.set({

                        asciiFavorites: favorites
                    });

                    if (filter === "favorites") {

                        renderGallery();

                    } else {

                        updateFavorite();
                    }
                }
            );

            updateFavorite();

            choose.append(
                canvas,
                name
            );

            card.append(
                choose,
                favorite
            );

            grid.appendChild(card);

            observer.observe(canvas);
        }

        updateSelection();
    }

    // Cerrar panel

    function closePanel() {

        panel.hidden = true;

        toggle.setAttribute(
            "aria-expanded",
            "false"
        );

        observer.disconnect();
    }

    // Abrir panel

    toggle.addEventListener(
        "click",
        () => {

            if (!panel.hidden) {

                closePanel();

                return;
            }

            panel.hidden = false;

            toggle.setAttribute(
                "aria-expanded",
                "true"
            );

            renderGallery();

            search.focus();
        }
    );

    shadow.getElementById("close")
        .addEventListener(
            "click",
            closePanel
        );

    // Buscador

    search.addEventListener(
        "input",
        renderGallery
    );

    // Filtros

    shadow.querySelectorAll(".filter")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    filter =
                        button.dataset.filter;

                    shadow.querySelectorAll(".filter")
                        .forEach(item => {

                            item.classList.toggle(
                                "active",
                                item === button
                            );
                        });

                    renderGallery();
                }
            );
        });

    // Tema aleatorio

    shadow.getElementById("random")
        .addEventListener(
            "click",
            () => {

                const results =
                    visibleThemes();

                if (!results.length) return;

                const others =
                    results.filter(
                        ([id]) => id !== selected
                    );

                const pool =
                    others.length
                        ? others
                        : results;

                const index =
                    Math.floor(
                        Math.random() * pool.length
                    );

                selectTheme(
                    pool[index][0]
                );
            }
        );

    // Activar o desactivar fondo

    off.addEventListener(
        "click",
        () => {

            enabled = !enabled;

            chrome.storage.local.set({

                enabled
            });

            updateSelection();
        }
    );

    // Recuperar preferencias

    chrome.storage.local.get({

        theme: "galaxy",

        enabled: true,

        asciiFavorites: [],

        language:
            ASCIITranslations.getDefaultLanguage()

    }, settings => {

        selected =
            settings.theme;

        enabled =
            settings.enabled;

        favorites =
            settings.asciiFavorites;

        language =
            ASCIITranslations.normalizeLanguage(
                settings.language
            );

        applyLanguage();

        if (!panel.hidden) {

            renderGallery();
        }
    });

    // Sincronizar preferencias

    chrome.storage.onChanged.addListener(
        (changes, area) => {

            if (area !== "local") return;

            if (changes.theme) {

                selected =
                    changes.theme.newValue;
            }

            if (changes.enabled) {

                enabled =
                    changes.enabled.newValue;
            }

            if (changes.asciiFavorites) {

                favorites =
                    changes.asciiFavorites.newValue ||
                    [];
            }

            if (changes.language) {

                language =
                    ASCIITranslations.normalizeLanguage(
                        changes.language.newValue
                    );

                applyLanguage();

            } else {

                updateSelection();
            }
        }
    );

    // Cerrar con Escape

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                !panel.hidden
            ) {

                closePanel();
            }
        }
    );

    // Cerrar al pulsar fuera

    document.addEventListener(
        "pointerdown",
        event => {

            if (
                !panel.hidden &&
                !event.composedPath().includes(host)
            ) {

                closePanel();
            }
        }
    );

    // Colores adaptativos de la galeria

    const adaptiveStyle =
        document.createElement("style");

    adaptiveStyle.textContent = `

        button,
        .name,
        .choose,
        .filter {
            color: var(--ascii-fg, #eeeeee);
        }

        .filter {
            border-color: var(--ascii-border, #364052);
        }

        .filters {
            flex-wrap: wrap;
        }

        .favorite {
            color: var(--ascii-muted, #aaaaaa);
        }

        #search::placeholder {
            color: var(--ascii-muted, #9ca8bb);
        }

        #togglePanel,
        #panel {
            background: var(--ascii-panel, #101319);
            border-color: var(--ascii-border, #364052);
            color: var(--ascii-fg, #eeeeee);
        }

        .card,
        .icon-button,
        #search {
            background: var(--ascii-card, #171e29);
            border-color: var(--ascii-border, #364052);
            color: var(--ascii-fg, #eeeeee);
        }

        .subtitle,
        #count {
            color: var(--ascii-muted, #9ca8bb);
        }

        .card.selected,
        .card:hover {
            border-color: var(--ascii-accent, #a5b4fc);
        }

        .card.selected {
            box-shadow: 0 0 0 1px
                var(--ascii-accent, #a5b4fc);
        }

        .filter.active {
            background: var(--ascii-card, #303e57);
            border-color: var(--ascii-accent, #8297c4);
        }

        .favorite.saved {
            color: var(--ascii-accent, #f28caf);
        }

        #togglePanel:hover {
            background: var(--ascii-card, #303c50);
        }

        #panel,
        #togglePanel {
            background: color-mix(
                in srgb,
                var(--ascii-panel, #101319)
                var(--ascii-glass-opacity, 65%),
                transparent
            );

            backdrop-filter: blur(
                var(--ascii-glass-blur, 12px)
            );
        }

    `;

    shadow.appendChild(adaptiveStyle);

})();
