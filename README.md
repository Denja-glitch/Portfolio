# Denja Amstutz – Portfolio (IM 5 / HS26)

**Ateliersemester Interaktive Medien** · Einzelarbeit  
**Live:** https://denjaamstutz.ch  
**Repo:** https://github.com/Denja-glitch/Portfolio  
**Prozessdokumentation:** [`docs/PROZESSDOKUMENTATION.md`](./docs/PROZESSDOKUMENTATION.md)

---

## 1. Projektidee / Fragestellung
**Wie kann ein Multimediaproducer-Portfolio im Web so gestaltet werden, dass Film und Fotografie erlebbar werden – und Technik, Gestaltung und UX zusammenwirken?**

Statt einer klassischen Bildergalerie entsteht eine **interaktive Storytelling-Website**: dunkler Hero mit Loop, Statement beim Scrollen, Karussell für ausgewählte Arbeiten und eine gefilterte Projektübersicht mit Lightbox, Foto-Galerie und Reel-Feed. Markenzeichen sind die grüne Signatur («Denja.»), runde Satzpunkte in allen Titeln und eine klare DE/EN-Zweisprachigkeit.

**Erwartete Ergebnisse**
- Öffentlich erreichbares Portfolio unter eigener Domain
- Stabile Kernfunktionen (Navigation, Filter, Galerien, Kontakt, i18n)
- Dokumentierter Prozess (README, Prozessdokumentation, Screenshots, Struktur)

**Methoden / Technologien**
- Eigenes statisches Webprojekt (HTML / CSS / Vanilla JS)
- Interaktion & Motion (Karussell, Hover-Previews, Signatur-Animation)
- Externe Dienste nur dort, wo sinnvoll: Vercel, Formspree, Cloudinary, YouTube/Vimeo, Adobe Fonts

Bezug zu Interaktiven Medien: **Webprojekt** mit Fokus auf UX, Motion und medialer Präsentation (Film/Foto).

---

## 2. Kurzbeschreibung
Persönliches Portfolio für **Film** und **Fotografie**. Technisch bewusst ohne Framework – volle Kontrolle über Markup, Styles und Interaktionen. Deploy über **Vercel**.

## 3. Konzept & Ziele (IM5)
Laut Modulzielen: eigenes Projekt von der Idee bis zur Umsetzung; Technik, Gestaltung und UX verbinden; Prozess dokumentieren und reflektieren.

Umgesetzt als:
- **Gestaltung:** eine Komposition statt Dashboard; Brand/Signatur als wiederkehrendes Signal
- **Technik:** Vanilla-Stack, sinnvolle Architektur in `css/` + `js/main.js`, lokale Assets + gezielte APIs
- **UX:** klare Navigation, DE/EN, Desktop-Hover vs. Mobile-Touch getrennt, Feedback in Galerie/Formular

## 4. Features
| Bereich | Funktion |
| --- | --- |
| Startseite | Hero-Loop (eigene kleinere Version für Handys im Hochformat), Statement «Momente, die mir geblieben sind…» als Übergang, Karussell ab 701px linksbündig mit grösseren Bildern und sichtbaren Titeln, natives Einrasten, Mausrad schrittweise, Ziehen, Pfeile und Zähler |
| Arbeiten | Filter, unterschiedliche Formate, Hover-Previews, Lightbox, Foto-Stage, Reel-Feed (schwarz wie die Lightbox, 12 Reels, Marke und Thema unter der Kachel, Klick öffnet den Player) |
| Über mich | Portrait, Text, animierte Signatur |
| Kontakt | Formspree-Formular, Danke-Popup mit Schreib-Animation |
| 404 | Eigene Fehlerseite mit kleinem Bialetti-Herd-Spiel (Herd an/aus, Dampf & Kaffee) |
| Global | DE/EN, Mobile-Menü, Float-Nav (Desktop), Custom-Cursor, runde Satzpunkte, Footer mit Datenschutz und Impressum auch mobil |

## 5. Technik
- HTML / CSS / Vanilla JS (kein Build-Schritt nötig)
- Schriften: Neue Haas Grotesk Display (Adobe Fonts) + DM Sans (lokal eingebunden, ursprünglich Google Fonts)
- Vercel (Hosting), Formspree (Kontakt), Cloudinary (Reels), YouTube/Vimeo (Embeds)
- Lokale WebP-Bilder und komprimierte MP4-Previews; Hero-Videos auf 3–4 Mbit/s komprimiert, zweiter Hero-Clip lädt verzögert. Für Handys im Hochformat gibt es eine kleinere Fassung von `hero-2.mp4` (`hero-2-mobile.mp4`)
- Sicherheit & SEO: Security-Header inkl. Content-Security-Policy (`vercel.json`), Canonical, Open Graph mit eigenen JPG-Vorschaubildern, JSON-LD und `sitemap.xml`

## 6. Setup (lokal)
```bash
cd Portfolio
python3 -m http.server 8770
# Browser: http://127.0.0.1:8770
```
Kein `npm install`. Für Produktion: Push auf `main` → Vercel.

## 7. Projektstruktur
```
Portfolio/
├── index.html                 Startseite
├── arbeiten/                  Raster, Filter, Lightbox, Reels
├── ueber-mich/
├── kontakt/
├── impressum/ · datenschutz/
├── 404.html · vercel.json     404 + Bialetti-Spiel
├── css/style.css
├── js/main.js
├── assets/images|videos|fonts
├── docs/
│   ├── PROZESSDOKUMENTATION.md
│   └── screenshots/
├── STRUKTUR.md
└── README.md
```
Details: [`STRUKTUR.md`](./STRUKTUR.md)

## 8. Projektplan / Meilensteine (Kurz)
| Phase | Inhalt |
| --- | --- |
| Kick-off / Proposal | Idee Portfolio-Storytelling, Stack festlegen; Proposal via Moodle eingereicht (Kick-off 19.10.2026) |
| Aufbau | Seitenstruktur, Designsystem, Inhalte |
| Interaktion | Karussell, Lightbox, Filter, Hover-Previews, i18n |
| Feinschliff | Mobile, Performance (WebP/MP4, Video-Kompression, lokale Schrift), Legal-Seiten, Security-Header |
| Doku & Abgabe | README, Screenshots, public Repo, Live-Check |
| Nachzug 31.12.2026 | Fehler, englische Texte, SEO, Rechtliches und mobiler Feinschliff |

---

## 9. Learnings
- Video-Previews brauchen `object-fit: cover` und bewusstes Cropping/Startzeit – sonst Letterboxing oder «falscher» erster Frame.
- SVG-Fill vs. Stroke entscheidet, ob die Signatur im Canvas gefüllt oder nur als Strich wirkt.
- Hover/Custom-Cursor nur mit `matchMedia('(hover: hover) and (pointer: fine) and (min-width: 701px)')` – sonst Sticky-Hover auf Touch.
- Fokus-Karussell: Die Skalierung über die eigene CSS-Eigenschaft `scale` laufen lassen (nicht über `transform`, das die Einblend-Animation überschreibt) und direkt an die Scroll-Position koppeln. Das Einrasten macht der Browser per `scroll-snap`; JS-Einrasten zusätzlich führt zu Springen. Die aktuelle Version ab 701px ist linksbündig, zeigt die Titel und steuert mit Pfeilen und Zähler.
- Reel-Feed: Sichtbare Titel und ein eigener Player machen die Reels auch ohne Hover lesbar und abspielbar. Die aktuelle Fassung ist schwarz wie die Lightbox, auf zwölf Reels kuratiert, und trennt Marke und Thema.
- Mausrad und Trackpad: Pro Geste genau einen Schritt auslösen und das Nachschwingen abwarten, sonst überspringt man Arbeiten.
- Eckige Satzpunkte einer Schrift lassen sich durch runde CSS-Punkte ersetzen; beim Sprachwechsel müssen sie erhalten bleiben.
- i18n zentral + `localStorage` hält Sprache seitenübergreifend stabil.
- `.DS_Store` muss aus dem Git-Index entfernt werden; `.gitignore` allein reicht nicht, wenn Dateien schon getrackt sind.
- Performance hängt bei einem Film-Portfolio fast nur an den Videos: Bitrate gezielt im Standbild-Vergleich wählen, statt pauschal die Auflösung zu senken.
- Eine strenge Content-Security-Policy verbietet Inline-JavaScript; deshalb liegt jede Logik in `main.js`.
- Beim Aufräumen von CSS schützt ein Vorher-nachher-Vergleich der berechneten Styles davor, unbemerkt etwas zu verändern.
- Auf dem iPhone zoomt Safari in Formularfelder, wenn die Schrift kleiner als 16px ist. Deshalb stehen Eingaben mobil auf 16px.
- Was mobil ausgeblendet wird, muss trotzdem erreichbar bleiben. Impressum und Datenschutz gehören deshalb auch auf schmalen Screens in den Footer.

## 10. Schwierigkeiten
- Signatur-SVG zeitweise nur Stroke → falsche Darstellung.
- Hover-Videos (Zeit, Crop, Farbe – z. B. Berlin grell) nacharbeiten.
- Karussell: Fokus-Skalierung vs. Snap/Wheel – mehrere Anläufe, bis Übergänge, Einrasten und Mausrad nicht mehr gegeneinander arbeiteten. Danach neue Version: linksbündig, grössere Bilder, Titel sichtbar, Pfeile und Zähler statt Nummern-Skala (Details in der Prozessdokumentation).
- Mobile Galerie: Bounce / Scroll hinter der Stage.
- Footer-CTA mit Pfeil wirkte in EN unruhig → Kontakt in die Navigation, Pfeil entfernt.
- Seitengewicht 8.8 MB durch Hero-Videos → neu komprimiert und zweiten Clip verzögert geladen.
- Mobil waren Impressum und Datenschutz im Footer ausgeblendet, die 404-Seite konnte bei wenig Höhe nicht scrollen, und Reel-Titel wurden nach wenigen Zeichen abgeschnitten.

## 11. Ressourcen
- MDN: `object-fit`, `clip-path`, `matchMedia`, Scroll Snap, View Transitions
- FFmpeg (Preview-Videos), Apple AVFoundation (Hero-Video-Kompression)
- Witzelfitz Site Spark (Browser-Erweiterung für Performance-, SEO- und Sicherheits-Check)
- Cloudinary, Formspree, Vercel, Adobe Fonts, DM Sans (Google Fonts, selbst gehostet)
- MDN: `scroll-snap-stop`, `scrollend`, CSS `scale`-Eigenschaft
- Semesterunterlagen IM5 HS26 (Ateliersemester Interaktive Medien)

## 12. Screenshots
`docs/screenshots/`

| Datei | Inhalt |
| --- | --- |
| `01-startseite-hero.png` | Hero |
| `02-startseite-arbeiten-schwebende-navigation.png` | Karussell / Float-Nav (ältere Fokus-Version) |
| `03-portfolio-uebersicht-filter.png` | Arbeiten + Filter |
| `04-foto-lightbox.png` | Foto-Galerie |
| `05-kontakt-formular.png` | Kontakt |
| `06-danke-popup-unterschrift.png` | Danke-Popup |
| `07-ueber-mich.png` | Über mich |
| `08-mobile-startseite.png` | Mobile |

## 13. Reflexion (kurz)
Das Projekt verbindet gestalterischen Anspruch (Portfolio als Erlebnis) mit handfester Web-Technik. Die grösste Herausforderung war nicht «eine Seite bauen», sondern Interaktionen so zu bauen, dass Desktop-Motion und Mobile-Usability nicht gegeneinander arbeiten. Die Dokumentation (README, Prozessdokumentation, Screenshots, sauberes Repo) gehört bewusst zur Abgabe – nicht als Nachtrag. Ausführlich: [`docs/PROZESSDOKUMENTATION.md`](./docs/PROZESSDOKUMENTATION.md).

Die Abgabeversion ist ein Zwischenstand: Das Portfolio wird laufend leicht angepasst – durch neue Arbeiten, veränderte eigene Ansprüche oder Wünsche von Kundinnen und Kunden. Alle Änderungen sind über die Git-Historie nachvollziehbar.

## 14. Impressum / Datenschutz
Impressum mit Name, E-Mail, Domain und Hosting. Datenschutz beschreibt Hosting, Fonts, Embeds, Cloudinary, Formspree und die lokale Sprachwahl (`localStorage`).

## 15. Änderungslog (Kurz)
**2026-12-31** Reel-Feed schwarz wie die Lightbox, auf zwölf Reels kuratiert, Titel in Marke und Thema getrennt.  
**2026-12-31** Karussell ab 701px neu: linksbündig, grössere Bilder, Titel sichtbar, Pfeile und Zähler statt Nummern-Skala. Reel-Feed mit sichtbaren Titeln, Klick öffnet den Player. Hero und Kontakt laden auf Handys im Hochformat eine kleinere Videofassung.  
**2026-12-31** Nach der Abgabe: Fehler, englische Texte, SEO (Sitemap, eigene OG-Bilder) und rechtliche Angaben nachgezogen. Mobil sind Impressum und Datenschutz wieder im Footer, Formularfelder stehen auf 16px, die 404-Seite scrollt bei wenig Höhe, Lightbox-Filme nutzen 16:9, Reel-Titel brechen um. Geprüft bei 320, 390 und 430px. `robots.txt` wieder entfernt, weil die Datei nichts eingeschränkt hat.  
**2026-12-24** Performance (Hero-Videos komprimiert, verzögertes Laden, DM Sans lokal), Simons-Kaffee-Galerie auf sechs Stills reduziert, doppelte CSS-Regeln zusammengeführt, ungenutzte Dateien entfernt, Prozessdokumentation finalisiert.  
**2026-12-23** Security-Header (CSP), Canonical, Open Graph, Bildabmessungen.  
**2026-12-23** Karussell mit nativem Einrasten und schrittweisem Mausrad, feinere Ellipse im Statement, runde Punkte in der Nummern-Skala, grösserer Reel-Feed mit mehr Weissraum, Gesamtcheck, Prozessdokumentation.  
**2026-12-16** Runde Satzpunkte in allen Titeln, Statement «Momente, die mir geblieben sind…», Neue Haas Grotesk + DM Sans, Signatur/Über-mich stabil, Kontakt-Schreibanimation, Berlin farbiger, 404-Spiel in README, Code-Cleanup; zuvor Karussell-Pfeile, Footer-Nav, Impressum/Datenschutz, Screenshots, IM5-README.  
**2026-12-07** DE/EN, Hero/Statement, Fokus-Karussell, Foto-Formate, Signatur.  
**2026-11** Hover-Previews, Filter, Galerie/Footer.
