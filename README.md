# Denja Amstutz – Portfolio (IM 5)

## Abgabe (09.01.2026, 23:59 Uhr)
- Vollständiges offenes GitHub-Repository (inkl. Code und Dokumentation).
- Funktionierendes Projekt online (Server/Subdomain oder Prototyp).
- `README.md` mit Kurzbeschreibung, Learnings, Schwierigkeiten, Ressourcen.

## Projekt-URL (Live)
https://denjaamstutz.ch

## Kurzbeschreibung
Dieses Portfolio zeigt ausgewählte Arbeiten aus **Film** und **Fotografie**. Die Website ist statisch aufgebaut (HTML/CSS/Vanilla JS) und nutzt u. a.:
- Lightbox (Foto- und Video-/Embed-Ansicht)
- Hover-Videovorschauen (z. B. bei Projekten)
- Animierte Signatur-/Canvas-Visuals (z. B. für „Danke“-Popup und „Über mich“)
- Reels-Feed (Cloudinary) und Filter-Raster auf der „Arbeiten“-Seite

## Abgabe-Log (laufend ergänzt)
### 2026-12-07
- „Über mich“: Unterschrift-SVG wieder **gefüllt** dargestellt (statt Strich), damit „Denja.“ korrekt in Grün erscheint.

### 2026-11-17
- Simon-Kaffee Hover-Vorschau: Desktop-Aufnahme als Vorschau eingebunden und komprimiert.
- Arbeiten-Seite: Hover-Videos für mehrere Projekte ergänzt bzw. vereinheitlicht.
- Raster unter „Alle“: gleiche Höhe/Abstände (ohne Versatz).
- Berlin-Hover: Rand/Letterboxing durch stärkeres Cropping/Zoom korrigiert.
- Eishockey-Hover: Start ab **Sekunde 6** (statt komischer Zuschnitt).

### 2026-12-07 (aktuell)
- Startseite (Hero): nur noch „**Visual Storytelling.**“ unten rechts.
- Statement beim Scrollen: „**Momente die bleiben.**“ / EN „Moments that stay.“
- Ausgewählte Arbeiten: Fokus-Karussell mit Scale-on-Approach, zentriertem Viewfinder-Rahmen und Snap.
- „Let's Talk“: keine Handschrift mehr, Hover wird grün.
- Siteweit DE/EN (Header-/Mobile-Umschalter, localStorage).

> Hinweis Screenshots: Die bereits vorhandenen Screenshots in `docs/screenshots/` decken Layout/Features ab, aber nach Text-Änderungen im Hero ist es sinnvoll, mindestens `01-startseite-hero.png` neu aufzunehmen.

## Learnings
- CSS `object-fit: cover` + gezieltes Cropping/Zoom sind entscheidend, um Video-„Ränder“ (Letterboxing) zu vermeiden.
- SVGs wirken je nach Export (Fill vs. Stroke) unterschiedlich in Canvas-Rasterisierung; daher sind SVG-Fill/Even-Odd-Regeln wichtig.
- Interaktionen wie Hover-Previews sollten nur auf Geräten mit `matchMedia('(hover: hover) and (pointer: fine)')` laufen.

## Schwierigkeiten
- SVG-Signatur war zwischenzeitlich nur als Stroke exportiert und wurde dadurch im Canvas-Raster anders dargestellt.
- Video-Hover-Vorschauen mussten zeitlich (z. B. Sekunde 6) und visuell (Cropping/Zoom) passend zugeschnitten werden.
- Unterschiedliches Verhalten zwischen Desktop und Mobile (Hover nur Desktop).

## Ressourcen
- MDN: CSS `object-fit`, `clip-path`, `matchMedia`
- FFmpeg (für MP4-Vorschauen): Cropping/Skalierung/Kompression
- Cloudinary (Reels-Feed)
- Vanilla JS (Lightbox, Filter, Interaktionen)

## Screenshots (Dokumentation)
Diese Screenshots liegen im Repo unter `docs/screenshots/`:
- `01-startseite-hero.png`
- `02-startseite-arbeiten-schwebende-navigation.png`
- `03-portfolio-uebersicht-filter.png`
- `04-foto-lightbox.png`
- `05-kontakt-formular.png`
- `06-danke-popup-unterschrift.png`
- `07-ueber-mich.png`
- `08-mobile-startseite.png`

