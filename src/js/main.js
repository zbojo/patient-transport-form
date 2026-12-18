import { createCards, renderCards } from "./cards.js";
import { formatBirthNumber, todayIso } from "./format.js";
import { readOrder } from "./order.js";
import { initPreview } from "./preview.js";
import { applySettings, loadSettings, saveSettings } from "./settings.js";

const OVERFLOW_LABELS = {
  patientName: "Meno a priezvisko",
  birthNumber: "Rodné číslo",
  insurerCode: "Kód poisťovne",
  address: "Bydlisko",
  pickup: "Miesto pristavenia",
  diagnosisCode: "Kód (MKCH 10)",
  escortReason: "Odôvodnenie dopravy sprievodcu",
  escortName: "Meno sprievodcu",
  transportFrom: "Doprava z",
  transportTo: "Doprava do",
  transportReason: "Z dôvodu",
  doctorCode: "Kód lekára / oddelenia",
  organization: "Dopravná organizácia",
  crew: "Posádka vozidla",
  vehicleCode: "Kód vozidla",
  licensePlate: "EČV",
};

const form = document.getElementById("order-form");
const warning = document.getElementById("overflow-warning");

function update() {
  const overflowing = renderCards(readOrder(form), Number(form.elements.fontSize.value));
  const labels = overflowing.map((name) => OVERFLOW_LABELS[name] ?? name);
  warning.hidden = labels.length === 0;
  warning.textContent = labels.length ? `Text sa nezmestí, skráťte ho: ${labels.join(", ")}` : "";
}

function clearOrder() {
  if (!window.confirm("Vymazať všetky vyplnené údaje?")) return;
  form.reset();
  loadSettings(form);
  applySettings(form);
  form.elements.issueDate.value = todayIso();
  update();
}

form.addEventListener("submit", (event) => event.preventDefault());

form.addEventListener("input", (event) => {
  if (event.target.matches("[data-setting]")) {
    applySettings(form);
    saveSettings(form);
  }
  update();
});

form.elements.birthNumber.addEventListener("change", ({ target }) => {
  target.value = formatBirthNumber(target.value);
});

document.getElementById("print-button").addEventListener("click", () => window.print());
document.getElementById("clear-button").addEventListener("click", clearOrder);

createCards();
loadSettings(form);
applySettings(form);
form.elements.issueDate.value ||= todayIso();
initPreview();
update();
