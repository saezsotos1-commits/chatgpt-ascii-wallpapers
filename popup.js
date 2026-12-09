
// ChatGPT ASCII Wallpapers
// Control del menu - Version 0.1.0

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

// Actualizar valores visibles

function updateLabels() {
    intensityValue.textContent = `${intensity.value}%`;
    speedValue.textContent = `${Number(speed.value).toFixed(1)}x`;
    fontSizeValue.textContent = `${fontSize.value}px`;
}

// Cargar configuracion

function loadSettings(settings) {
    enabled.checked = settings.enabled;
    theme.value = settings.theme;
    intensity.value = Math.round(settings.intensity * 100);
    speed.value = settings.speed;
    fontSize.value = settings.fontSize;

    updateLabels();
}

// Guardar configuracion

function saveSettings() {
    const settings = {
        enabled: enabled.checked,
        theme: theme.value,
        intensity: Number(intensity.value) / 100,
        speed: Number(speed.value),
        fontSize: Number(fontSize.value)
    };

    chrome.storage.local.set(settings);

    updateLabels();
}

// Recuperar preferencias guardadas

chrome.storage.local.get(defaults, (settings) => {
    loadSettings(settings);
});

// Escuchar cambios en los controles

enabled.addEventListener("change", saveSettings);
theme.addEventListener("change", saveSettings);
intensity.addEventListener("input", saveSettings);
speed.addEventListener("input", saveSettings);
fontSize.addEventListener("input", saveSettings);

// Restablecer configuracion original

reset.addEventListener("click", () => {
    loadSettings(defaults);
    saveSettings();
});
