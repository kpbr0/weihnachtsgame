// ============================================================
//  RÄTSEL – übernommen aus der Notiz „Rätsel.md“ (schwere Fassung vom 25.11.2026,
//  wartet auf Kikis Freigabe). Ändert sich dort etwas, hier nachziehen.
//
//  Pro Figur genau 3 Rätsel (Reihenfolge = Reihenfolge in der Szene).
//  Bonus-Aufgaben (zählen nicht für die Quest): SPIEL.bonusRaetsel ganz unten.
//
//  Gemeinsame Felder:
//    nr:         Rätselnummer ('001' …)
//    titel:      kurzer Titel
//    typ:        auswahl | zahl | wort | reihenfolge | tippen | gitter | umfuellen | rutsch
//    kekse:      Belohnung beim ersten Lösen
//    intro:      (optional) kurzer Dialog vor dem Rätsel, wie in data/dialoge.js
//    text:       Aufgabentext (\n = neuer Absatz)
//    tafel:      (optional) Zeilen, die groß angezeigt werden (Sehtafel, Kassenzettel …)
//    tipps:      [Tipp 1, Tipp 2, Super-Tipp]
//    erklaerung: wird nach dem Lösen angezeigt
//    platzhalter: true → kleines „Platzhalter“-Schild (z. B. fehlende Zeichnung)
//
//  Pro Typ:
//    auswahl:     optionen: [...], loesung: Nummer der richtigen Option (0 = erste)
//    zahl:        loesung: 24 – oder mehrere erlaubte Eingaben: ['13', '13:00']
//                 einheit: '€' (optional)
//    wort:        loesung: 'LUPE' oder ['Wort', 'Variante'] – Groß/klein & Umlaute egal
//    reihenfolge: elemente: [...] in RICHTIGER Reihenfolge (wird gemischt angezeigt)
//                 plaetze: (optional) Beschriftung der Plätze, z. B. ['9 Uhr', '10 Uhr', …]
//                 Ein Element darf auch { text: '🎁', groesse: 60 } sein (Bild statt Wort)
//    tippen:      objekte: [{ x: 0–100, y: 0–100, emoji: '🎄', richtig: true, stil: 'CSS' }]
//                 modus: 'markieren' (auswählen + prüfen) oder 'finden' (alle richtigen antippen)
//                 vorher: (optional) zweites Bild zum Vergleichen (Fehlersuchbild)
//                 hoehe: Bildhöhe in Pixeln, hintergrund: Farbe, blinken: true (Objekte blinken)
//                 fehltippKosten: 1 (nur bei 'finden': jeder Fehltipp kostet Kekse)
//    gitter:      spalten: 'ABCDE', reihen: 5 (Reihe 1 unten), loesung: 'E3',
//                 felder: { A1: '🚪', … } (Bilder in Feldern)
//    umfuellen:   becher: [5, 3] (Fassungsvermögen), start: [0, 0], ziel: 4,
//                 zielBecher: 0 (optional: in welchem Becher), hahn: true (Füllen/Ausgießen erlaubt)
//                 oder zielGenau: [4, 4, 0] (genau diese Verteilung)
//    rutsch:      raster: ['...T.', …]  # = Stein, P = Puck, T = Tor, . = Eis. Rand = Bande.
//                 Der Puck rutscht bis zum nächsten Stein; berührt er das Tor, ist er drin.
//                 maxZuege: 7 (optional: mehr Züge → neu anfangen)
//  wichtig:       (optional) Satz, der für den Fall wichtig ist – wird nach dem Lösen
//                 groß hervorgehoben, der Weiter-Knopf wartet kurz.
// ============================================================
window.SPIEL = window.SPIEL || {};

SPIEL.raetsel = {

  // ---------------------------------------------------------- ELA
  ela: [
    { nr: '001', titel: 'Wer kauft 14 Gurken?', typ: 'zahl', kekse: 10, einheit: '€',
      intro: [{ wer: 'ela',  text: 'Ich HABE ein Festmahl gekauft, ich schwör\'s! Ich war sogar zweimal einkaufen.' },
              { wer: 'kiki', text: 'Klar warst du das. Glauben wir dir. Voll.' },
              { wer: 'ela',  text: 'Und als Wirtschaftsingenieurin hab ich natürlich gleich ein Festmenü-Bundle kalkuliert.' }],
      tafel: ['Bon 1: 2 Gurken + 3 Sekt + 1 Gans = 40 €', 'Bon 2: 3 Gurken + 5 Sekt + 1 Gans = 50 €'],
      text: 'Auf Elas zwei Kassenzetteln sind die Einzelpreise verschmiert, nur die Summen sind lesbar.\nWas kostet das Bundle aus 1 Gurke + 1 Flasche Sekt + 1 Gans?',
      loesung: 30,
      tipps: ['Die Einzelpreise kannst du nicht ausrechnen. Musst du auch nicht.',
              'Bon 2 minus Bon 1: 1 Gurke + 2 Sekt = 10 €.',
              'Bon 1 ist genau das Bundle plus „1 Gurke + 2 Sekt“.'],
      erklaerung: 'Bon 2 − Bon 1: 1 Gurke + 2 Sekt = 10 €. Bon 1 ist das Bundle plus genau diese 10 €. Also kostet das Bundle 40 € − 10 € = 30 € – egal, was die einzelnen Sachen kosten. Und ja: Wer 14 Gurken kauft, hat definitiv zu viel eingekauft.' },

    { nr: '002', titel: 'Der Vorratsschrank', typ: 'reihenfolge', kekse: 15,
      intro: [{ wer: 'kiki', text: 'Ela, dein Vorratsschrank sieht aus, als wäre Bombe geplatzt.' },
              { wer: 'ela', mimik: 'schock',  text: 'Ey … Katastrophe. Ich hab da ein System! Glaube ich.' }],
      text: 'Sortiere die 6 Vorräte ins Regal (Fach 1 = ganz oben, Fach 6 = ganz unten).\n• Das Mehl steht über dem Zucker, aber nicht direkt darüber.\n• Reis und Nudeln stehen direkt nebeneinander.\n• Der Lebkuchen steht genau in der Mitte zwischen Katzenfutter und Zucker.\n• Weder Mehl noch Reis stehen ganz oben.',
      elemente: ['Nudeln', 'Reis', 'Mehl', 'Katzenfutter', 'Lebkuchen', 'Zucker'],
      plaetze: ['Fach 1 (oben)', 'Fach 2', 'Fach 3', 'Fach 4', 'Fach 5', 'Fach 6 (unten)'],
      tipps: ['„Genau in der Mitte“ heißt: Katzenfutter und Zucker sind gleich weit vom Lebkuchen entfernt, auf verschiedenen Seiten.',
              'Wer kann überhaupt ganz oben stehen? Zucker nicht (das Mehl muss darüber), Lebkuchen nicht (er steht in einer Mitte).',
              'Ganz oben stehen die Nudeln, darunter der Reis.'],
      erklaerung: 'Oben können nur Nudeln oder Katzenfutter stehen. Mit Katzenfutter oben passt Mehl-über-Zucker nicht mehr mit Reis/Nudeln zusammen. Also Nudeln (1), Reis (2). Mehl muss mindestens zwei Fächer über dem Zucker stehen und der Lebkuchen in der Mitte von Katzenfutter und Zucker: Mehl (3), Katzenfutter (4), Lebkuchen (5), Zucker (6).' },

    { nr: '003', titel: 'Projekt Festmahl', typ: 'zahl', kekse: 20, einheit: 'Minuten',
      intro: [{ wer: 'erzaehler', text: 'Ela arbeitet bei RWE im Projektmanagement.' },
              { wer: 'ela',  text: 'Ein Festmahl ist auch nur ein Projekt. Ich hab einen Plan gemacht.' },
              { wer: 'kiki', text: 'lol, echt jetzt?!' }],
      tafel: ['A Einkaufen       60 min  –',
              'B Gans braten    120 min  nach A  🔥Ofen',
              'C Dessert-Teig    30 min  nach A',
              'D Teig kühlen     60 min  nach C',
              'E Dessert backen  30 min  nach D  🔥Ofen',
              'F Servieren       10 min  nach allem'],
      text: 'Elas Projektplan fürs Festmahl. Es sind genug Helfer da, alles ohne Abhängigkeit kann gleichzeitig laufen. Aber: Es gibt nur EINEN Ofen.\nWie viele Minuten dauert das Projekt mindestens, vom Start bis zum Servieren?',
      loesung: 220,
      tipps: ['Ohne Ofen-Regel: Welcher Strang dauert am längsten?',
              'Die Gans ist von Minute 60 bis 180 im Ofen. Wann ist der Dessert-Teig fertig gekühlt?',
              'Der Teig ist bei Minute 150 fertig, der Ofen aber erst bei 180 frei.'],
      erklaerung: 'Gans: Einkaufen bis 60, im Ofen bis 180. Dessert: Teig bis 90, kühlen bis 150 – aber der Ofen ist bis 180 belegt, also backen von 180 bis 210. Servieren von 210 bis 220. (Dessert zuerst backen wäre schlechter: Dann käme die Gans erst um 180 in den Ofen.) Ela: „Kritischer Pfad. Hab ich doch gesagt.“' }
  ],

  // ---------------------------------------------------------- BOB
  bob: [
    { nr: '004', titel: 'Das Wartezimmer', typ: 'auswahl', kekse: 10,
      intro: [{ wer: 'erzaehler', text: 'Fünf Leute sitzen mit Bauchweh im Wartezimmer. Einer hat heimlich Plätzchenteig genascht.' },
              { wer: 'bob',  text: 'Ich bin zwar kein praktizierender Arzt, aber …' },
              { wer: 'kiki', text: 'Doktor bobbi, bitte.' },
              { wer: 'bob', mimik: 'mad',  text: '… ach, scheiß drauf.' }],
      text: 'Genau ZWEI Personen lügen.\n• Kiki: „Mina oder Jatha war\'s.“\n• Mina: „Ich war\'s nicht, und Kiki auch nicht.“\n• Jatha: „Romano war\'s.“\n• Romano: „Jatha lügt.“\n• YanYan: „Kiki war\'s.“\nWer hat genascht?',
      optionen: ['Kiki', 'Mina', 'Jatha', 'Romano', 'YanYan'],
      loesung: 2,
      tipps: ['Jatha und Romano können nicht beide lügen und nicht beide die Wahrheit sagen. Einer der zwei Lügner steckt also bei ihnen.',
              'Unter Kiki, Mina und YanYan lügt also genau eine Person. Kiki und YanYan widersprechen sich fast …',
              'Probier jede Person als Nascher durch und zähl die falschen Aussagen. Es müssen genau zwei sein.'],
      erklaerung: 'Nur bei Jatha sind es genau zwei Lügen: Jathas eigene („Romano war\'s“) und YanYans („Kiki war\'s“). Kiki, Mina und Romano sagen die Wahrheit. Jatha: „Ich war nur kurz in der Küche. Sidequest.“' },

    { nr: '005', titel: 'Typen-Duell', typ: 'auswahl', kekse: 15,
      intro: [{ wer: 'erzaehler', text: 'Im Wartezimmer liegt Bobs Monster-Sammelspiel. Bobs Monster heißt – natürlich von Kiki getauft – „Bob“.' },
              { wer: 'bob', mimik: 'mad', text: 'Ich hasse euch.' },
              { wer: 'erzaehler', text: 'Ein Patient fordert ihn heraus.' }],
      // Kampfbild: Platzhalter, bis Kiki assets/ui/kampf-005.png malt (Querformat, z. B. 320×200)
      kampf: { bild: 'assets/ui/kampf-005.png',
               gegner: { name: 'Lebkuchen-Golem', typen: ['Normal', 'Stein'], emoji: '🗿' },
               eigen:  { name: 'Bob', emoji: '🐲' } },
      text: 'Ein wilder Lebkuchen-Golem (Normal/Stein) greift an! Bob muss die Typen auswendig wissen.\nWelche von Bobs Attacken macht den meisten Schaden?',
      optionen: ['Flammenwurf (Glut, Stärke 90)', 'Spuk (Geist, Stärke 120)', 'Feenstaub (Fee, Stärke 80)', 'Karateschlag (Kampf, Stärke 50)'],
      loesung: 3,
      tipps: ['Die stärkste Attacke ist nicht automatisch die beste. Geist-Attacken wirken gegen Normal-Monster gar nicht.',
              'Hat das Gegner-Monster zwei Typen, werden die Faktoren multipliziert. Glut ist gegen Stein nur halb so stark.',
              'Kampf ist gegen Normal UND gegen Stein sehr effektiv – also ×4.'],
      erklaerung: 'Flammenwurf: 90 × 1 × ½ = 45. Spuk: 120 × 0 = 0. Feenstaub: 80 × 1 × 1 = 80. Karateschlag: 50 × 2 × 2 = 200. Bob: „Und deshalb, Kinder, lernt man die Typen auswendig.“' },

    { nr: '006', titel: 'Die Diagnose', typ: 'zahl', kekse: 20, einheit: '%',
      intro: [{ wer: 'erzaehler', text: 'Bob hat einen Schnelltest auf „Plätzchen-Allergie“ besorgt.' },
              { wer: 'romano', text: 'Wusstest du, dass es das Wort „Allergie“ erst seit 1906 gibt? Erfunden von einem Wiener Kinderarzt, Clemens von Pirquet.' },
              { wer: 'romano', text: 'Der hat gemerkt, dass manche Kinder auf eine zweite Impfung viel stärker reagieren als auf die erste. „Allos“ heißt anders, „Ergon“ heißt Wirkung. Also: eine andere Wirkung.' },
              { wer: 'romano', text: 'Heuschnupfen kannte man da allerdings schon fast hundert Jahre. Den hat ein englischer Arzt 1819 an sich selbst beschrieben, John Bostock, der hatte nämlich jeden Sommer …' },
              { wer: 'erzaehler', text: 'Bob testet ihn schnell, damit der Monolog aufhört.' }],
      text: '• Von 100 Gästen haben 10 eine Plätzchen-Allergie.\n• Der Test erkennt alle 10 Allergiker.\n• Aber bei den 90 Gesunden zeigt er trotzdem bei 10 Leuten „positiv“.\nRomanos Test ist positiv.\nWie wahrscheinlich (in %) ist Romano wirklich allergisch?',
      loesung: 50,
      tipps: ['Nicht 100 % – der Test irrt sich manchmal.',
              'Wie viele der 100 Gäste haben insgesamt einen positiven Test?',
              '20 Leute sind positiv. Wie viele davon sind wirklich allergisch?'],
      erklaerung: 'Positiv sind 10 Allergiker + 10 Gesunde = 20 Leute. Nur 10 davon sind wirklich allergisch: 10 von 20 = 50 %. Bob: „Deshalb macht man immer einen zweiten Test.“' },
  ],

  // ---------------------------------------------------------- ROMANO
  romano: [
    { nr: '007', titel: 'Die Sehtafel für Kurzsichtige', typ: 'wort', kekse: 10,
      intro: [{ wer: 'romano', text: 'Eine Sehtafel ist im Grunde eine Wissenschaft für sich. Die erste richtige hat 1862 Herman Snellen gebaut, ein niederländischer Augenarzt.' },
              { wer: 'romano', text: 'Der Trick: Jeder Buchstabe passt genau in ein Raster aus fünf mal fünf Kästchen. So kann man ausrechnen, aus welcher Entfernung ein gesundes Auge ihn noch lesen müsste.' },
              { wer: 'romano', text: 'Deshalb heißt es in Amerika „20/20“: Du liest aus 20 Fuß, was ein normales Auge auch aus 20 Fuß liest. Bei uns sagt man Visus 1,0.' },
              { wer: 'romano', text: 'Und dann gibt es noch die Landolt-Ringe, das sind diese Cs mit einer Lücke. Die sind eigentlich viel genauer, weil man Buchstaben teilweise auch erraten kann, wenn man …' },
              { wer: 'kiki',   text: 'Romano, Schatz. Ich frag ganz lieb: Gibt’s auch ein Rätsel?' },
              { wer: 'romano', text: 'Diese Tafel hier ist speziell für Leute mit MINUS 3 Dioptrien.' }],
      tafel: ['O  X  S  H'],
      text: 'Romano: „Wer minus 3 hat, liest hier ein ganz anderes Wort.“\nWelches?',
      loesung: 'LUPE',
      tipps: ['„Minus 3“ ist hier wörtlich gemeint. Was könnte man bei Buchstaben minus 3 rechnen?',
              'Geh im Alphabet bei jedem Buchstaben 3 Stellen zurück.',
              'O → N → M → L. Jetzt die anderen drei.'],
      erklaerung: 'Jeder Buchstabe 3 Stellen im Alphabet zurück: O→L, X→U, S→P, H→E → LUPE. Genau das, was ein Detektiv braucht.' },

    { nr: '008', titel: 'Die vergessene Brille', typ: 'auswahl', kekse: 15,
      intro: [{ wer: 'romano', text: 'Jemand war im Dachgeschoss. Ich merke so was. Ich bin schließlich Optiker.' },
              { wer: 'erzaehler', text: 'Auf dem Tisch liegt eine Brille mit +1 Dioptrien. Romano kennt die Brillenwerte aller Verdächtigen: −2, −1, +1 und +2,5.' },
              { wer: 'romano', text: 'Also. Minus heißt kurzsichtig. Das Auge ist ein kleines bisschen zu lang, das Bild entsteht vor der Netzhaut. Nah ist scharf, fern ist verschwommen.' },
              { wer: 'romano', text: 'Plus heißt weitsichtig, genau andersrum. Und je weiter weg von null, desto stärker die Brille. Minus zwei ist also stärker als minus eins.' },
              { wer: 'romano', text: 'Dioptrien sind übrigens einfach eins durch die Brennweite in Metern. Eine Brille mit plus zwei bündelt das Licht also nach einem halben Meter, und wenn man das jetzt mit …' },
              { wer: 'kiki', text: 'Spannend. Wirklich. Und wem gehört jetzt die Brille?' }],
      tafel: ['Brille auf dem Tisch: +1', 'Brillenwerte: −2 · −1 · +1 · +2,5'],
      text: 'Kurz gesagt: Minus heißt kurzsichtig, Plus heißt weitsichtig, und je weiter weg von 0, desto stärker die Brille.\n• Romano ist weitsichtig.\n• YanYan ist kurzsichtig und braucht eine stärkere Brille als Ela.\n• Ela ist auf dieselbe Art fehlsichtig wie YanYan.\n• Jatha hat nicht +1.\nWem gehört die Brille auf dem Tisch?',
      optionen: ['Romano', 'Ela', 'Jatha', 'YanYan'],
      loesung: 0,
      tipps: ['YanYan und Ela sind beide kurzsichtig. Welche zwei Werte bekommen sie?',
              'YanYan hat −2, Ela −1. Für Romano und Jatha bleiben +1 und +2,5.',
              'Jatha darf nicht +1 haben.'],
      erklaerung: 'Ela ist wie YanYan kurzsichtig. YanYan braucht die stärkere Brille: YanYan −2, Ela −1. Jatha hat nicht +1, also +2,5. Die +1 gehört Romano. Romano: „Ach. Meine Lesebrille. Dann war ich das wohl selbst. Ich war die ganze Nacht wach und hab gezockt.“',
      wichtig: 'Romano war die ganze Nacht oben im Dachgeschoss wach und hat gezockt.' },

    { nr: '009', titel: 'Der Controller-Code', typ: 'reihenfolge', kekse: 20,
      intro: [{ wer: 'erzaehler', text: 'Romanos Lupe liegt in einer Schublade mit Tastenschloss. Den Code hat er vergessen, aber das Schloss hat seine letzten Versuche gespeichert.' }],
      text: 'Der Code besteht aus den vier Tasten Dreieck, Kreis, Kreuz, Quadrat – jede genau einmal. Das Schloss zeigt nur, wie viele Tasten an der RICHTIGEN STELLE waren:',
      tafel: ['✕ □ ○ △  → 2 richtig', '○ □ △ ✕  → 2 richtig', '△ ○ ✕ □  → 0 richtig'],
      elemente: ['✕ Kreuz', '□ Quadrat', '△ Dreieck', '○ Kreis'],
      tipps: ['Versuch 3 hatte nichts richtig. Streich dir für jede Stelle die Taste aus Versuch 3.',
              'Das Quadrat steht in Versuch 1 und 2 an Stelle 2. Was passiert, wenn das stimmt?',
              'Quadrat an Stelle 2 ist richtig. Dann braucht Versuch 1 noch genau einen Treffer und Versuch 2 auch – aber an Stellen, die sich nicht widersprechen.'],
      erklaerung: 'Wäre das Quadrat nicht an Stelle 2, bräuchten Versuch 1 und 2 je zwei Treffer auf den Stellen 1, 3 und 4 – das klappt mit Versuch 3 nicht. Also Quadrat an 2. Versuch 3 verbietet Dreieck an 1 und Kreuz an 3. Nur Kreuz an 1, Dreieck an 3, Kreis an 4 gibt beiden Versuchen genau einen weiteren Treffer.' }
  ],

  // ---------------------------------------------------------- JATHA
  jatha: [
    { nr: '010', titel: 'Rückflug mit Umweg', typ: 'zahl', kekse: 10, einheit: 'Uhr',
      loesung: ['11', '11:00', '11.00', '1100'],
      intro: [{ wer: 'erzaehler', text: 'Jatha ist mal wieder „kurz weg“ – diesmal in Tokio.' },
              { wer: 'kiki', text: 'Okay, Weltenbummler. Rechne mal aus, wann du endlich hier bist.' }],
      text: '• Abflug Tokio: 23:00 Uhr Ortszeit. Flug nach Dubai: 11 Stunden.\n• In Dubai geht der Anschlussflug um 8:00 Uhr Ortszeit. Flug nach Frankfurt: 6 Stunden.\n• Dubai ist Frankfurt 3 Stunden voraus.\nUm wie viel Uhr Frankfurter Zeit landet Jatha?',
      tipps: ['Brauchst du den ersten Flug überhaupt?',
              'Wie viel Uhr ist es in Frankfurt, wenn in Dubai der Anschlussflug startet?',
              '8:00 in Dubai = 5:00 in Frankfurt. Plus 6 Stunden Flug.'],
      erklaerung: 'Der Anschlussflug startet um 8:00 Dubai-Zeit = 5:00 Uhr in Frankfurt. Plus 6 Stunden Flug = 11:00 Uhr. Der erste Flug ist egal – Jatha hatte in Dubai eh eine Sidequest im Duty-free.' },

    { nr: '011', titel: 'Die richtige Mischung', typ: 'zahl', kekse: 15, einheit: 'ml',
      intro: [{ wer: 'jatha', text: 'Okay, das ist jetzt lowkey mein Moment.' },
              { wer: 'erzaehler', text: 'Für den Spurentest braucht Jatha eine bestimmte Lösung.' }],
      text: 'Jatha braucht 100 ml einer 30-prozentigen Lösung. Im Regal stehen nur eine 50-prozentige und eine 10-prozentige Lösung.\nWie viele ml von der 50-prozentigen Lösung muss er nehmen?',
      loesung: 50,
      tipps: ['30 % liegt genau zwischen 10 % und 50 %.',
              'Genau in der Mitte heißt: von beiden gleich viel.',
              'Gleich viel von beiden, zusammen 100 ml.'],
      erklaerung: '30 % liegt genau in der Mitte zwischen 10 % und 50 %, also braucht er von beiden gleich viel: 50 ml + 50 ml. Probe: 25 ml + 5 ml Wirkstoff = 30 ml in 100 ml = 30 %. Jatha: „No cap, Chemie ist easy.“' },

    { nr: '012', titel: 'Halbe-halbe', typ: 'umfuellen', kekse: 20,
      becher: [8, 5, 3], start: [8, 0, 0], zielGenau: [4, 4, 0], einheit: 'ml',
      intro: [{ wer: 'jatha', text: 'Kurze Frage, wer will danach Bubble Tea?' },
              { wer: 'kiki', mimik: 'mad',  text: 'Jatha, Handy weg. Erst Chemie, dann Sidequest.' }],
      text: 'Drei Becher: 8 ml (voll), 5 ml und 3 ml (leer). Kein Wasserhahn, nichts darf weggekippt werden.\nTippe einen Becher an und dann den, in den du umfüllen willst. Verteile die Lösung so, dass im 8er und im 5er je genau 4 ml sind.',
      tipps: ['Der 3er ist dein Messbecher. Er pendelt immer hin und her.',
              'Wichtiger Zwischenstand: 2 ml im 3er-Becher parken.',
              'Wenn im 3er 2 ml sind und der 5er voll ist, passt genau 1 ml rüber.'],
      erklaerung: 'Mit dem Trick „2 ml im 3er parken“ kannst du aus dem vollen 5er genau 1 ml abgeben. Dann sind 4 ml im 5er, und der Rest wandert zurück in den 8er: 4 | 4. Kürzester Weg: 7 Schritte.' }
  ],

  // ---------------------------------------------------------- YANYAN
  yanyan: [
    { nr: '013', titel: 'Die Matrjoschkas', typ: 'reihenfolge', kekse: 10,
      intro: [{ wer: 'yanyan', text: 'Ich mach das schnell nebenbei.' },
              { wer: 'kiki',   text: 'Du machst ALLES schnell nebenbei.' }],
      text: 'Sortiere die sechs Puppen von der GRÖSSTEN zur KLEINSTEN.\n• Gelb ist kleiner als Rot, aber nicht die kleinste.\n• Zwischen Blau und Grün liegen genau zwei Puppen.\n• Lila ist größer als Blau, aber kleiner als Weiß.\n• Grün ist größer als Rot.',
      elemente: ['⚪ Weiß', '🟣 Lila', '🟢 Grün', '🔴 Rot', '🟡 Gelb', '🔵 Blau'],
      tipps: ['Grün > Rot > Gelb, und Gelb ist nicht ganz unten. Wer könnte die Kleinste sein?',
              'Die Kleinste muss Blau sein. Wo steht dann Grün?',
              'Blau ist Nr. 6 (kleinste), Grün also Nr. 3.'],
      erklaerung: 'Grün, Rot und Gelb können nicht die Kleinste sein, Lila und Weiß auch nicht (beide größer als Blau). Also ist Blau die Kleinste, Grün steht drei Plätze darüber. Darunter Rot und Gelb, darüber Lila und Weiß.' },

    { nr: '014', titel: 'YanYans Terminplan', typ: 'reihenfolge', kekse: 15,
      intro: [{ wer: 'erzaehler', text: 'YanYan hat fünf Termine und fünf freie Zeiten. Natürlich bekommt sie das hin.' }],
      text: 'Verteile die Termine auf 9, 10, 11, 12 und 13 Uhr.\n• Der Chef hat erst ab 11 Uhr Zeit, will aber nicht den letzten Termin des Tages.\n• Das Kundengespräch ist genau zwei Stunden nach dem Team-Meeting.\n• Kiki ruft direkt nach dem Kundengespräch oder direkt nach dem Chef an (um YanYan zu sagen, wie großartig sie ist).\n• YanYan macht nie um 9 Uhr Pause.',
      elemente: ['Team-Meeting', 'Pause', 'Kundengespräch', 'Chef', 'Kikis Anruf'],
      plaetze: ['9 Uhr', '10 Uhr', '11 Uhr', '12 Uhr', '13 Uhr'],
      tipps: ['Der Chef ist um 11 oder 12 Uhr. Probier beides.',
              'Team und Kunde: 9/11, 10/12 oder 11/13. Welche Kombination lässt dem Chef noch Platz?',
              'Wer kann um 9 Uhr überhaupt sein? Nicht der Chef, nicht die Pause, nicht der Kunde …'],
      erklaerung: 'Um 9 Uhr kann nur Team oder Kiki sein. Kiki um 9 geht nicht (es gibt nichts davor). Also Team um 9, Kunde um 11. Der Chef muss dann auf 12. Kiki direkt nach Kunde (12, besetzt) oder Chef → 13. Bleibt die Pause um 10.' },

    { nr: '015', titel: 'Gordanas Küchenuhr', typ: 'zahl', kekse: 20, einheit: 'Uhr',
      loesung: ['23', '23:00', '23.00', '2300'],
      intro: [{ wer: 'gordana', text: 'Ach du liebe Neune! Diese Tür quietscht wie alte Katze. Ich höre JEDES Mal.' },
              { wer: 'gordana', text: 'Letzte Mal Tür gequietscht war genau 23:30! Ich hab auf Küchenuhr geguckt und 10 Minuten dazugerechnet, weil die Uhr geht ja nach.' },
              { wer: 'gordana', text: 'Danach ich hab Serie geguckt bis zwei, nix mehr gehört.' }],
      text: 'YanYan weiß: Gordana irrt sich. Die Küchenuhr geht in Wahrheit 20 Minuten VOR.\nUm wie viel Uhr hat die Tür wirklich zuletzt gequietscht?',
      tipps: ['Rechne erst zurück: Was hat die Küchenuhr angezeigt?',
              'Die Küchenuhr zeigte 23:20.',
              '„Vorgehen“ heißt: Die Uhr zeigt mehr an, als es wirklich ist.'],
      erklaerung: 'Gordana hat 10 Minuten addiert, die Uhr zeigte also 23:20. Die Uhr geht 20 Minuten vor, also war es wirklich 23:00 Uhr.',
      wichtig: 'Die Treppenhaustür hat zuletzt um 23:00 Uhr gequietscht. Danach hat bis 2 Uhr niemand mehr die Tür benutzt.' }
  ],

  // ---------------------------------------------------------- MINA
  mina: [
    { nr: '016', titel: 'Das Fan-Outfit', typ: 'auswahl', kekse: 10,
      intro: [{ wer: 'erzaehler', text: 'Mina muss vor dem Spiel noch schnell ihr Outfit stylen. Ein Outfit ist immer Trikot + Mütze + Schal.' }],
      text: 'Minas Style-Regeln:\n• Nie zwei Teile in derselben Farbe.\n• Die pinke Mütze trägt sie nur zum schwarzen Trikot.\n• Das grüne Trikot nie mit dem roten Schal.\n• Den Gold-Schal nur, wenn nichts Weißes dabei ist.\nWelches Outfit ist erlaubt?',
      optionen: ['grünes Trikot, schwarze Mütze, roter Schal', 'schwarzes Trikot, weiße Mütze, Gold-Schal', 'weißes Trikot, pinke Mütze, grüner Schal', 'rotes Trikot, schwarze Mütze, Gold-Schal', 'schwarzes Trikot, pinke Mütze, schwarzer Schal'],
      loesung: 3,
      tipps: ['Prüf jedes Outfit gegen jede Regel. Bei vier Outfits findest du genau einen Fehler.',
              'B hat Gold-Schal und etwas Weißes. E hat zweimal Schwarz.',
              'Bei C ist die pinke Mütze das Problem.'],
      erklaerung: 'A: grün mit rotem Schal. B: Gold mit Weiß. C: pinke Mütze ohne schwarzes Trikot. E: zweimal Schwarz. Nur D erfüllt alle Regeln. Mina: „Ikonisch.“' },

    { nr: '017', titel: 'Puck aufs Tor', typ: 'rutsch', kekse: 20, maxZuege: 7,
      intro: [{ wer: 'erzaehler', text: 'Pausenspiel auf dem Eis. Der Puck rutscht immer weiter, bis er gegen einen Stein oder die Bande stößt.' }],
      text: 'Wisch den Puck (oder tippe die Pfeile). Bring ihn ins Tor – in höchstens 7 Zügen! Berührt der Puck das Tor, ist er drin.',
      raster: ['###....',
               '.......',
               '.......',
               '.T.#.#.',
               '##.....',
               '.......',
               'P...#..'],
      tipps: ['Ganz links in der Reihe des Tors bleibt der Puck stehen, wenn er von oben kommt – die zwei Steine darunter bremsen ihn.',
              'Um von oben zu kommen, muss der Puck erst nach links oben unter die drei Steine an der Decke.',
              'Die ersten drei Züge: rechts, hoch, links.'],
      erklaerung: 'Der Trick ist, den Puck links neben dem Tor zu parken: Er kommt von oben und wird von den zwei Steinen darunter gebremst. Weg: rechts, hoch, links, hoch, links, runter, rechts. Mina: „TOOOR! … Autsch. Schon wieder.“' },

    { nr: '018', titel: 'Party-Make-up', typ: 'auswahl', kekse: 15,
      intro: [{ wer: 'erzaehler', text: 'Zurück im Hotel Ela. Mina ist natürlich längst fertig – ihr Outfit slayt wie immer. Jetzt macht sie den Mädels Party-Make-up für die Weihnachtsfeier: Ela, YanYan, Kiki und Mara.' },
              { wer: 'mina', text: 'Make-up ist mein Jutsu.' },
              { wer: 'kiki', text: 'Verwandlungs-Jutsu, nur in hübsch.' },
              { wer: 'erzaehler', text: 'Jede bekommt einen Lippenstift und ein Party-Teil, alles verschieden. Danach rutscht Mina im Bad aus.' },
              { wer: 'mina', text: 'Autsch. Schon wieder. … Wer hatte nochmal was?' }],
      text: 'Lippenstifte: Rot, Lila, Nude, Glitzer. Party-Teile: Creolen, Haarreif, Lederjacke, Pailletten-Top. Minas Erinnerungsfetzen:\n• Kiki hat weder Rot noch Nude bekommen.\n• Wer Glitzer trägt, hat auch das Pailletten-Top.\n• Mara hat die Lederjacke, aber nicht Lila.\n• Ela hat keinen Haarreif.\n• Wer Rot trägt, hat die Creolen.\n• YanYan hat keinen Glitzer.\n• Kiki hat keinen Haarreif.\nWer trägt den Glitzer-Lippenstift?',
      optionen: ['Ela', 'YanYan', 'Kiki', 'Mara'],
      loesung: 2,
      tipps: ['Kiki hat Lila oder Glitzer. Fang dort an.',
              'Mara hat die Lederjacke, also weder Glitzer (Pailletten-Top) noch Rot (Creolen). Und Lila darf sie nicht. Was bleibt?',
              'Mara hat Nude. Hätte Kiki Lila, bräuchte sie ein Teil, das nicht Creolen, Pailletten-Top oder Lederjacke ist …'],
      erklaerung: 'Mara: Lederjacke, also nicht Glitzer, nicht Rot, nicht Lila → Nude. Kiki hat Lila oder Glitzer. Mit Lila bliebe ihr nur der Haarreif – verboten. Also Kiki: Glitzer und Pailletten-Top. Ela hat keinen Haarreif, also Rot und Creolen, YanYan Lila und Haarreif. Mina: „Alle slayen. Mein Werk ist vollbracht.“' }
  ],

  // ---------------------------------------------------------- MARA
  mara: [
    { nr: '019', titel: 'Bretter zerschlagen', typ: 'zahl', kekse: 10, einheit: 'Schläge',
      intro: [{ wer: 'mara', text: 'Kollege, Bretter kaputtmachen ist literally mein Ding.' }],
      text: 'Mara hat 1 Brett. Mit jedem Schlag zerbricht sie EIN Stück in ZWEI Stücke (immer nur ein Stück pro Schlag).\nWie viele Schläge braucht sie, bis sie 8 Stücke hat?',
      loesung: 7,
      tipps: ['Nach dem ersten Schlag hat sie 2 Stücke.',
              'Mit jedem Schlag kommt genau ein Stück dazu.',
              'Von 1 auf 8 Stücke …'],
      erklaerung: 'Jeder Schlag macht aus einem Stück zwei, es kommt also immer genau 1 Stück dazu. Von 1 auf 8 braucht sie 7 Schläge. Mara: „No cap, ich dachte 3.“' },

    { nr: '020', titel: 'Gordanas Kassenzettel', typ: 'zahl', kekse: 15, einheit: '€',
      intro: [{ wer: 'mara', mimik: 'denkt',    text: 'Mama … sus.' },
              { wer: 'gordana', mimik: 'schock', text: 'Ey … Katastrophe! Ich habe ALLES selbst gekauft! Hier, Kassenzettel!' }],
      text: 'Gordana hat für ihr Sarma 4 Sachen gekauft, zusammen 20 €.\n• Die Paprika kostet 2 €.\n• Der Kohl kostet doppelt so viel wie der Reis.\n• Das Hackfleisch kostet so viel wie Kohl und Reis zusammen.\nWie viel Euro hat das Hackfleisch gekostet?',
      loesung: 9,
      tipps: ['Ohne Paprika bleiben für Reis, Kohl und Hack 18 €.',
              'Der Reis ist ein Teil, der Kohl 2 Teile, das Hack 3 Teile. Wie viele Teile sind das zusammen?',
              '6 Teile = 18 €. Wie viel ist dann ein Teil?'],
      erklaerung: 'Reis 3 €, Kohl 6 €, Hack 9 €, Paprika 2 € = 20 €.',
      wichtig: 'Gordana kocht mit ihren eigenen Einkäufen – ihr Alibi ist bestätigt.' },

    { nr: '021', titel: 'Die schwere Kugel', typ: 'auswahl', kekse: 20,
      intro: [{ wer: 'gordana', text: 'Ich habe eine Weihnachtskugel mit Schokolade gefüllt, für dich, Mara. Aber welche?' }],
      text: '9 gleich aussehende Weihnachtskugeln. Eine ist schwerer (Schokolade!). Mit einer Balkenwaage kannst du immer zwei Gruppen vergleichen.\nWie oft musst du MINDESTENS wiegen, um die schwere Kugel sicher zu finden?',
      optionen: ['1', '2', '3', '4'],
      loesung: 1,
      tipps: ['Du musst nicht nur 2 Gruppen bilden. Was ist mit Kugeln, die neben der Waage liegen bleiben?',
              'Teil die 9 Kugeln in drei Gruppen zu je 3.',
              'Leg 3 links, 3 rechts, 3 bleiben liegen. Ist die Waage gerade, ist die schwere Kugel bei denen, die liegen geblieben sind.'],
      erklaerung: '1. Wiegen: 3 gegen 3 → du weißt, in welcher Dreiergruppe die schwere Kugel ist. 2. Wiegen: 1 gegen 1 aus dieser Gruppe → schwerer oder, bei Gleichstand, die dritte. 2 Mal reicht.' }
  ],

  // ---------------------------------------------------------- ALEX
  alex: [
    { nr: '022', titel: 'Die Rutschen-Schlange', typ: 'zahl', kekse: 10, einheit: 'Kinder',
      intro: [{ wer: 'alex', mimik: 'hyped', text: 'Ich werde König der Rätsel!' },
              { wer: 'kiki', text: 'Erst mal: Rutsche. Detektivassistenten-Training, LET’S GO!' }],
      text: 'Vor der Rutsche stehen Kinder in einer Reihe. Alex ist der 4. von vorne und der 6. von hinten.\nWie viele Kinder stehen in der Reihe?',
      loesung: 9,
      tipps: ['Mal es dir auf: 3 Kinder vor Alex.', 'Und hinter Alex stehen 5 Kinder.', '3 vor ihm + Alex + 5 hinter ihm.'],
      erklaerung: '3 + 1 + 5 = 9. Wer nur 4 + 6 = 10 rechnet, zählt Alex doppelt!' },

    { nr: '023', titel: 'Die Zahlenreihe', typ: 'zahl', kekse: 15,
      intro: [{ wer: 'erzaehler', text: 'Die Lehrerin schreibt eine Zahlenreihe an die Tafel. Alle grübeln. Alex nicht lange.' }],
      tafel: ['3, 6, 5, 10, 9, 18, ?'],
      text: 'Welche Zahl kommt als Nächstes?',
      loesung: 17,
      tipps: ['Schau, was von einer Zahl zur nächsten passiert.', 'Von 3 auf 6 wird verdoppelt. Und von 6 auf 5?', 'Immer abwechselnd: mal 2, dann minus 1.'],
      erklaerung: '×2, −1, ×2, −1, ×2, −1: 18 − 1 = 17.' },

    { nr: '024', titel: 'Die Schatzkarte', typ: 'gitter', kekse: 20,
      spalten: 'ABCDE', reihen: 5, loesung: 'E3',
      felder: { A1: '🚪', B2: '🪴', D1: '🛁', A5: '🍳', C5: '🧊', E3: '🛋️', B4: '📺', D4: '🐈', E5: '🛏️', C2: '🎄' },
      intro: [{ wer: 'erzaehler', text: 'Ela hat eine Katzenkamera, die nachts angeht, sobald sich etwas bewegt. Leider steht sie immer total wackelig. Heute Morgen ist sie weg! Alex malt eine Schatzkarte der Wohnung, wie ein echter Pirat.' }],
      text: 'Start: Wohnungstür 🚪 auf A1. Geh 3 Felder nach oben, dann 2 nach rechts, dann 1 nach unten, dann 2 nach rechts.\nTippe auf das Feld, wo der Schatz liegt.',
      tipps: ['Nach 3 Feldern nach oben bist du auf A4.', 'Dann 2 nach rechts: C4.', 'Von C4 eins runter ist C3. Jetzt noch 2 nach rechts.'],
      erklaerung: 'A1 → A4 → C4 → C3 → E3. Schatz gefunden!',
      wichtig: 'Die Katzenkamera ist heute Nacht umgekippt und unters Sofa gerollt.' }
  ],

  // ---------------------------------------------------------- SASCHA
  sascha: [
    { nr: '025', titel: 'Kabelsalat', typ: 'auswahl', kekse: 15,
      intro: [{ wer: 'erzaehler', text: 'Im Keller hängen fünf Kabel lose am Router.' },
              { wer: 'sascha', text: 'Okay, Leute, kein Stress. Ich mach IT.' }],
      text: 'Der Router hat fünf Buchsen nebeneinander: 1 Strom · 2 Internet · 3 WLAN · 4 Telefon · 5 Smart-Home. Die Kabel sind rot, blau, grün, gelb und weiß.\n• Gelb steckt ganz außen.\n• Zwischen Rot und Gelb ist genau eine Buchse.\n• Blau steckt nicht neben Rot, aber irgendwo links von Gelb.\n• Weiß steckt rechts von Grün, aber nicht direkt daneben.\nWelches Kabel gehört in die Internet-Buchse?',
      optionen: ['Rot', 'Blau', 'Grün', 'Gelb', 'Weiß'],
      loesung: 2,
      tipps: ['Wenn Blau links von Gelb sein muss, kann Gelb nicht in Buchse 1 stecken.',
              'Gelb in 5, Rot also in 3. Wohin kann Blau, wenn es nicht neben Rot darf?',
              'Blau in 1. Für Grün und Weiß bleiben 2 und 4.'],
      erklaerung: 'Gelb muss in 5 (Blau soll links davon sein), Rot also in 3. Blau darf nicht in 2 oder 4, also in 1. Grün und Weiß nehmen 2 und 4, Weiß rechts von Grün: Grün in 2 (Internet), Weiß in 4.' },

    { nr: '026', titel: 'Mit Vorteil würfeln', typ: 'zahl', kekse: 20, einheit: 'Würfe',
      intro: [{ wer: 'sascha', text: 'Mein Charakter hatte 47 Seiten Hintergrundgeschichte. Und VORTEIL auf Wahrnehmung.' }],
      text: '„Vorteil“ heißt: Sascha würfelt zwei Würfel und nimmt die HÖHERE Zahl. Um den Router zu reparieren, braucht er eine 6.\nZwei Würfel haben 6 × 6 = 36 mögliche Würfe. Bei wie vielen davon ist mindestens eine 6 dabei?',
      loesung: 11,
      tipps: ['Es ist nicht 12. Ein Wurf wird sonst doppelt gezählt.',
              'Erster Würfel 6: 6 Würfe. Zweiter Würfel 6: auch 6 Würfe. Welcher ist in beiden?',
              'Der Wurf 6 + 6 steckt in beiden Gruppen.'],
      erklaerung: '6 Würfe mit einer 6 auf dem ersten Würfel, 6 mit einer 6 auf dem zweiten – aber 6 + 6 zählt man sonst doppelt. Also 6 + 6 − 1 = 11 von 36. Ohne Vorteil wären es nur 6. Sascha: „Siehst du, deshalb dauert die Charaktererstellung so lang.“' },

    { nr: '027', titel: 'Die Smart-Home-PIN', typ: 'zahl', kekse: 15,
      loesung: ['1369'],
      intro: [{ wer: 'sascha', text: 'Das WLAN läuft wieder! Jetzt noch die Smart-Home-App. Die PIN hab ich mir – natürlich – als Rätsel notiert.' }],
      text: '„Meine PIN ist eine vierstellige Quadratzahl. Ihre Ziffern werden von links nach rechts immer größer.“\nWie lautet die PIN?',
      tipps: ['Vierstellige Quadratzahlen liegen zwischen 32² = 1024 und 99² = 9801.',
              'Wenn die Ziffern immer größer werden, ist die erste Ziffer klein – ziemlich sicher eine 1. Also zwischen 32² und 44².',
              'Geh 32², 33², … 44² durch. Nur eine passt.'],
      erklaerung: 'Unter allen vierstelligen Quadratzahlen hat nur 1369 = 37² streng aufsteigende Ziffern (1 < 3 < 6 < 9). Sascha: „Sicherer als jedes Passwort. Weil keiner das Rätsel lösen will.“' }
  ]
};

// ------------------------------------------------------------
//  BONUS – zählen nicht für die Quest, geben Extra-Kekse.
//  Für Hannah & Elisa (Saschas Kinder): ohne Lesen spielbar.
// ------------------------------------------------------------
SPIEL.bonusRaetsel = {
  sascha: [
    { nr: 'B1', titel: 'Kugeljagd', typ: 'tippen', modus: 'finden', kekse: 5, ohneTipps: true,
      hoehe: 260, hintergrund: '#2b3640',
      text: '👧👧 Tippt alle 7 Weihnachtskugeln an!',
      objekte: [
        { x: 12, y: 14, emoji: '🔴', richtig: true }, { x: 48, y: 10, emoji: '📦' }, { x: 84, y: 18, emoji: '🔵', richtig: true },
        { x: 30, y: 38, emoji: '🟡', richtig: true }, { x: 66, y: 36, emoji: '🔌' }, { x: 90, y: 50, emoji: '🟣', richtig: true },
        { x: 10, y: 62, emoji: '🟢', richtig: true }, { x: 45, y: 62, emoji: '📡' }, { x: 70, y: 70, emoji: '🔴', richtig: true },
        { x: 25, y: 88, emoji: '🧦' }, { x: 55, y: 90, emoji: '🟠', richtig: true }, { x: 88, y: 88, emoji: '📦' }
      ],
      erklaerung: 'Hannah und Elisa haben geholfen! +5 Kekse' },

    { nr: 'B2', titel: 'Sternenhimmel', typ: 'tippen', modus: 'finden', kekse: 5, ohneTipps: true, blinken: true,
      hoehe: 240, hintergrund: '#101a3a',
      text: '👧👧 Tippt alle Sterne an!',
      objekte: [
        { x: 15, y: 20, emoji: '⭐', richtig: true }, { x: 50, y: 15, emoji: '⭐', richtig: true }, { x: 85, y: 25, emoji: '⭐', richtig: true },
        { x: 30, y: 70, emoji: '⭐', richtig: true }, { x: 72, y: 75, emoji: '⭐', richtig: true }, { x: 50, y: 48, emoji: '🌙' }
      ],
      erklaerung: 'Hannah und Elisa haben geholfen! +5 Kekse' },

    { nr: 'B3', titel: 'Geschenke stapeln', typ: 'reihenfolge', kekse: 5, ohneTipps: true,
      text: '👧👧 Groß ➜ klein',
      elemente: [{ text: '🎁', groesse: 64 }, { text: '🎁', groesse: 44 }, { text: '🎁', groesse: 26 }],
      erklaerung: 'Hannah und Elisa haben geholfen! +5 Kekse' }
  ]
};
