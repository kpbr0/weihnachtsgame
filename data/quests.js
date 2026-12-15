// ============================================================
//  QUESTS – ENTWURF, Kiki gibt frei
//  Pro Figur: wo die Quest startet (ort → data/karte.js), wie die Szene aussieht,
//  Dialog vorher (intro), Dialog nachher (outro) und die Hinweiskarte.
//  Die Rätsel selbst stehen in data/raetsel.js.
// ============================================================
window.SPIEL = window.SPIEL || {};

SPIEL.quests = {

  ela: {
    ort: 'kueche', ortName: 'Küche & Einkaufszentrum',
    szene: { farbe: '#f3d9b0', deko: '🧾🥒🛒🧊' },
    intro: [
      { wer: 'ela',       text: 'Okay. Küche. Mein Revier.' },
      { wer: 'kiki',      text: 'Was steht auf dem Kassenzettel?' },
      { wer: 'ela',       text: 'Nur das Nötigste.' },
      { wer: 'erzaehler', text: 'Der Kassenzettel ist 2,40 Meter lang.' },
      { wer: 'kiki',      text: 'Ey. Katastrophe.' }
    ],
    outro: [
      { wer: 'ela',  text: 'Moment mal … schau dir den Kühlschrankgriff an!' },
      { wer: 'kiki', text: 'Zerkratzt. Aber nur ganz oben.' },
      { wer: 'ela',  text: 'Wer fasst denn da oben an?' }
    ],
    hinweis: { titel: 'Der Kühlschrankgriff', text: 'Der Kühlschrankgriff ist ganz OBEN zerkratzt.' }
  },

  bob: {
    ort: 'haustuer', ortName: 'Arztpraxis',
    szene: { farbe: '#d6e8f0', deko: '🩺💊📋🩻' },
    intro: [
      { wer: 'kiki',      text: 'bobbi, du bist doch Arzt. Stell mal ne Diagnose.' },
      { wer: 'bob', mimik: 'mad',       text: 'Ich heiße nicht Bob.' },
      { wer: 'kiki',      text: 'Doch.' },
      { wer: 'erzaehler', text: 'Aus dem Wartezimmer: „Herr Bob, bitte ins Behandlungszimmer!“' },
      { wer: 'bob',       text: 'Okay, kennt ihr den? Steht eine Frau vor einer Parklücke und—' },
      { wer: 'kiki', mimik: 'mad',      text: 'MARCEL. Nein.' }
    ],
    outro: [
      { wer: 'bob',  text: 'Meine Diagnose: Hier hat niemand etwas gegessen. Keine Krümel, keine Soße, nichts.' },
      { wer: 'bob',  text: 'Das Festmahl ist nicht aufgegessen. Es ist einfach nur … weg.' },
      { wer: 'bob',  text: 'Wisst ihr übrigens, wie ich Romano gestern beim Kartenspiel fertiggemacht hab? ZERSTÖRT hab ich ihn. Und dann hab ich gesagt: typisch—' },
      { wer: 'kiki', mimik: 'mad', text: 'kein falsches Wort bobbi.' },
      { wer: 'erzaehler', text: 'Bob schaut auf den Boden. Seine Unterlippe zittert.' },
      { wer: 'kiki', text: 'Na toll. Jetzt weint er.' },
      { wer: 'kiki', text: 'Marcel, neeein! Neeein, das war doch nicht so gemeint! Nur ein bisschen.' },
      { wer: 'bob',  text: '… Marcel. Sie hat Marcel gesagt.' }
    ],
    hinweis: { titel: 'Die Diagnose', text: 'Niemand hat etwas gegessen. Das Festmahl ist nicht aufgegessen – es ist einfach nur WEG.' }
  },

  romano: {
    ort: 'dach', ortName: 'Optikerladen & Dachgeschoss',
    szene: { farbe: '#d9e4cf', deko: '👓🔍🎮🚬' },
    intro: [
      { wer: 'romano',    text: 'Also. Um das mal kurz einzuordnen.' },
      { wer: 'romano',    text: 'Optisch betrachtet ist ein Kühlschrank erst mal ein dunkler Kasten. Das Licht geht nur an, wenn die Tür offen ist. Ein kleiner Druckschalter an der Dichtung.' },
      { wer: 'romano',    text: 'Heißt: Wer nachts den Kühlschrank aufmacht, wird für einen Moment hell angestrahlt. Danach braucht das Auge bis zu 20 Minuten, bis es im Dunkeln wieder richtig sieht.' },
      { wer: 'romano',    text: 'Die Stäbchen in der Netzhaut, die fürs Nachtsehen zuständig sind, müssen nämlich erst ihren Sehfarbstoff wieder aufbauen. Rhodopsin. Das zerfällt bei Licht, und dann …' },
      { wer: 'romano',    text: '… und DAS bringt mich zu meinem dritten Punkt. Von elf. Die Geschichte der Kühlschrankbeleuchtung beginnt nämlich in den 1930ern mit …' },
      { wer: 'erzaehler', text: 'Die Bebos haben den Raum verlassen.' },
      { wer: 'erzaehler', text: 'Gordana auch.' },
      { wer: 'kiki',      text: 'Romano. Rätsel. Bitte.' }
    ],
    outro: [
      { wer: 'romano', text: 'Ich habe mir das Wohnzimmer mit der Lupe angesehen.' },
      { wer: 'romano', text: 'Unten an der zweiten Couch, nicht die mit der Katzenkamera, sind frische Kratzer. In Kniehöhe.' },
      { wer: 'romano', text: 'Das erinnert mich übrigens an eine Geschichte von 2014. Da kam ein Kunde in den Laden und schwor, seine Brille sei gestohlen worden.' },
      { wer: 'romano', text: 'Wir haben eine Stunde lang alles abgesucht. Unter der Theke, im Lager, sogar im Müll.' },
      { wer: 'romano', text: 'Und wisst ihr, wo sie war? Auf seinem Kopf. Das passiert übrigens viel öfter, als man denkt, vor allem bei Gleitsichtbrillen, weil man die zum Lesen hochschiebt und dann …' },
      { wer: 'kiki',   text: 'Danke, Romano!' }
    ],
    hinweis: { titel: 'Unter der Lupe', text: 'Frische Kratzer unten an der zweiten Couch im Wohnzimmer (nicht die mit der Katzenkamera) – in Kniehöhe.' }
  },

  jatha: {
    ort: 'haustuer', ortName: 'Labor & Flughafen',
    szene: { farbe: '#e2e0f2', deko: '🧪⚗️✈️🧳' },
    intro: [
      { wer: 'kiki',  text: 'Jatha, wo warst du gestern Abend?' },
      { wer: 'jatha', text: 'Kurz weg. Sidequest. Ganz normal.' },
      { wer: 'kiki',  text: 'Was für eine Sidequest?' },
      { wer: 'jatha', text: 'Bro, okay, also da war dieser Typ am Flughafen und—' },
      { wer: 'kiki', mimik: 'mad',  text: 'Jatha. Bleib bei mir. Hier. Jetzt.' }
    ],
    outro: [
      { wer: 'jatha', mimik: 'sus', text: 'Ergebnis der Analyse: Das sind zwei verschiedene Spuren.' },
      { wer: 'jatha', mimik: 'sus', text: 'No cap. Zwei.' },
      { wer: 'kiki',  text: 'Danke, Bro. Und jetzt bleib bitte EINMAL hier.' },
      { wer: 'jatha', text: 'Klar. Ich muss nur ganz kurz—' },
      { wer: 'kiki', mimik: 'mad',  text: 'JATHA.' }
    ],
    hinweis: { titel: 'Die Analyse', text: 'Es gibt zwei verschiedene Spuren.' }
  },

  yanyan: {
    ort: 'haustuer', ortName: 'Büro',
    szene: { farbe: '#ece3d2', deko: '📅🪆💼☕' },
    intro: [
      { wer: 'kiki',   text: 'YanYan, du bist die Kompetenteste von uns allen.' },
      { wer: 'yanyan', text: 'Ach was. Ich mach doch nur ein bisschen Büro.' },
      { wer: 'kiki',   text: 'Du hältst quasi die ganze Firma zusammen.' },
      { wer: 'yanyan', text: 'Ich sortiere Termine.' },
      { wer: 'kiki',   text: 'Du bist eine Bossbitch, YanYan. Akzeptier es.' }
    ],
    outro: [
      { wer: 'yanyan', text: 'Ich habe alle Aussagen nach Uhrzeit sortiert.' },
      { wer: 'yanyan', text: 'Die Treppenhaustür quietscht furchtbar laut. Nach Mitternacht hat sie niemand mehr gehört.' },
      { wer: 'kiki',   text: 'Siehst du? Queen.' },
      { wer: 'yanyan', text: 'Das war doch nichts.' }
    ],
    hinweis: { titel: 'Die quietschende Tür', text: 'Die Treppenhaustür quietscht laut. Nach Mitternacht hat sie niemand mehr gehört.' }
  },

  mina: {
    ort: 'haustuer', ortName: 'Eishockey-Stadion',
    szene: { farbe: '#d8ecf5', deko: '🏒🥅🧊💄' },
    intro: [
      { wer: 'mina',      text: 'Auf geht\'s! Wer nicht hüpft, der ist kein Fan!' },
      { wer: 'erzaehler', text: 'Mina stößt sich das Knie an der Bande.' },
      { wer: 'mina',      text: 'Autsch. Schon wieder.' },
      { wer: 'mina',      text: 'Egal. Mein Eyeliner sitzt. Mich hält heute nichts auf.' }
    ],
    outro: [
      { wer: 'mina',      text: 'Zurück im Hotel Ela wollte ich mir nur kurz die Hände waschen …' },
      { wer: 'mina',      text: 'Die Badewanne ist nass. Und da schwimmt eine Feder drin.' },
      { wer: 'erzaehler', text: 'Mina rutscht auf dem nassen Boden aus.' },
      { wer: 'mina',      text: 'Autsch. Schon wieder.' }
    ],
    hinweis: { titel: 'Die Badewanne', text: 'Die Badewanne ist nass – und eine Feder schwimmt darin.' }
  },

  mara: {
    ort: 'gordana', ortName: 'Dojo & Gordanas Wohnung',
    szene: { farbe: '#f2dcd2', deko: '🥋🍲🧾🚬' },
    intro: [
      { wer: 'gordana', text: 'Mara! Du schon wieder hier!' },
      { wer: 'mara', mimik: 'genervt',    text: 'Mama, Kollege, ich wohn hier halb.' },
      { wer: 'gordana', mimik: 'schock', text: 'Ach du liebe Neune. Hier sieht schon wieder aus, als wäre Bombe geplatzt!' },
      { wer: 'gordana', text: 'Ich koche für alle. Mit MEINE Einkäufe! Hier, Kassenzettel!' },
      { wer: 'mara', mimik: 'denkt',    text: 'Kollege, lowkey riecht das hier echt nach Festmahl …' }
    ],
    outro: [
      { wer: 'mara', text: 'Mama hat echt alles selbst gekauft. Steht alles auf dem Zettel.' },
      { wer: 'mara', text: 'Aber oben in Elas Küche ist ein Stuhl umgekippt.' },
      { wer: 'mara', mimik: 'denkt', text: 'Als wäre da was richtig Schweres runtergesprungen.' },
      { wer: 'mara', mimik: 'denkt', text: 'Ich war das nicht, Kollege. Glaub ich. Nein. Sicher nicht.' }
    ],
    hinweis: { titel: 'Der umgekippte Stuhl', text: 'In Elas Küche ist ein Stuhl umgekippt. Etwas SCHWERES ist da runtergesprungen.' }
  },

  alex: {
    ort: 'haustuer', ortName: 'Schule & Spielplatz',
    szene: { farbe: '#f5ecc0', deko: '🏫🛝📚🏴‍☠️' },
    intro: [
      { wer: 'alex', mimik: 'hyped', text: 'Ich werde König der Rätsel!' },
      { wer: 'kiki', text: 'Na klar wirst du das! Du bist mein Detektivassistent. LET’S GO!' },
      { wer: 'alex', mimik: 'hyped', text: 'Ich überspringe doch auch die 3. Klasse. Kann ich die Rätsel auch überspringen?' },
      { wer: 'kiki', text: 'Hahaha, netter Versuch, Assistent!' }
    ],
    outro: [
      { wer: 'erzaehler', text: 'Alex spielt die Aufnahme der Katzenkamera ab. Man sieht nur Decke, dann Wackeln, dann das Sofa von unten.' },
      { wer: 'alex', mimik: 'hyped', text: 'Aber hör mal den Ton: Tapp-tapp-tapp-tapp-tapp! Das war voll schnell!' },
      { wer: 'kiki', text: 'ALEX! Bester Detektivassistent der Welt! High five!' }
    ],
    hinweis: { titel: 'Die Katzenkamera', text: 'Die Katzenkamera ist heute Nacht umgekippt – im Video sieht man nur die Decke, aber man hört ganz schnelles Tapsen.' }
  },

  sascha: {
    ort: 'keller', ortName: 'Keller – Serverraum',
    szene: { farbe: '#d5d9de', deko: '📡🔌🎲💾' },
    intro: [
      { wer: 'sascha', text: 'Kein WLAN heißt: keine Smart-Home-Daten. Kriegen wir hin.' },
      { wer: 'sascha', text: 'Hannah und Elisa helfen mir!' },
      { wer: 'kiki',   text: 'Bitte nicht wieder drei Stunden Kabel sortieren.' },
      { wer: 'sascha', text: 'Zwei. Höchstens.' }
    ],
    outro: [
      { wer: 'sascha', text: 'WLAN läuft wieder! Und ich habe das Smart-Home-Protokoll.' },
      { wer: 'sascha', text: 'Der Kühlschrank war um 3:12 Uhr offen.' },
      { wer: 'sascha', text: 'Aber der Bewegungsmelder hat nicht ausgelöst. Und der reagiert erst ab einem Meter Höhe.' },
      { wer: 'kiki', mimik: 'denkt',   text: 'Ooh. Spannend …' }
    ],
    hinweis: { titel: 'Das Smart-Home-Protokoll', text: 'Kühlschrank offen um 3:12 Uhr. Der Bewegungsmelder (reagiert erst ab 1 m Höhe) hat NICHT ausgelöst.' }
  }
};
