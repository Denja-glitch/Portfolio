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
### 2026-12-16 (aktuell)
- Home-Karussell: ruhigeres Scale/Snap, Mausrad scrollt horizontal, erstes Projekt zentriert; Pfeile links/rechts der Blende.
- Berlin-Vorschau: Standbild und Hover-Video farblich abgedämpft (weniger grell).
- Footer: Contact-Pfeil entfernt, Kontakt in der Footer-Navigation; Magnet-Hover weg.
- Custom-Cursor bleibt der weisse Kreis (mit Projekttitel auf Hover).
- Mobile: Hover-Effekte nur Desktop; Menü/DE–EN zuverlässiger; Foto-Galerie `fixed`/sticky.
- Impressum ohne Platzhalter (Verantwortlich, Hosting, Haftung, Urheberrecht); Datenschutz an `localStorage`-Sprache angepasst.
- `.DS_Store` aus dem Repo entfernt und per `.gitignore` ausgeschlossen.

### 2026-12-07
- Startseite (Hero): nur noch „**Visual Storytelling.**“ unten rechts.
- Statement: „**Momente die bleiben.**“ / EN „Moments that stay.“ (Umbruch + Kursiv).
- Ausgewählte Arbeiten: Fokus-Karussell mit Scale-on-Approach, Viewfinder und Snap.
- Siteweit DE/EN (Header-/Mobile-Umschalter, localStorage).
- Arbeiten «Alle»: Foto-/Reel-Formate wie unter den Filtern (nicht mehr alles 16:9).
- „Über mich“: Unterschrift-SVG wieder **gefüllt** und in Grün.

### 2026-11-17
- Simon-Kaffee Hover-Vorschau: Desktop-Aufnahme als Vorschau eingebunden und komprimiert.
- Arbeiten-Seite: Hover-Videos für mehrere Projekte ergänzt bzw. vereinheitlicht.
- Berlin-Hover: Rand/Letterboxing durch stärkeres Cropping/Zoom korrigiert.
- Eishockey-Hover: Start ab **Sekunde 6**.

> Hinweis Screenshots: Die bereits vorhandenen Screenshots in `docs/screenshots/` decken Layout/Features ab; nach Hero-/Karussell-Änderungen ggf. `01-startseite-hero.png` und `02-…` neu aufnehmen.

## Learnings
- CSS `object-fit: cover` + gezieltes Cropping/Zoom sind entscheidend, um Video-„Ränder“ (Letterboxing) zu vermeiden.
- SVGs wirken je nach Export (Fill vs. Stroke) unterschiedlich in Canvas-Rasterisierung; daher sind SVG-Fill/Even-Odd-Regeln wichtig.
- Interaktionen wie Hover-Previews und Custom-Cursor nur mit `matchMedia('(hover: hover) and (pointer: fine) and (min-width: 701px)')` — sonst sticky Touch-Zustände auf dem Handy.
- macOS-`.DS_Store` gehört nicht ins Repo; einmal getrackt, reicht `.gitignore` allein nicht — Dateien müssen aus dem Index entfernt werden.

## Schwierigkeiten
- SVG-Signatur war zwischenzeitlich nur als Stroke exportiert und wurde dadurch im Canvas-Raster anders dargestellt.
- Video-Hover-Vorschauen mussten zeitlich (z. B. Sekunde 6) und visuell (Cropping/Zoom) passend zugeschnitten werden.
- Fokus-Karussell: Scale + Scroll-Snap + Mausrad können sich gegenseitig stören; Snap erst nach kurzem Settle.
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

