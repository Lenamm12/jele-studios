# Jele Studios Logoanimation

Die Animation verwendet das vorhandene Puddingsymbol und den originalen Schriftzug. Die Quelldateien unter `../icons` werden nicht verändert.

## Vorschau

Im Projektordner `npm install` und anschließend `npm run dev` ausführen. Die angezeigte lokale Adresse im Browser öffnen und mit der Wiedergabetaste starten.

- **JeleIntro:** 3,5 Sekunden, Fall, Stauchung, abklingendes Wackeln, verzögert erscheinender Schriftzug und dezentes Plopp.
- **JeleIntroTransparent:** dieselbe Animation mit transparentem Hintergrund. Schwarze Schrift benötigt einen ausreichend hellen Untergrund.
- **JeleWobble:** 2,5 Sekunden, kurzes Wackeln ohne Fall und ohne Ton.
- **JeleWobbleTransparent:** das kurze Wackeln mit transparentem Hintergrund, ebenfalls ohne Ton.
- **JeleIntroRightTwoLines:** Pudding links, rechts daneben der Name als Zweizeiler.
- **JeleIntroRightOneLine:** Pudding links, rechts daneben der originale Einzeiler aus `Jele Studios.png`.
- **JeleIntroRightTwoLinesTransparent** und **JeleIntroRightOneLineTransparent:** die beiden seitlichen Anordnungen mit transparentem Hintergrund.

Die neuen Varianten verwenden denselben Fall, dieselbe Verformung und denselben Ton wie das ursprüngliche Intro. Über `short` und `sound` in den Default Props lassen sie sich auch ohne Fall oder ohne Ton abspielen. Die Einzeilerdatei wird proportional skaliert.

Alle Varianten haben 1920 × 1080 Pixel bei 60 Bildern pro Sekunde. Hintergrundfarbe und Ton lassen sich in den Default Props der Vorschau einstellen. Die Bewegung entsteht deterministisch aus dem aktuellen Frame. Der Pudding wird in horizontalen Bildstreifen verformt, damit die Oberseite stärker nachschwingt als die Basis.

## Export

In Remotion Studio über **Render** exportieren oder im Projektordner:

```powershell
npm run export:mp4
npm run export:alpha
```

MP4 mit hellem Hintergrund wird unter `exports/jele-intro.mp4` gespeichert. Der transparente Master wird als ProRes 4444 unter `exports/jele-intro-transparent.mov` gespeichert und ist für die Weiterverarbeitung im Videoschnitt gedacht. Für ein konkretes Spiel muss das Video anschließend in ein von der Engine unterstütztes Format gebracht werden.

## Bearbeitung und Prüfung

- `src/Pudding.tsx`: Fall und Verformung.
- `src/Intro.tsx`: Anordnung, Schriftzug und Ton.
- `src/Root.tsx`: Varianten, Dauer und Bildrate.
- `npm run format`: Formatierung und Syntaxprüfung mit dem TypeScript-Printer.
- `npm run typecheck`: TypeScript-Prüfung.

Die Bildlagen und der selbst erzeugte Plopp-Ton liegen in `public`. Nach Änderungen an den Quelllogos können sie mit `python scripts/prepare_assets.py` neu erzeugt werden. Dafür wird Pillow benötigt.

## Gesamtexport

Die acht Videoexporte liegen im Hauptprojekt unter `../assets/animations`. Vier MP4-Dateien verwenden den hellen Hintergrund. Vier ProRes-4444-MOV-Dateien enthalten einen Alphakanal. `export-manifest.json` dokumentiert die geprüften Bildraten, Auflösungen, Bildanzahlen, Tonspuren und Dateigrößen.

Mit `node scripts/export-all.cjs` lassen sich alle aktuellen Kompositionen erneut exportieren. Bereits vorhandene Dateien werden nicht überschrieben. `node scripts/export-all.cjs --resume` prüft vorhandene Dateien und ergänzt fehlende Exporte. Das Skript benötigt die lokale Chromium-Installation von Remotion. Über `REMOTION_BROWSER_EXECUTABLE` lässt sich alternativ ein eigener Browserpfad angeben.
