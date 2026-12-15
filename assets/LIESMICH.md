# Bilder für das Spiel

Vollständige Liste mit Checkboxen und Vorlagen zum Übermalen: Notiz „Zeichenvorlage“ im Obsidian-Ordner.

Solange hier keine Bilder liegen, zeichnet das Spiel bunte Platzhalter. Sobald eine Datei mit dem passenden Namen da ist, wird sie benutzt – sonst muss nichts geändert werden.

## Porträts – `portraits/<name>.png`
- 256×256 px, PNG, transparenter Hintergrund (Pixel-Look wird scharf vergrößert).
- Namen: `ela, bob, romano, jatha, yanyan, mina, mara, alex, sascha, kiki, gordana, akira, luna, lani`
- Beispiel: `portraits/ela.png`
- Weißer Hintergrund ist auch okay. Porträts werden glatt (nicht pixelig) verkleinert.

## Mimik – `portraits/<name>_<mimik>.png`
- Zusätzliche Gesichtsausdrücke, z. B. `kiki_mad.png`, `ela_schock.png`.
- Damit das Spiel sie lädt, muss die Mimik in `data/figuren.js` bei der Figur unter `mimik: [...]` stehen.
- Im Dialog: `{ wer: 'kiki', mimik: 'mad', text: '…' }`. Fehlt das Bild, zeigt das Spiel das normale Porträt.

## Laufsprites – `sprites/<name>.png`
- Sparversion: 32×128 px = 4 Bilder à 32×32 untereinander. Reihen: **unten, links, rechts, oben** (Blickrichtung).
- Volle Version (optional): 96×128 px = 3 Laufbilder pro Richtung nebeneinander.
- Gleiche Namen wie bei den Porträts. Katzen dürfen kleiner gezeichnet sein, aber im 32×32-Feld unten stehen.

## Oberfläche – `ui/`
- `ui/titel.png` – Titelbild ✓ (Gruppenbild mit Schriftzug, 880×660; ersetzt den Text-Titel)
- `ui/kampf-005.png` – Kampfbild für Bobs Rätsel 005 ✓ (724×543, wird ganz gezeigt)
- `ui/gruppenbild.png` – Abschlussbild nach dem Finale (optional)

## Hintergründe – `tiles/`
Noch nicht benutzt. Das Haus wird im Moment per Code gezeichnet. Fremde Grafiken nur mit freier Lizenz (z. B. Kenney.nl, CC0) und in `CREDITS.md` eintragen.
