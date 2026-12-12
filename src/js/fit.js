const MAX_SIZE_PT = 9.5;
const MIN_SIZE_PT = 6;
const STEP_PT = 0.5;

function overflows(container) {
  return container.scrollWidth > container.clientWidth
    || container.scrollHeight > container.clientHeight + 1;
}

// Shrinks text until it fits; returns false if it is still too long.
export function fitText(element, container) {
  for (let size = MAX_SIZE_PT; size >= MIN_SIZE_PT; size -= STEP_PT) {
    element.style.fontSize = `${size}pt`;
    if (!overflows(container)) return true;
  }
  return false;
}
