// Scales the A4 sheets to the available preview width.
export function initPreview() {
  const observer = new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries) {
      const sheet = target.firstElementChild;
      if (!contentRect.width) continue;
      target.style.setProperty("--preview-scale", contentRect.width / sheet.offsetWidth);
    }
  });
  document.querySelectorAll(".sheet-frame").forEach((frame) => observer.observe(frame));
}
