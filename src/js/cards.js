import { fitText } from "./fit.js";

const CARDS_PER_SHEET = 4;

export function createCards() {
  for (const side of ["front", "back"]) {
    const template = document.getElementById(`${side}-card`);
    const sheet = document.querySelector(`[data-sheet="${side}"]`);
    for (let i = 0; i < CARDS_PER_SHEET; i += 1) {
      sheet.append(template.content.cloneNode(true));
    }
  }
}

// Fills all cards and returns names of fields that do not fit.
export function renderCards({ fields, options }, maxSizePt) {
  const overflowing = new Set();

  for (const element of document.querySelectorAll("[data-field]")) {
    const name = element.dataset.field;
    element.textContent = fields[name];
    const container = element.closest("[data-fit]") ?? element;
    if (!fitText(element, container, maxSizePt)) overflowing.add(name);
  }

  // Unselected options are struck out once the group has a selection.
  for (const element of document.querySelectorAll("[data-option]")) {
    const selected = options[element.dataset.group];
    const isStruck = selected.length > 0 && !selected.includes(element.dataset.option);
    element.classList.toggle("is-struck", isStruck);
  }

  return [...overflowing];
}
