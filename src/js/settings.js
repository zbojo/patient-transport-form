const STORAGE_KEY = "print-settings";
const MAX_OFFSET_MM = 5;
const DEFAULT_FONT_SIZE_PT = 9.5;
export const FONT_SIZE_LIMITS_PT = { min: 6, max: 12 };

function settingInputs(form) {
  return [...form.querySelectorAll("[data-setting]")];
}

function readOffset(input) {
  const value = input.valueAsNumber || 0;
  return `${Math.max(-MAX_OFFSET_MM, Math.min(MAX_OFFSET_MM, value))}mm`;
}

export function readFontSize(form) {
  const value = form.elements.fontSize.valueAsNumber;
  if (Number.isNaN(value)) return DEFAULT_FONT_SIZE_PT;
  return Math.max(FONT_SIZE_LIMITS_PT.min, Math.min(FONT_SIZE_LIMITS_PT.max, value));
}

export function loadSettings(form) {
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    // Storage is unavailable or corrupted; keep defaults.
  }
  for (const input of settingInputs(form)) {
    if (!(input.name in saved)) continue;
    if (input.type === "checkbox") input.checked = saved[input.name];
    else input.value = saved[input.name];
  }
}

// Stores print settings only, never patient data.
export function saveSettings(form) {
  const entries = settingInputs(form).map((input) => [
    input.name,
    input.type === "checkbox" ? input.checked : input.value,
  ]);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // Settings still apply to the current session.
  }
}

export function applySettings(form) {
  const { printSide, cutLines, backOffsetX, backOffsetY } = form.elements;
  const { body } = document;
  body.dataset.printSide = printSide.value;
  body.classList.toggle("has-cut-lines", cutLines.checked);
  body.style.setProperty("--back-offset-x", readOffset(backOffsetX));
  body.style.setProperty("--back-offset-y", readOffset(backOffsetY));
}
