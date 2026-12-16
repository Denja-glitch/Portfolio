# Denja Amstutz – Portfolio (IM 5)

## Abgabe (09.01.2026, 23:59 Uhr)
- Vollständiges offenes GitHub-Repository (inkl. Code und Dokumentation)
- Funktionierendes Projekt online
- `README.md` mit Kurzbeschreibung, Learnings, Schwierigkeiten, Ressourcen

## Live
https://denjaamstutz.ch

Repository: https://github.com/Denja-glitch/Portfolio

---

## Kurzbeschreibung
Persönliches Portfolio für **Film** und **Fotografie**. Die Seite soll Arbeiten nicht nur auflisten, sondern wie eine visuelle Erzählung wirken: dunkler Hero mit Loop-Video, Statement beim Scrollen, Fokus-Karussell für ausgewählte Projekte und eine gefilterte Arbeiten-Übersicht mit Lightbox, Foto-Galerie und Reel-Feed.

Technisch ist das Projekt **statisch** (HTML, CSS, Vanilla JS), ohne Framework. Deploy über **Vercel**, Domain `denjaamstutz.ch`.

## Konzept / Ziele
- Portfolio als Markenauftritt, nicht als Dashboard
- Fokus auf Bild und Film; Typografie und Grün-Akzent (`#5c7650`) als Wiedererkennung
- Desktop: Hover-Previews, Custom-Cursor, Fokus-Karussell
- Mobile: klare Navigation, Touch-Galerien, ohne fragwürdige Hover-Zustände
- Siteweit **DE / EN**

## Features
| Bereich | Was |
| --- | --- |
| Startseite | Hero-Loop, Statement, Fokus-Karussell mit Viewfinder, Blende, Mausrad + Pfeile |
| Arbeiten | Filter (Alle / Film / Foto / Social), unterschiedliche Formate, Lightbox & Foto-Stage |
| Reels | Cloudinary-Feed (Embassy Kirchhofer Group) |
| Über mich | Portrait, Text DE/EN, animierte Denja-Signatur |
| Kontakt | Formular via Formspree, Danke-Popup mit Schreib-Animation |
| Global | Mobile-Menü, schwebende Nav (Desktop), Footer, Datenschutz, Impressum |

## Technik
- **HTML / CSS / Vanilla JS** (keine React-/Build-Pipeline nötig)
- **Google Fonts:** DM Sans + Space Grotesk
- **Vercel** (Hosting)
- **Formspree** (Kontaktformular)
- **Cloudinary** (Reels / einzelne Previews)
- **YouTube / Vimeo** (eingebettete Filme, oft erst beim Öffnen)
- Assets lokal als **WebP** und komprimierte **MP4**-Vorschauen

## Seitenstruktur
```
/
├── index.html              Startseite
├── arbeiten/               Projektübersicht + Lightbox / Galerie / Reels
├── ueber-mich/
├── kontakt/
├── impressum/
├── datenschutz/
├── 404.html
├── css/style.css
├── js/main.js
├── assets/                 Bilder, Videos, SVGs
├── docs/screenshots/       Dokumentations-Screenshots
├── STRUKTUR.md             detaillierte Ordner-/Code-Übersicht
└── README.md
```

Mehr Details zur Dateiorganisation: [`STRUKTUR.md`](./STRUKTUR.md)

## Lokal starten
```bash
# im Projektordner
python3 -m http.server 8770
# dann http://127.0.0.1:8770 öffnen
```
Oder einen anderen einfachen Static-Server nutzen. Kein `npm install` nötig.

## Deployment
Push auf `main` → Vercel baut/deployt die statischen Dateien. Live-Domain: **denjaamstutz.ch**.

---

## Learnings
- **Video-Previews:** `object-fit: cover` und gezieltes Cropping/Zoom verhindern Letterboxing; Startzeit (z. B. Sekunde 6) entscheidet über den ersten Eindruck.
- **SVG / Canvas:** Fill vs. Stroke und Even-Odd-Regeln beeinflussen, ob die Signatur «Denja» gefüllt oder nur als Strich erscheint.
- **Hover nur Desktop:** Custom-Cursor, Magnet-Links und Video-Hover nur mit `matchMedia('(hover: hover) and (pointer: fine) and (min-width: 701px)')`, sonst bleiben Touch-Geräte in Sticky-Hover-Zuständen hängen.
- **Karussell:** Scale, Scroll-Snap und Mausrad müssen entkoppelt werden (Snap erst nach Settle), sonst ruckelt die Blende.
- **i18n:** Eine zentrale Übersetzungstabelle + `localStorage` hält DE/EN über Seiten hinweg konsistent.
- **Git:** `.DS_Store` gehört in `.gitignore` und muss einmal aus dem Index entfernt werden, sonst bleibt es «offen» in GitHub Desktop.

## Schwierigkeiten
- Signatur-SVG war zeitweise nur Stroke und wirkte im Canvas falsch.
- Hover-Videos mussten zeitlich und visuell (Crop/Zoom/Farben, z. B. Berlin) nachgeschärft werden.
- Fokus-Karussell: Fokus-Skalierung und Snap kämpften mit Wheel-/Drag-Input.
- Mobile Galerie: Bounce und versehentliches Scrollen der Seite hinter der Stage.
- Footer-CTA mit Pfeil wirkte in EN («Contact») unruhig und doppelt zur Navigation.

## Ressourcen
- MDN: `object-fit`, `clip-path`, `matchMedia`, Scroll Snap, View Transitions
- FFmpeg (MP4-Vorschauen komprimieren / croppen)
- Cloudinary (Reel-Delivery)
- Formspree (Formular-Backend)
- Vercel (Hosting / Domain)
- Google Fonts (DM Sans, Space Grotesk)

## Screenshots
Unter `docs/screenshots/`:

| Datei | Inhalt |
| --- | --- |
| `01-startseite-hero.png` | Hero «Visual Storytelling.» |
| `02-startseite-arbeiten-schwebende-navigation.png` | Fokus-Karussell / schwebende Nav |
| `03-portfolio-uebersicht-filter.png` | Arbeiten mit Filter |
| `04-foto-lightbox.png` | Foto-Galerie |
| `05-kontakt-formular.png` | Kontaktseite |
| `06-danke-popup-unterschrift.png` | Danke-Popup mit Signatur |
| `07-ueber-mich.png` | Über-mich |
| `08-mobile-startseite.png` | Mobile Startseite |

## Änderungslog (Kurz)
### 2026-12-16
Karussell-Pfeile, ruhigeres Snap/Mausrad, Berlin abgedämpft, Footer-Nav mit Kontakt (ohne Pfeil), Mobile-Hover-Cleanup, Impressum ohne Platzhalter, Datenschutz an `localStorage`-Sprache, Screenshots aktualisiert, `.DS_Store` entfernt.

### 2026-12-07
DE/EN siteweit, Hero/Statement, Fokus-Karussell, Foto-Formate in «Alle», Über-mich-Signatur.

### 2026-11
Hover-Previews, Filter-Raster, Galerie-/Footer-Feinschliff.

---

## Impressum / Privatsphäre
Im Impressum stehen Name, E-Mail, Domain und Hosting – **ohne Privatadresse**, bewusst. Kontakt läuft über `hello@denjaamstutz.ch`.
