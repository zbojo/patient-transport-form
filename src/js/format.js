export function formatDate(isoDate) {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-").map(Number);
  return `${day}. ${month}. ${year}`;
}

export function todayIso() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// Adds the slash to a plain 9 or 10 digit birth number.
export function formatBirthNumber(value) {
  const trimmed = value.trim();
  return /^\d{9,10}$/.test(trimmed)
    ? `${trimmed.slice(0, 6)}/${trimmed.slice(6)}`
    : trimmed;
}

export function joinFilled(parts) {
  return parts.map((part) => part.trim()).filter(Boolean).join(", ");
}
