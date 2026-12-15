// ============================================================
//  DIALOGE – ENTWURF, Kiki gibt frei
//  Jede Zeile: { wer: 'kiki', text: '…' }
//  wer: eine Figuren-ID (ela, bob, …), ein NPC (kiki, gordana, akira, luna, lani),
//       'spieler' (= die gewählte Figur) oder 'erzaehler' (ohne Bild).
//  {name} wird durch den Namen der gewählten Figur ersetzt.
// ============================================================
window.SPIEL = window.SPIEL || {};

SPIEL.dialoge = {

  prolog: [
    { wer: 'erzaehler', text: 'Weihnachten. Die Baby Mafia feiert im Hotel Ela.' },
    { wer: 'ela',       text: 'Ich hab ein bisschen eingekauft. Nur das Nötigste!' },
    { wer: 'erzaehler', text: 'Ela hat für ungefähr vierzig Leute eingekauft. Es sind zehn.' },
    { wer: 'erzaehler', text: 'Doch am nächsten Morgen …' },
    { wer: 'ela', mimik: 'schock',       text: 'Ey … der Kühlschrank ist LEER?! Das ganze Festmahl ist im Arsch!' },
    { wer: 'gordana', mimik: 'schock',   text: 'Ey … Katastrophe. KATASTROPHE!' },
    { wer: 'kiki',      text: 'Okay. Ganz ruhig. Ich hol meinen Detektivhut. Der steht mir eh mega.' },
    { wer: 'kiki',      text: 'Jeder ermittelt auf eigene Faust. Bringt mir Hinweise, dann lösen wir das zusammen. Easy.' },
    { wer: 'kiki', mimik: 'denkt',      text: 'Also … wer bist du heute?' }
  ],

  // Kiki im Haus antippen
  // Mehrere Varianten – Kiki sagt sie der Reihe nach, damit es nicht langweilig wird
  kikiVorQuest: [
    [{ wer: 'kiki', text: '{name}, dein Fall wartet! Tipp im Haus aufs gelbe Ausrufezeichen und go.' }],
    [{ wer: 'kiki', text: 'Du stehst ja immer noch hier rum, {name}. Das Ausrufezeichen wartet. Husch.' }],
    [{ wer: 'kiki', text: 'Ich lieb dich, {name}, aber der Fall löst sich nicht von alleine. Gelbes Ausrufezeichen!' }],
    [{ wer: 'kiki', text: 'Small Talk später, Rätsel jetzt. Du schaffst das, {name}.' }],
    [{ wer: 'kiki', text: 'Psst, {name}. Wenn du schon rumläufst: Frag die anderen im Haus aus. Manche wissen mehr, als sie denken.' }]
  ],
  kikiNachQuest: [
    [{ wer: 'kiki', text: 'Okay, stark, {name}! Jetzt quatscht miteinander und vergleicht eure Hinweiskarten.' },
     { wer: 'kiki', text: 'Wenn alle durch sind: unten auf „Zum Finale“. Ich warte. Mit Keksen.' }],
    [{ wer: 'kiki', text: 'Na, alle Hinweise beisammen? Lies deine Karte den anderen vor, {name}.' },
     { wer: 'kiki', text: 'Und wenn ihr so weit seid: „Zum Finale“. Ich bin bereit. Glaub ich.' }],
    [{ wer: 'kiki', text: 'Du schon wieder, {name}! Hast du die anderen im Haus schon ausgequetscht?' },
     { wer: 'kiki', text: 'Finale geht los, sobald alle fertig sind. Kein Stress.' }],
    [{ wer: 'kiki', text: 'Ich hab so ein Gefühl, wer’s war. Aber ich sag nix. Detektiv-Ehrenwort.' },
     { wer: 'kiki', text: 'Bereit fürs Finale?' }]
  ],

  // Sätze, wenn man NPCs im Haus antippt (werden der Reihe nach gesagt)
  npc: {
    gordana: [
      [{ wer: 'gordana', mimik: 'schock', text: 'Ach du liebe Neune! Kühlschrank leer? Ey … Katastrophe!' }],
      [{ wer: 'gordana', text: 'Ela hat gestern ganz viele Flaschen zu mir runtergebracht. Zum Kaltstellen, sagt sie.' },
       { wer: 'gordana', text: 'Dann ist sie wieder hoch. Und nie wieder gekommen.' }],
      [{ wer: 'gordana', text: 'Ich rauche nur eine. Vielleicht zwei. Nicht verraten!' }]
    ],
    akira: [
      [{ wer: 'erzaehler', text: 'Akira guckt dich mit riesigen Augen an und versteckt sich hinter dem Sofa.' }],
      [{ wer: 'erzaehler', text: 'Akira ist der Dickste der Bebos. Groß, schwer und ein ziemlicher Schisser.' }]
    ],
    lani: [
      [{ wer: 'erzaehler', text: 'Lani rennt dreimal durchs Zimmer, springt aufs Regal und wieder runter. Wie ein Ninja.' }],
      [{ wer: 'erzaehler', text: 'Lani jagt ihren eigenen Schwanz. Sie gewinnt nicht.' }]
    ],
    luna: [
      [{ wer: 'erzaehler', text: 'Luna ist unglaublich flauschig. Und ein bisschen … feucht?' }],
      [{ wer: 'erzaehler', text: 'Luna trägt stolz eine Feder herum.' }]
    ],

    // ---- Verdächtige, die im Haus herumlungern (wer wo: data/karte.js → gaeste) ----
    // Mischung aus Belanglosem und kleinen Hinweisen. Nie die Lösung verraten!
    ela: [
      [{ wer: 'ela', text: 'Ey, ich hab für zehn Leute eingekauft. Vierzig Portionen. Nennt sich Sicherheitspuffer.' }],
      [{ wer: 'ela', text: 'Die Getränke … die hab ich irgendwo hingebracht. Ganz sicher. Nur wohin?' }],
      [{ wer: 'ela', text: 'Akira wollte heute Morgen gar nichts frühstücken. Das ist ihm noch NIE passiert.' }]
    ],
    bob: [
      [{ wer: 'bob', text: 'Marcel, verdammt. Nicht Bob. Nur so am Rande.' }],
      [{ wer: 'bob', text: 'Wenn ein Mensch das ganze Festmahl gegessen hätte, läge der jetzt flach. Liegt hier wer flach? Eben.' }],
      [{ wer: 'bob', text: 'Kennst du den? Kommt ein Pinguin in eine Apotheke und—' },
       { wer: 'bob', text: '… ach, lassen wir das. Kiki guckt schon.' }]
    ],
    romano: [
      [{ wer: 'romano', text: 'Optisch gesehen ist Dunkelheit ja nur die Abwesenheit von Licht. Was viele nicht wissen: Das Auge braucht …' },
       { wer: 'romano', text: '… wo war ich? Ach ja. So gegen drei hab ich unten was poltern hören. Ganz kurz. Dann war wieder Ruhe.' }],
      [{ wer: 'romano', text: 'Brauchst du eine Brille? Du kneifst die Augen so zusammen.' }],
      [{ wer: 'romano', text: 'Ich war die ganze Nacht oben. PS5. Die Treppe runter hätte ich gehört, die Tür quietscht ja wie ein schlecht kalibrierter Lautsprecher.' }]
    ],
    jatha: [
      [{ wer: 'jatha', text: 'Bro, ich war nur kurz weg. Ganz kurz. Sidequest.' }],
      [{ wer: 'jatha', text: 'Lowkey weird: Oben auf dem Kühlschrank liegen Bebo-Haare. GANZ oben.' }],
      [{ wer: 'jatha', text: 'Hast du kurz ’nen Zehner? … Für einen Freund.' }]
    ],
    yanyan: [
      [{ wer: 'yanyan', text: 'Ich hab nur kurz ein paar Termine sortiert. Alle. Bis 2027.' }],
      [{ wer: 'yanyan', text: 'Die Treppenhaustür quietscht wirklich bei JEDEM. Hab ich extra ausprobiert.' }],
      [{ wer: 'yanyan', text: 'Ist es nur mir aufgefallen, oder riecht Luna heute nach Badeschaum?' }]
    ],
    mina: [
      [{ wer: 'mina', text: 'Autsch, mein Arsch. Treppengeländer. Schon wieder.' }],
      [{ wer: 'mina', text: 'Lani ist heute Morgen wie ein Blitz an mir vorbei. Die war richtig aufgedreht.' }],
      [{ wer: 'mina', text: 'Dein Outfit ist … mutig. Das ist ein Kompliment. Glaub ich.' }]
    ],
    mara: [
      [{ wer: 'mara', text: 'Mama kocht schon wieder für eine ganze Armee, Kollege.' }],
      [{ wer: 'mara', text: 'Kollege, ich hab NICHTS geklaut. … Fast nichts. Okay, das zählt nicht.' }],
      [{ wer: 'mara', text: 'Gestern Abend stand der Küchenstuhl noch ganz normal, Kollege. Ich schwör.' }]
    ],
    alex: [
      [{ wer: 'alex', text: 'Ich bin Kikis Detektivassistent! Offiziell!' }],
      [{ wer: 'alex', text: 'Lani ist sooo schnell. Wenn die rennt, hört man nur tapp-tapp-tapp!' }],
      [{ wer: 'alex', text: 'Erst werde ich König der Rätsel. Dann König der Piraten.' }]
    ],
    sascha: [
      [{ wer: 'sascha', text: 'Möchtest du einen Charakter erstellen? Dauert nur kurz. Drei Stunden.' }],
      [{ wer: 'sascha', text: 'Den Bewegungsmelder in der Küche hab ich selbst eingebaut. Der reagiert erst ab einem Meter. Damit die Bebos nicht ständig das Licht anmachen.' }],
      [{ wer: 'sascha', text: 'Das WLAN ist im Arsch. Ich hab eine Theorie. Sie hat mit Bebos und Kabeln zu tun.' }]
    ]
  },

  // Sascha: der Charakter-Editor (Running Gag)
  editor: {
    titel: 'Charakter-Editor',
    optionen: [
      { name: 'Haarfarbe',        werte: ['Braun', 'Dunkelbraun', 'Mittelbraun', 'Braun (2)', 'Fast Braun'] },
      { name: 'Bartlänge',        werte: ['3 mm', '3,5 mm', '4 mm', 'Episch'] },
      { name: 'Augenbrauen',      werte: ['Neutral', 'Skeptisch', 'Sehr skeptisch'] },
      { name: 'Klasse',           werte: ['Barde', 'Magier', 'Paladin', 'Admin'] },
      { name: 'Volk',             werte: ['Mensch', 'Zwerg', 'Halbelf', 'Viertel-Elf'] },
      { name: 'Gesinnung',        werte: ['Rechtschaffen gut', 'Chaotisch neutral', 'Hat Kinder'] },
      { name: 'Lieblingswürfel',  werte: ['W20', 'W12', 'W6 (rot)', 'W6 (rot, aber anders)'] },
      { name: 'Stimme',           werte: ['Tief', 'Mittel', 'Morgens'] },
      { name: 'Socken',           werte: ['Ja', 'Nein', 'Weihnachtlich'] },
      { name: 'Hintergrund',      werte: ['Waise', 'Adliger', 'IT-Support', 'Kommt noch'] },
      { name: 'Ohrläppchen',      werte: ['Frei', 'Angewachsen', 'Unklar'] },
      { name: 'Schatten',         werte: ['Normal', 'Dramatisch'] }
    ],
    nochNicht: [
      { wer: 'sascha', text: 'Moment, das ist noch nicht perfekt.' },
      { wer: 'sascha', text: 'Die Ohrläppchen stimmen noch nicht ganz.' },
      { wer: 'sascha', text: 'Nur noch ein paar Feinheiten …' }
    ],
    ende: [
      { wer: 'kiki',   text: 'Sascha.' },
      { wer: 'sascha', text: 'Fast fertig!' },
      { wer: 'kiki',   text: 'Wir spielen das eh nie.' },
      { wer: 'sascha', text: '…' }
    ],
    nachWieVielen: 10
  },

  hilfe: [
    'Tippe im Haus irgendwo hin – deine Figur läuft dorthin.',
    'Tippe Personen und die Bebos (Katzen) an, um mit ihnen zu reden.',
    'Das gelbe Ausrufezeichen zeigt, wo dein Fall beginnt.',
    'Rätsel lösen gibt 🍪. Tipps und falsche Antworten kosten 🍪.',
    'Am Ende deiner Quest bekommst du eine Hinweiskarte. Lies sie im Finale den anderen vor!',
    'Das Finale löst ihr gemeinsam: Redet miteinander!'
  ]
};
