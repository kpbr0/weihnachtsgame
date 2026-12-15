// ============================================================
//  KARTE – das Haus „Hotel Ela“ im Querschnitt
//  stock: dach | og2 | og1 | eg | keller      x: 30 (links) … 300 (rechts)
// ============================================================
window.SPIEL = window.SPIEL || {};

SPIEL.kartenDaten = {
  start: { stock: 'og2', x: 270 },

  // Orte, an denen Quests starten (welche Figur wohin geht: data/quests.js)
  orte: {
    kueche:   { stock: 'og2',    x: 55,  name: 'Elas Küche' },
    dach:     { stock: 'dach',   x: 150, name: 'Romanos Raucherzimmer' },
    gordana:  { stock: 'og1',    x: 90,  name: 'Gordanas Wohnung' },
    haustuer: { stock: 'eg',     x: 36,  name: 'Haustür (nach draußen)' },
    keller:   { stock: 'keller', x: 110, name: 'Router im Keller' }
  },

  // Figuren, die im Haus herumstehen. Was sie sagen: data/dialoge.js → SPIEL.dialoge.npc
  npcs: [
    { id: 'kiki',    stock: 'og2', x: 160 },
    { id: 'akira',   stock: 'og2', x: 128 },
    { id: 'lani',    stock: 'og2', x: 196 },
    { id: 'luna',    stock: 'og2', x: 250 },
    { id: 'gordana', stock: 'eg',  x: 190 }
  ],

  // Verdächtige, die im Haus herumlungern – je nach gespielter Figur andere (Ring).
  // Schlüssel = gespielte Figur. Was sie sagen: data/dialoge.js → SPIEL.dialoge.npc
  gaeste: {
    ela:    [{ id: 'romano', stock: 'dach',   x: 230 }, { id: 'bob',    stock: 'og1', x: 230 }],
    bob:    [{ id: 'ela',    stock: 'og2',    x: 88 },  { id: 'jatha',  stock: 'eg',  x: 110 }],
    romano: [{ id: 'bob',    stock: 'eg',     x: 110 }, { id: 'mina',   stock: 'og1', x: 170 }],
    jatha:  [{ id: 'romano', stock: 'dach',   x: 230 }, { id: 'yanyan', stock: 'og1', x: 260 }],
    yanyan: [{ id: 'mara',   stock: 'og1',    x: 130 }, { id: 'jatha',  stock: 'keller', x: 200 }],
    mina:   [{ id: 'yanyan', stock: 'og1',    x: 260 }, { id: 'sascha', stock: 'keller', x: 200 }],
    mara:   [{ id: 'ela',    stock: 'og2',    x: 88 },  { id: 'mina',   stock: 'dach', x: 230 }],
    alex:   [{ id: 'sascha', stock: 'keller', x: 200 }, { id: 'mara',   stock: 'og1', x: 130 }],
    sascha: [{ id: 'alex',   stock: 'eg',     x: 260 }, { id: 'romano', stock: 'dach', x: 230 }]
  }
};
