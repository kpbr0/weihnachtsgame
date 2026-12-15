# Spiel-Ordner – so funktioniert's

Das ist der spielbare Prototyp von „Kiki und das Geheimnis von Hotel Ela“.

## Starten

- **Am Mac:** `index.html` doppelklicken → öffnet sich im Browser. Das reicht zum Ausprobieren.
- **Handy-Ansicht am Mac:** In Safari *Entwickler → Responsive Design-Modus* (oder in Chrome F12 → Handy-Symbol) und ein iPhone auswählen.
- **Auf dem Handy:** Der Ordner muss dafür irgendwo online liegen (später itch.io oder GitHub Pages). Bis dahin gibt es einen privaten Test-Link (steht in der Notiz „Prototyp – Stand“).

Der Spielstand wird im Browser gespeichert. Neu anfangen: ☰ Menü → „Zum Titelbildschirm“ → „Neues Spiel“.

## Texte ändern (ohne Programmieren)

Alle Texte stehen im Ordner `data/`. Die Dateien lassen sich mit jedem Texteditor öffnen (z. B. TextEdit im Modus „Reiner Text“, oder Visual Studio Code).
Nur den Text **zwischen den Anführungszeichen** ändern. Ein `'` im Text braucht davor einen Backslash: `Geht\'s`.

| Datei | Was steht drin |
|---|---|
| `data/einstellungen.js` | Kekse (Start, Tipps, Strafen) |
| `data/figuren.js` | Namen, Farben der Platzhalter, Kurzbeschreibung |
| `data/dialoge.js` | Prolog, Sätze von Kiki/Gordana/Katzen im Haus, Saschas Charakter-Editor, Hilfe |
| `data/quests.js` | Pro Figur: Ort, Dialog vorher/nachher, **Hinweiskarte** |
| `data/raetsel.js` | Alle 27 Rätsel + Bonus (Format steht oben in der Datei erklärt) |
| `data/finale.js` | Finale, Reaktionen der Verdächtigen, Auflösung, **persönliche Nachrichten (TODO: Kiki)** |
| `data/karte.js` | Wo im Haus Personen stehen und Quests starten |

⚠️ `data/finale.js` enthält die Lösung des Falls.

## Bilder austauschen

Einfach PNGs mit dem richtigen Namen in den Ordner legen – das Spiel nimmt sie automatisch statt der Platzhalter. Details: `assets/LIESMICH.md`.

## Technik (für später)

- Reines HTML/CSS/JavaScript, kein Server, kein Build-Schritt, keine externen Dateien aus dem Internet.
- Klassische `<script>`-Dateien statt ES-Module, damit es auch per Doppelklick (ohne Server) läuft.
- `js/` = Spiel-Code: `basis` (Spielstand, Kekse), `grafik` (Bilder/Platzhalter), `dialog`, `karte` (Haus), `raetsel` (Rätsel-Engine), `quest`, `finale`, `main` (Ablauf).
