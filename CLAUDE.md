# patient-transport-form

Static web app that fills in the Slovak "Príkaz na dopravu zo zdravotných dôvodov" form once and prints four identical cards (2x2) on A4 landscape, with "Dopravu vykonal" on the reverse side.

## Commands

- Run locally: `python3 -m http.server 8000 -d src`, then open http://localhost:8000 (ES modules do not load from `file://`)
- Deploy: push to `main`; `.github/workflows/deploy.yml` publishes `src/` to GitHub Pages

## Structure

- `src/index.html` – input form and the `front-card` / `back-card` templates
- `src/css/app.css` – form panel and preview
- `src/css/card.css` – printed card, physical dimensions in mm
- `src/css/print.css` – print rules
- `src/js/main.js` – entry point and event wiring
- `src/js/order.js` – form data to printed values
- `src/js/cards.js` – card creation and rendering
- `src/js/fit.js` – shrinks text that does not fit
- `src/js/settings.js` – print settings, stored in localStorage
- `src/js/preview.js` – preview scaling
- `src/js/format.js` – formatting helpers

To add a printed field: add the form input, a `data-field` element in the template, the name in `order.js`, and its label in `main.js`.

## Rules

- Plain HTML, CSS and JavaScript only. No frameworks, dependencies or build step.
- Patient data must never be stored, logged or sent anywhere. Only print settings may be persisted.
- Keep the Content-Security-Policy strict: no inline scripts or styles, no external resources.
- Front and back frames must align: keep card size and frame insets identical and symmetric on both sides.
- After changing layout, check the print output: exactly 2 pages, A4 landscape, 100% scale.
- UI text is in Slovak; code, comments, docs and commit messages are in English.
- Keep comments brief, and only where the code is not self-explanatory.

## Git

- Never add `Co-Authored-By` or any other AI attribution to commits or pull requests.
- Write short commit messages in the imperative mood.
