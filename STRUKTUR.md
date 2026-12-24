# Projektstruktur

```
Portfolio/
├── index.html          Startseite
├── 404.html            Fehlerseite
├── vercel.json         Redirects + Security-Header (CSP)
├── arbeiten/           Projektraster, Filter, Lightbox, Reel-Feed
├── ueber-mich/         Über mich
├── kontakt/            Formular (Formspree) + Danke-Popup
├── datenschutz/        Datenschutzerklärung
├── impressum/          Impressum
├── css/style.css
├── js/main.js
├── assets/
│   ├── fonts/          DM Sans (selbst gehostet, WOFF2)
│   ├── images/         WebP-Fotos, Favicon, Unterschrift-SVGs
│   └── videos/         Hero- und Hover-Previews (lokal)
└── docs/
    ├── PROZESSDOKUMENTATION.md   Prozess, Entscheidungen, Reflexion
    └── screenshots/              Doku-Screenshots
```

Seiten liegen jeweils als `index.html` im Ordner (`/kontakt/`).

**Lokal im Repo:** Fotos (`assets/images/`), Preview-/Hero-Videos (`assets/videos/`), Schrift DM Sans (`assets/fonts/`), Unterschriften-SVGs.
**Extern:** Adobe Fonts, YouTube/Vimeo-Embeds in der Lightbox, Formspree fürs Kontaktformular, Cloudinary für den Reel-Feed.
