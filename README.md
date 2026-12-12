# patient-transport-form

Fill in once, print four: Slovak medical transport order cards (*Príkaz na dopravu zo zdravotných dôvodov*), 2x2 on A4, with *Dopravu vykonal* aligned on the reverse side.

**App:** https://zbojo.github.io/patient-transport-form/

## Printing

Use A4 landscape, 100% scale, no headers or footers, double-sided, **flip on short edge**. If the printer shifts the reverse side, correct it under *Nastavenie tlače*.

## Privacy

Everything runs in the browser. Patient data is neither stored nor sent; only print settings are remembered.

## Development

```sh
python3 -m http.server 8000 -d src
```

Every push to `main` deploys `src/` to GitHub Pages.
