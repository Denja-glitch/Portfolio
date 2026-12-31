# Prozessdokumentation – Portfolio Denja Amstutz

**Modul:** Interaktive Medien 5 (Ateliersemester HS26) · Einzelarbeit  
**Live:** https://denjaamstutz.ch · **Repo:** https://github.com/Denja-glitch/Portfolio  
**Zeitraum:** 17.09.2026 – 31.12.2026 (nachvollziehbar über die Git-Historie)  
**Stand:** Abgabeversion mit Nachzug vom 31.12.2026 und späteren Anpassungen an Karussell, Reel-Feed (schwarz, zwölf Reels, Marke und Thema) und Hero-Video – die Seite wird laufend weiterentwickelt (siehe Abschnitt 8)

Diese Dokumentation zeichnet nach, wie das Portfolio entstanden ist: welche Entscheidungen ich getroffen habe, was ich wieder verworfen habe und warum. Die Kurzfassung (Idee, Setup, Features) steht im [`README.md`](../README.md).

---

## 1. Ausgangslage und Ziel

Als Multimediaproducerin arbeite ich mit Film, Fotografie und Social-Media-Content. Ein klassisches Raster mit Thumbnails zeigt diese Arbeiten zwar, lässt sie aber nicht *wirken*. Die Leitfrage war deshalb:

> Wie kann ein Portfolio im Web so gestaltet werden, dass Film und Fotografie erlebbar werden – und Technik, Gestaltung und UX zusammenwirken?

Daraus habe ich drei Ziele abgeleitet:

1. **Storytelling statt Galerie:** Die Startseite führt wie ein Film durch Hero, Statement und ausgewählte Arbeiten.
2. **Jedes Format bekommt seine Bühne:** Filme in der Lightbox, Fotoserien in einer eigenen Foto-Stage, Reels in einem 9:16-Feed.
3. **Volle Kontrolle über Motion:** Kein Framework, sondern HTML, CSS und Vanilla JS, damit jede Animation bewusst gesetzt ist.

---

## 2. Phasen

### Phase 1 – Grobaufbau (17.–23.09.2026)
- Erste Version mit allen Seiten: Startseite, Portfolio, Über mich, Kontakt, 404.
- Viele kleine Iterationen an Abständen, Navigation, Footer und Mobile-Ansicht (über 40 Commits in einer Woche).
- Inhalte eingepflegt: Stills, Projektbeschreibungen, Zitate.
- Social-Media-Integration: eigener Reel-Feed für Embassy Kirchhofer Group (Videos über Cloudinary).
- Handschrift als gestalterisches Element eingeführt.

**Erkenntnis:** Der schnelle Aufbau war gut, um die Struktur zu prüfen. Er hat aber viel Code hinterlassen, der später wieder aufgeräumt werden musste.

### Phase 2 – Überarbeitung und System (07.–10.11.2026)
- Startseite, Über mich und Footer grundlegend überarbeitet.
- Datenschutzerklärung, Favicon und YouTube im `nocookie`-Modus ergänzt.
- Foto-Lightbox mit Animation, eigener Cursor, Kanzlei-Projekt.
- Mobile: Burger-Menü, Scroll-Lock, Touch-Targets.
- Kontaktformular über Formspree, Danke-Popup mit Unterschrift.
- Reel-Feed in mehreren Runden: dunkel → hell und abgerundet → schmaler, eckig, 9:16, Text nur bei Hover.
- Performance: Bilder als WebP, Aufräumen der Ordnerstruktur, `vercel.json`, `STRUKTUR.md`.
- Startseite neu gedacht: dunkle Arbeiten-Sektion und erstes horizontales Karussell.

### Phase 3 – Identität und Bewegung (16.–17.11.2026)
- Hero-Loop (Golf-Aufnahme vorwärts/rückwärts), Yeli-Projekt.
- Neues Logo und Handschrift in Header, Favicon und Hover.
- Hover-Previews: Filmprojekte spielen beim Überfahren einen kurzen Ausschnitt.
- Projekt-Deep-Links, damit Arbeiten direkt verlinkt werden können.

### Phase 4 – Fokus-Karussell und Zweisprachigkeit (07.–12.12.2026)
- Hero auf «Visual Storytelling» reduziert, Statement darunter.
- **Fokus-Karussell** für ausgewählte Arbeiten (siehe Abschnitt 3).
- DE/EN für alle Seiten, gespeichert in `localStorage`.
- Mobile Galerie: Bounce gedämpft, vertikales Wischen für Folien.
- Mausrad-Steuerung fürs Karussell.

### Phase 5 – Abgabe-Feinschliff (16.–24.12.2026)
- Typografie: Neue Haas Grotesk Display (Adobe Fonts) für Titel, DM Sans für Fliesstext, Laufweite neu abgestimmt.
- Signatur auf «Über mich» als Inline-SVG, damit sie stabil erscheint.
- Satzpunkte in grossen Titeln als runde Punkte statt eckiger Schriftpunkte.
- Statement neu formuliert: «Momente, die mir geblieben sind…» als Übergang zu den Arbeiten.
- Karussell technisch neu aufgebaut, damit es nicht mehr springt.
- Reel-Feed grösser mit mehr Weissraum, Videos in unveränderter Grösse.
- Impressum, Footer-Navigation, ungenutzter Code und verwaiste Assets entfernt.
- Technischer Check mit der Browser-Erweiterung «Site Spark»: Security-Header (CSP), Canonical-Links, Open Graph, Bildabmessungen, strukturierte Daten (JSON-LD).
- Performance: Hero-Videos neu komprimiert (zusammen von 9.2 MB auf 4.3 MB), zweiter Hero-Clip lädt erst verzögert, DM Sans lokal statt über Google Fonts.
- Kuratierung: Galerie von «Simons Kaffee Rösterei» auf sechs Stills reduziert, Doppelungen entfernt.
- Code-Aufräumen: doppelte CSS-Regeln zusammengeführt, überschriebene Werte entfernt, ungenutzte Dateien gelöscht.
- README, Screenshots und diese Prozessdokumentation.

### Phase 6 – Nachzug nach der Abgabe (31.12.2026)
- Offene Fehler behoben, englische Texte und rechtliche Angaben nachgezogen.
- SEO ergänzt: `sitemap.xml` und eigene Open-Graph-Bilder als JPG. `robots.txt` danach wieder entfernt, weil sie für diese öffentliche Seite nichts eingeschränkt hat.
- Mobiler Feinschliff unter 700px (siehe Abschnitt 3) und Kontrolle aller Seiten bei 320, 390 und 430px.
- Danach weiter angepasst: Karussell ab 701px, Reel-Feed und Hero-Video für Handys (siehe Abschnitt 3). Die früheren Versionen bleiben unten dokumentiert.
- Danach nochmals angepasst: Der Reel-Feed ist schwarz wie die Lightbox, auf zwölf Reels kuratiert, und die Titel sind in Marke und Thema getrennt. Die früheren Fassungen bleiben unten dokumentiert.

---

## 3. Schlüsselentscheidungen und Iterationen

### Fokus-Karussell auf der Startseite
Das Karussell war das aufwändigste Element und hat sich am stärksten verändert:

| Version | Idee | Warum verworfen / angepasst |
| --- | --- | --- |
| 1 | Horizontale Reihe mit Titeln unter dem Bild | Wirkte wie eine normale Galerie |
| 2 | Kamera-Sucher (Viewfinder) mit Fokuspunkt und Blenden-Skala | Starke Idee, aber zu verspielt; lenkte von den Bildern ab |
| 3 | Ohne Sucher: Mitte grösser, Seiten abgedunkelt | Gestalterisch richtig, technisch ruckelig |
| 4 | Skalierung direkt an die Scroll-Position gekoppelt, natives Scroll-Snap, Mausrad springt eine Arbeit pro Geste | Zur Abgabe die stabile Version |
| 5 | Linksbündig, grössere Bilder, Titel sichtbar, Pfeile und Zähler statt Nummern-Skala | Aktuelle Version ab 701px |

**Technisches Problem:** In Version 3 haben drei Mechanismen gegeneinander gearbeitet: CSS-Übergänge auf der Skalierung, das native Einrasten (Scroll-Snap) und ein eigenes JavaScript-Einrasten. Dazu hat die Einblend-Animation (`.reveal`) die `transform`-Eigenschaft überschrieben, sodass die Skalierung gar nicht griff.

**Lösung:** Die Skalierung läuft über die eigene CSS-Eigenschaft `scale` (unabhängig von `transform`) und folgt ohne Verzögerung der Scroll-Position. Das Einrasten übernimmt der Browser (`scroll-snap-type: x mandatory`). Das Mausrad löst pro Geste genau einen Schritt aus, auch wenn das Trackpad noch nachschwingt. Am Ende der Reihe scrollt die Seite normal weiter.

**Version 5:** Ab 701px steht die aktuelle Arbeit linksbündig. Die Bilder sind grösser, der Titel bleibt sichtbar, und statt der Nummern-Skala zeigen Pfeile und ein Zähler die Position. Mausrad, Ziehen und natives Einrasten bleiben. Unter 701px bleibt das Karussell die bisherige Wischreihe.

### Typografie
- Getestet wurden mehrere Kombinationen in einer Vorschau-Seite; entschieden habe ich mich für ein Hybrid: **Neue Haas Grotesk Display** für Titel (zeitlos, edel) und **DM Sans** für Fliesstext (gut lesbar).
- Die Laufweite war zuerst zu eng («klebt»), danach auf ca. `-0.02em` gelockert.
- Die Satzpunkte der Neue Haas Grotesk sind eckig, das Logo und der Footer-Punkt aber rund. Deshalb ersetzen runde CSS-Punkte (`.text-dot`) die Schriftpunkte in allen Titeln, auch beim Sprachwechsel.

### Signatur und Handschrift
- Die Unterschrift war als SVG zeitweise nur als Kontur sichtbar (Stroke statt Fill) oder verschwand ganz (CSS-Maske, Canvas).
- Endlösung: Inline-SVG mit `currentColor` auf «Über mich», Strich-Animation (`stroke-dasharray`) im Danke-Popup.

### Reel-Feed
- Erst dunkel, dann hell und abgerundet, dann schmal mit 9:16-Kacheln.
- Danach: Das Panel ist breiter, die Videos bleiben exakt gleich gross, der zusätzliche Raum wird zu Weissraum. So wirkt der Feed ruhiger und hochwertiger.
- Danach: Die Titel stehen unter den Kacheln und bleiben sichtbar. Ein Klick öffnet den Player; dort laufen Abspielen, Ton, vor und zurück, Schliessen und Escape.
- Aktuell: Der Feed ist schwarz wie die Lightbox. Er zeigt zwölf kuratierte Reels. Unter jeder Kachel stehen Marke und Thema getrennt.

### Performance
- Der Site-Spark-Check zeigte gute Ladezeiten (erster sichtbarer Inhalt nach rund 0.14 s), aber ein schweres Seitenpaket von 8.8 MB – fast ausschliesslich die beiden Hero-Videos in 1080p mit 7–9 Mbit/s.
- Ich habe mehrere Bitraten im Standbild-Vergleich getestet: Bei 2 Mbit/s wurden die drehenden Kaffeebohnen blockig, bei 4 Mbit/s ist kein Unterschied zum Original sichtbar. Der ruhigere Golf-Clip funktioniert schon mit 3 Mbit/s.
- Der zweite Clip lädt erst, wenn der erste läuft. Ist er beim Wechsel noch nicht bereit, wiederholt sich der erste Clip – ohne schwarzes Bild.
- Bewusst stehen gelassen: Für ein Film-Portfolio bleibt ein Hero-Video grösser als 500 KB, und das Stylesheet von Adobe Fonts muss vor dem Rendern laden. Hier habe ich Bildqualität und ruhigen Seitenaufbau über den Punktwert gestellt.
- Später ergänzt: Auf Handys im Hochformat (bis 700px) laden Startseite und Kontakt `hero-2-mobile.mp4` statt der Desktop-Fassung `hero-2.mp4`. Das Poster `hero-poster.webp` bleibt für den ersten Frame.

### Mobile Ansicht
Unter 700px war der Footer auf Kontakt und den grossen Namenszug reduziert. Die Navigationsspalte darf dort fehlen, weil das Menü dieselben Seiten zeigt. Impressum und Datenschutz waren dadurch aber nicht mehr erreichbar. Diese Spalte bleibt mobil sichtbar.

Im Kontaktformular erbten die Felder die Fliesstextgrösse von 15px. Safari auf dem iPhone zoomt dann beim Antippen. Eingaben, Textfeld und der Auswahlknopf stehen mobil deshalb auf 16px.

Die 404-Seite war auf die Bildschirmhöhe festgelegt, das Bialetti-Spiel lag absolut in der Mitte. Auf einem kurzen Display überlagerten sich Titel, Spiel und Zurück-Link. Mobil steht das Spiel jetzt im normalen Seitenfluss unter dem Titel. Reicht die Höhe nicht, scrollt die Seite. Im Querformat werden Titel und Spiel etwas kleiner, ohne dass sich etwas überdeckt.

Die eingebetteten Filme sind alle im Querformat. In der mobilen Lightbox bekommen sie deshalb `height: auto` und das Seitenverhältnis 16:9, statt einer festen Höhe von 55vh. Ein Hochformat-Film kommt in der Lightbox nicht vor; die Reels laufen weiter im eigenen 9:16-Feed.

Reel-Titel wurden mobil nach wenigen Zeichen abgeschnitten. Sie dürfen jetzt auf zwei Zeilen umbrechen. Bei 320px reicht das dreispaltige Raster dafür nicht, deshalb stehen die Kacheln dort und auf den übrigen Handybreiten in zwei Spalten. Die Titel bleiben sichtbar; ein Tippen öffnet den Player. In der aktuellen Fassung stehen Marke und Thema untereinander.

Die Titel «Datenschutz-», «Gemeinsam» und «Ausgewählte Arbeiten» habe ich bei 320px und 390px gemessen, jeweils mit dem Schlusspunkt. Sie passen in die Zeile, die Schrift musste ich nicht verkleinern.

### Hover-Previews
- Videos brauchen `object-fit: cover`, einen bewusst gewählten Startzeitpunkt und teilweise eine Farbkorrektur (Berlin war zuerst zu grell, danach wieder lebendiger).
- Hover-Effekte nur auf Geräten mit Maus (`matchMedia('(hover: hover) and (pointer: fine)')`), sonst bleiben sie auf Touch-Geräten «kleben».

---

## 4. Testen

- **Browser:** Chrome und Safari (Desktop), Smartphone für Touch-Gesten.
- **Viewports:** Mobile (< 700 px), Laptop, grosser Bildschirm. Nach dem mobilen Feinschliff zusätzlich alle Seiten bei 320, 390 und 430px, die 404-Seite auch bei 320 × 568 und im Querformat.
- **Interaktionen:** Karussell mit Trackpad, Mausrad, Ziehen und Pfeilen; schnelle Mehrfachklicks; Verhalten am Anfang und Ende der Reihe. Reel-Player: öffnen, abspielen, Ton, vor und zurück, schliessen, Escape – am Computer und bei 390px, auf Deutsch und Englisch. Der schwarze Feed zeigt zwölf Reels; der Zähler geht bis 12 / 12. Hero-Video auf Startseite und Kontakt am Computer und bei 390px.
- **Sprachwechsel:** Auf allen Seiten DE → EN → DE geprüft, inklusive der runden Satzpunkte.
- **Technischer Check vor der Abgabe:** alle lokalen Links und Assets vorhanden, keine JavaScript-Fehler auf allen sieben Seiten, keine sensiblen Daten im Repository.
- **Site Spark (Browser-Erweiterung):** SEO, HTML, Barrierefreiheit und Sicherheit je 100/100; Performance siehe Abschnitt 3.
- **Sicherheitsrichtlinie (CSP):** live geprüft, dass YouTube, Vimeo, Cloudinary, Formspree und die Schriften trotz strenger Richtlinie laden.
- **CSS-Aufräumen abgesichert:** Vor und nach dem Zusammenführen doppelter Regeln habe ich die berechneten Styles aller Elemente auf allen Seiten in drei Bildschirmbreiten verglichen, damit sich optisch nichts verändert.

---

## 5. Schwierigkeiten

| Problem | Lösung |
| --- | --- |
| Signatur nur als Kontur oder unsichtbar | Inline-SVG mit Fill |
| Karussell springt | `scale` statt `transform`, natives Snap, Mausrad in Schritten |
| Karussell: Titel und Position schwer lesbar | Linksbündige Version mit grösseren Bildern, sichtbaren Titeln, Pfeilen und Zähler |
| Sticky-Hover auf Touch-Geräten | Hover nur bei `(hover: hover)` |
| Mobile Galerie: Seite scrollt mit | Scroll-Lock und Richtungssperre |
| Eckige Satzpunkte passen nicht zum runden Logo-Punkt | Runde CSS-Punkte, im Sprachwechsel erhalten |
| `.DS_Store` im Repo | Aus dem Git-Index entfernt, `.gitignore` ergänzt |
| Seite zu schwer (8.8 MB) | Hero-Videos neu komprimiert, zweiter Clip verzögert, Schrift lokal |
| Strenge CSP blockiert Inline-Skripte | Kein Inline-JavaScript, alles in `main.js` |
| Viele späte CSS-Überschreibungen | Doppelte Regeln zusammengeführt, mit Style-Vergleich abgesichert |
| Impressum und Datenschutz mobil nicht erreichbar | Rechtliche Footer-Spalte mobil wieder einblenden |
| iPhone zoomt ins Kontaktformular | Feldschrift mobil auf 16px |
| 404-Spiel überdeckt Titel und Link | Spiel mobil in den Seitenfluss, Seite darf scrollen |
| Reel-Titel mobil zu früh abgeschnitten | Umbruch auf zwei Zeilen, bei Handybreite zwei Spalten |
| Reel nur bei Hover lesbar und abspielbar | Titel sichtbar, Klick öffnet den Player |
| Hero-Video auf dem Handy unnötig gross | Eigene kleinere Fassung für Hochformat bis 700px |

---

## 6. Reflexion

Die grösste Herausforderung war nicht, eine Seite zu bauen, sondern Bewegung so zu gestalten, dass sie sich selbstverständlich anfühlt. Fast jede Interaktion ist durch mehrere Versionen gegangen. Dabei habe ich gelernt, früh echte Geräte zu testen: Ein Karussell, das mit der Maus gut wirkt, kann mit einem Trackpad völlig anders reagieren.

Bewusst verzichtet habe ich auf ein Framework. Das hat mehr Handarbeit bedeutet, aber ich verstehe jede Zeile und konnte Details wie die runden Satzpunkte oder das Mausrad-Verhalten genau so umsetzen, wie ich sie mir vorgestellt habe.

Rückblickend würde ich früher aufräumen: Die schnelle erste Phase hat Code hinterlassen, der später Zeit gekostet hat. Und ich würde Entscheidungen wie den Kamera-Sucher schneller im Browser testen, statt sie lange auszubauen.

## 7. Ausblick
- Weitere Projekte und Reels laufend ergänzen.
- Fallstudien zu einzelnen Projekten (Making-of, Setup, Ergebnis).
- Weitere Videos bei Bedarf ebenfalls in einer kleineren Handyfassung ausliefern. Für das Hero-Video auf Startseite und Kontakt gibt es diese Fassung bereits.

## 8. Laufende Weiterentwicklung

Ein Portfolio ist nie ganz fertig. Die hier dokumentierte Version ist der Stand zur Abgabe; die Seite wird danach laufend leicht angepasst. Gründe dafür sind zum Beispiel:

- **Neue Arbeiten:** Neue Filme, Fotoserien oder Reels kommen dazu, ältere treten in den Hintergrund oder fallen weg.
- **Veränderte Ansprüche:** Mit jedem Projekt entwickelt sich mein Blick weiter – was heute stimmig wirkt, passe ich vielleicht in einigen Monaten an (Bildauswahl, Texte, Gestaltung).
- **Wünsche von Kundinnen und Kunden:** Rückmeldungen oder Freigaben können dazu führen, dass Projekte anders gezeigt, ergänzt oder entfernt werden.
- **Technik:** Browser, Geräte und Dienste (z. B. Hosting, Schriften, Embeds) verändern sich; kleine technische Anpassungen gehören dazu.

Alle Änderungen bleiben über die Git-Historie nachvollziehbar.
