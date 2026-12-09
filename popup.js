
// ChatGPT ASCII Wallpapers
// Version 0.2.0 - Correccion del catalogo

const defaults = {
    enabled: true,
    theme: "galaxy",
    intensity: 0.45,
    speed: 1,
    fontSize: 12
};

const enabled = document.getElementById("enabled");
const theme = document.getElementById("theme");
const intensity = document.getElementById("intensity");
const speed = document.getElementById("speed");
const fontSize = document.getElementById("fontSize");

const intensityValue = document.getElementById("intensityValue");
const speedValue = document.getElementById("speedValue");
const fontSizeValue = document.getElementById("fontSizeValue");

const reset = document.getElementById("reset");

// Cargar catalogo de Antigravity

function loadCatalog() {
    if (typeof AntigravityThemes === "undefined") {
        console.error("El catalogo de Antigravity no se cargo.");
        return;
    }

    const catalog = Object.entries(AntigravityThemes)
        .sort((a, b) => a[1].name.localeCompare(b[1].name));

    console.log("Temas disponibles:", catalog.length);

    if (catalog.length === 0) {
        console.error("El catalogo esta vacio.");
        return;
    }

    const originalGroup = document.createElement("optgroup");
    originalGroup.label = "Antigravity Originals";

    for (const [id, data] of catalog) {
        const option = document.createElement("option");
        option.value = id;
        option.textContent = data.name;
        originalGroup.appendChild(option);
    }

    const classicGroup = document.createElement("optgroup");
    classicGroup.label = "Classic Wallpapers";

    const classicThemes = [
        ["galaxy", "Spiral Galaxy"],
        ["matrix", "Digital Rain"],
        ["aurora", "Aurora"]
    ];

    for (const [id, name] of classicThemes) {
        const option = document.createElement("option");
        option.value = id;
        option.textContent = name;
        classicGroup.appendChild(option);
    }

    theme.replaceChildren(originalGroup, classicGroup);

    const info = document.querySelector(".info");

    if (info) {
        info.textContent =
            `${catalog.length + 3} fondos disponibles: ` +
            `${catalog.length} originales de Antigravity ` +
            `y 3 clasicos.`;
    }
}

// Actualizar valores visibles

function updateLabels() {
    intensityValue.textContent = `${intensity.value}%`;
    speedValue.textContent =
        `${Number(speed.value).toFixed(1)}x`;
    fontSizeValue.textContent = `${fontSize.value}px`;
}

// Cargar preferencias

function loadSettings(settings) {
    enabled.checked = settings.enabled;

    theme.value = settings.theme;

    if (!theme.value) {
        theme.value = defaults.theme;
    }

    intensity.value = Math.round(settings.intensity * 100);
    speed.value = settings.speed;
    fontSize.value = settings.fontSize;

    updateLabels();
}

// Guardar preferencias

function saveSettings() {
    chrome.storage.local.set({
        enabled: enabled.checked,
        theme: theme.value,
        intensity: Number(intensity.value) / 100,
        speed: Number(speed.value),
        fontSize: Number(fontSize.value)
    });

    updateLabels();
}

// Inicializar catalogo

loadCatalog();

// Recuperar configuracion

chrome.storage.local.get(defaults, loadSettings);

// Eventos de los controles

enabled.addEventListener("change", saveSettings);
theme.addEventListener("change", saveSettings);
intensity.addEventListener("input", saveSettings);
speed.addEventListener("input", saveSettings);
fontSize.addEventListener("input", saveSettings);

reset.addEventListener("click", () => {
    loadSettings(defaults);
    saveSettings();
});
