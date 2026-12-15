// ============================================================
//  FINALE & ENDE – ENTWURF, Kiki gibt frei
//  ⚠️ Enthält die LÖSUNG des Falls. Nicht vor der Feier herumzeigen.
// ============================================================
window.SPIEL = window.SPIEL || {};

SPIEL.finale = {

  intro: [
    { wer: 'kiki', text: 'Leute. LEUTE. Alle mal herhören. Ich glaub, wir haben’s.' },
    { wer: 'kiki', text: 'Lest euch gegenseitig eure Hinweiskarten vor. Dann noch drei Fragen und wir sind durch.' },
    { wer: 'kiki', text: 'Falsche Antworten kosten Kekse. Aber chillt, ihr dürft nochmal.' }
  ],

  // Verdächtige für die Auswahl (Reihenfolge = Reihenfolge auf dem Bildschirm)
  verdaechtige: ['ela', 'gordana', 'mara', 'romano', 'bob', 'jatha', 'kiki', 'akira', 'luna', 'lani'],

  stufen: [
    {
      titel: 'Wo sind die Getränke?',
      bild: 'aufloesung_getraenke', // wird nach der richtigen Antwort gezeigt
      typ: 'auswahl',
      optionen: ['Bei Gordana im 1. OG', 'Im Keller beim Router', 'In Romanos Raucherzimmer', 'Ela hat gar keine gekauft'],
      loesung: 0,
      falsch: [{ wer: 'kiki', mimik: 'denkt', text: 'Hmm, nope. Was hat Gordana nochmal erzählt?' }],
      richtig: [
        { wer: 'gordana', mimik: 'schock', text: 'Ach du liebe Neune! Die Flaschen! Die stehen bei mir auf der Garage, direkt vorm Schlafzimmerfenster, schön kalt!' },
        { wer: 'ela',     text: 'Ich hab sie runtergebracht … und es komplett vergessen.' },
        { wer: 'kiki',    text: 'Vergessen ist nicht geklaut, Ela. Wir lieben dich trotzdem. Nächste Frage!' }
      ]
    },
    {
      titel: 'Wer war heute Nacht oben in der Wohnung?',
      bild: 'aufloesung_mara',
      typ: 'verdaechtige', anzahl: 1,
      loesung: ['mara'],
      falsch: [{ wer: 'kiki', mimik: 'denkt', text: 'Hmm, nope. Denkt an die quietschende Tür. Wann hat man die zuletzt gehört?' }],
      reaktionen: {
        romano: [{ wer: 'romano', text: 'Ich war wach, ja. PS5. Aber ich war oben im Dach, nicht in der Wohnung.' },
                 { wer: 'romano', text: 'Ich hab die ganze Nacht ein Open-World-Spiel gespielt. 94 Stunden Spielzeit insgesamt, davon allein zwölf nur Nebenquests.' },
                 { wer: 'romano', text: 'Und das Spannende an Open-World-Spielen ist ja, dass die Karte nur scheinbar offen ist. Eigentlich lenkt dich das Leveldesign ganz gezielt, mit Licht, mit Wegen, mit …' },
                 { wer: 'kiki',   text: 'Romano. Wir glauben dir. Ehrlich. Alle.' }],
        kiki:   [{ wer: 'kiki', mimik: 'mad', text: 'Ich?? Bitte. Ich hab Plätzchen gebacken, deshalb das Mehl an den Händen.' }],
        jatha:  [{ wer: 'jatha', mimik: 'sus', text: 'Bro, ich war kurz weg. Sidequest. Das hab ich doch gesagt.' }]
      },
      richtig: [
        { wer: 'mara', mimik: 'genervt', text: 'Okay, OKAY! Ich war um 23 Uhr oben.' },
        { wer: 'mara', mimik: 'genervt', text: 'Aber ich hab nur EINEN Keks genommen, Kollege. Einen! Das ist literally kein Verbrechen.' },
        { wer: 'kiki', text: 'Ein Keks. Okay, lassen wir durchgehen. Aber das ganze Festmahl? Never. Letzte Frage!' }
      ]
    },
    {
      titel: 'Wer hat das Festmahl? (Wähle ZWEI)',
      bild: 'aufloesung_bebos',
      typ: 'verdaechtige', anzahl: 2,
      loesung: ['akira', 'lani'],
      teilweise: [{ wer: 'kiki', mimik: 'denkt', text: 'Einer passt! Der andere … eher nicht. Geht nochmal alle Hinweise durch.' }],
      falsch: [{ wer: 'kiki', mimik: 'denkt', text: 'Nope, das passt nicht zu allen Hinweisen. Wie hoch war nochmal der Bewegungsmelder?' }],
      reaktionen: {
        ela:     [{ wer: 'ela', mimik: 'schock', text: 'Ich hab die Getränke vergessen, ja. Aber doch nicht mein eigenes Festmahl!' }],
        gordana: [{ wer: 'gordana', mimik: 'schock', text: 'Ich koche mit MEINE Einkäufe! Hier, Kassenzettel! Ey … Katastrophe!' }],
        mara:    [{ wer: 'mara', mimik: 'genervt', text: 'Kollege, ich hab doch schon gestanden. EIN Keks!' }],
        romano:  [{ wer: 'romano', text: 'Ich war die ganze Nacht an der PS5. Das kann ich dir in elf Punkten erklären.' },
                  { wer: 'romano', text: 'Punkt eins: Ich hatte den Controller in der Hand. Beide Hände. Die ganze Zeit. Mit einem Controller in der Hand isst man kein Festmahl.' },
                  { wer: 'romano', text: 'Punkt zwei: Der Controller-Akku hält ungefähr sechs Stunden, ich hab ihn genau einmal geladen, um halb drei, mit dem langen Kabel, das ich übrigens extra …' },
                  { wer: 'kiki',   text: 'Romano. Danke. Wirklich.' }],
        bob:     [{ wer: 'bob', mimik: 'mad', text: 'Ich bin Arzt. Ich esse nachts keine Festmahle. Und ich heiße nicht Bob.' },
                  { wer: 'bob', text: 'Aber kennt ihr den? Kommt ein Mann in ein Restaurant und—' },
                  { wer: 'kiki', mimik: 'mad', text: 'Nope. Marcel. Nope.' }],
        jatha:   [{ wer: 'jatha', mimik: 'sus', text: 'Ich war kurz weg! Sidequest!' }],
        kiki:    [{ wer: 'kiki', mimik: 'mad', text: 'Das Mehl war von den Plätzchen! Ich schwör!' }],
        luna:    [{ wer: 'erzaehler', text: 'Luna guckt dich empört an. Ihr Fell ist noch ganz nass.' }]
      },
      richtig: [
        { wer: 'kiki', text: 'Es waren die Bebos! Lani ist flink auf den Kühlschrank gesprungen und hat die Tür aufgehebelt …' },
        { wer: 'kiki', text: '… und Akira hat sie mit seinem fetten Arsch aufgedrückt!' },
        { wer: 'kiki', text: 'Dann ist etwas runtergefallen, Akira bekam Panik und hat alles weggeschleppt.' },
        { wer: 'kiki', text: 'Und Luna? Saß die ganze Zeit mit ihrer Feder in der Badewanne. Komplett unschuldig, die Süße.' }
      ]
    }
  ],

  // ----------------------------------------------------------
  //  KEKSDOSE – nach dem Finale zahlen alle ihre Kekse ein.
  //  Die Gruppe zählt laut zusammen und tippt die Summe auf jedem Handy ein.
  //  ⚠️ Annahme: Mindestens 25 Kekse pro Person für das gute Ende.
  // ----------------------------------------------------------
  keksdose: {
    proPerson: 25,
    standardSpieler: 9,
    intro: [
      { wer: 'kiki', text: 'Moment. Akira sitzt da unten und zittert. Armes Baby. So kommt der nie raus.' },
      { wer: 'kiki', text: 'Plan: Wir locken ihn mit Keksen. Alle zahlen ihre Kekse in die große Keksdose ein.' },
      { wer: 'kiki', text: 'Zählt zusammen, wie viele Kekse ihr ALLE habt, und tippt die Summe ein.' }
    ]
  },

  // Gutes Ende: genug Kekse in der Dose
  aufloesungGut: [
    { wer: 'kiki',      text: 'Dann schauen wir mal … unter die zweite Couch.' },
    { wer: 'erzaehler', text: 'Unter der Couch sitzt Akira. Zitternd. Auf dem kompletten Festmahl.' },
    { wer: 'ela', mimik: 'schock',       text: 'AKIRA!' },
    { wer: 'erzaehler', text: 'Die Keksdose klappert …', umklappen: true }, // danach wackelt das Akira-Bild und klappt zum Endbild um
    { wer: 'erzaehler', text: 'Akira hebt den Kopf … und kommt ganz langsam herausgekrochen.' },
    { wer: 'erzaehler', text: 'Lani putzt sich ganz unschuldig die Pfote. Luna kommt nass aus dem Bad, mit ihrer Feder.' },
    { wer: 'gordana',   text: 'Ey … Katastrophe. Aber Essen ist noch gut! Kommt, wir essen!' },
    { wer: 'kiki',      text: 'Fall gelöst, Festmahl gerettet! Frohe Weihnachten, Baby Mafia!' }
  ],

  // Schlechtes Ende: zu wenig Kekse
  aufloesungSchlecht: [
    { wer: 'kiki',      text: 'Dann schauen wir mal … unter die zweite Couch.' },
    { wer: 'erzaehler', text: 'Unter der Couch sitzt Akira. Zitternd. Auf dem kompletten Festmahl.' },
    { wer: 'erzaehler', text: 'Die Keksdose klappert. Ein bisschen.', umklappen: true }, // danach wackelt das Akira-Bild und klappt zum Endbild um
    { wer: 'erzaehler', text: 'Akira schnuppert … und dreht sich weg.' },
    { wer: 'erzaehler', text: 'Er rollt sich auf der Gans zusammen und schläft ein.' },
    { wer: 'ela',       text: 'Er rückt es nicht raus. Das Festmahl ist verloren.' },
    { wer: 'gordana', mimik: 'schock',   text: 'Ey … Katastrophe. KATASTROPHE!' },
    { wer: 'gordana',   text: 'Gut. Ich rufe Pizza.' },
    { wer: 'kiki',      text: 'Fall gelöst … Festmahl nicht. Aber hey: Pizza mit der Baby Mafia ist auch Weihnachten.' }
  ]
};

// ------------------------------------------------------------
//  Persönliche Nachrichten von Kiki – von Kiki freigegeben am 28.11.2026
// ------------------------------------------------------------
SPIEL.nachrichten = {
  ela:    'Chefin, ohne dich gäb\'s keine Baby Mafia und kein geiles Essen. Danke, dass dein Kühlschrank immer voll ist und ich praktisch bei dir wohne. Frohe Weihnachten! ❤',
  bob:    '', // verschlüsselt, siehe SPIEL.geheimNachricht unten
  romano: 'Danke für jede interessante Unterhaltung, mit dir wird\'s nie langweilig. Gönn dir mal \'ne Pause! Und eine Frage hab ich noch: Wenn Ela und du mal heiratet, heißt du dann Romano Martic? Frohe Weihnachten!',
  jatha:  'Bro, du bist ständig in irgendeiner Sidequest, aber wenn\'s drauf ankommt, bist du da. Danke dafür. Frohe Weihnachten, und komm heil von der nächsten Sidequest zurück!',
  yanyan: 'Du bist meine Bossbitch, stark, klug und hast ein riesiges Herz. Ich bin froh, dass ich dich hab. Frohe Weihnachten!',
  mina:   'Ich bin so froh, dass du heil angekommen bist, ganz ohne Unfall auf der Hinfahrt. 😄 Auf dass du nächstes Jahr jemand Tolles kennenlernst! Frohe Weihnachten!',
  mara:   'Kollege! Ich hab dich lieb, so wie du bist, direkt und mit ordentlich Bums. Auf dass du deine Berufung noch findest. :3 Frohe Weihnachten!',
  alex:   'Na, kleiner Rätselmeister? Ich hoffe, das Rätseln hat dir gefallen. Falls ja, hab ich noch ein kleines Geschenk für dich … 🎄',
  sascha: 'Sascha, du bist ein super Kerl! Danke, dass du mich in diese Group of Friends eingeladen hast, in der jeder jedem uneigennützig hilft. Ich wünsch dir alles Gute und ganz viel Familienzeit, und hoffentlich sehen wir uns bald wieder bei DnD. 🎲 Frohe Weihnachten!'
};

// Nachrichten mit Passwort (Teo, 15.12.): Der Text ist verschlüsselt (PBKDF2 + AES-GCM),
// das Passwort steht nirgends im Code. Eingabe als Datum TT.MM.JJJJ, Punkte kommen automatisch.
// Neu verschlüsseln: Claude fragen (das Passwort kennt Kiki).
SPIEL.geheimNachricht = {
  bob: {
    frage: 'Nur für Marcel 🔒 Der Tag unserer Verlobung:',
    falsch: 'Ich weiß, dass du nicht Marcel bist. Aber ich wünsch dir trotzdem frohe Weihnachten! 🎄❤',
    iter: 600000, salt: 'Vx/VF3y3ComsiruXI4yGIg==', iv: 'vHt0kf1nwL1fSKpg',
    daten: 'sVY4yGHdCgMQDlZx4mxgZE//cXUDAtYSmyQLnDzmXecNg5YTAX68lHtzu+8IIt38Swe6kgoZtdVSp5VJTGdFTm53NyOIgKHYZJ/mHeadmH1oCQFgPNJ4P1cfBxqs/2iYdNcVTseYwMIe'
  }
};
