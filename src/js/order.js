import { formatBirthNumber, formatDate, joinFilled } from "./format.js";

const TEXT_FIELDS = [
  "patientName",
  "insurerCode",
  "address",
  "diagnosisCode",
  "escortName",
  "escortReason",
  "transportFrom",
  "transportTo",
  "transportReason",
  "doctorCode",
  "organization",
  "crew",
  "vehicleCode",
  "licensePlate",
];

const OPTION_GROUPS = ["personState", "vehicleType"];

// Converts form data to the values printed on a card.
export function readOrder(form) {
  const data = new FormData(form);
  const fields = Object.fromEntries(
    TEXT_FIELDS.map((name) => [name, data.get(name).trim()]),
  );

  fields.birthNumber = formatBirthNumber(data.get("birthNumber"));
  fields.issueDate = formatDate(data.get("issueDate"));
  fields.pickup = joinFilled([
    formatDate(data.get("pickupDate")),
    data.get("pickupTime"),
    data.get("pickupPlace"),
  ]);

  const options = Object.fromEntries(
    OPTION_GROUPS.map((name) => [name, data.getAll(name)]),
  );

  return { fields, options };
}
