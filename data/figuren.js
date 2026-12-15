// ============================================================
//  FIGUREN – die 9 spielbaren Figuren und die NPCs
//  farbe = Erkennungsfarbe (Namensschild, Rahmen, Platzhalter-Porträt)
//  haar/haut/kleidung/frisur/bart/brille/ohrringe/hemd/krawatte/muetze =
//  Platzhalter-Laufsprite, Farben aus Kikis Porträts (09.12.2026).
//  mimik = weitere Porträts, z. B. 'mad' → assets/portraits/kiki_mad.png.
//  Im Dialog: { wer: 'kiki', mimik: 'mad', text: '…' } – fehlt das Bild, kommt das normale.
//  Echte Bilder: assets/portraits/<id>.png und assets/sprites/<id>.png
// ============================================================
window.SPIEL = window.SPIEL || {};

SPIEL.figuren = [
  { id: 'ela',    name: 'Ela',    voll: 'Rafaela',   farbe: '#c8466a', haar: '#633a20', haut: '#d8a891', kleidung: '#891e04', frisur: 'dutt', ohrringe: '#d69519', mimik: ['schock'], info: 'Chefin der Baby Mafia. Kauft immer zu viel ein.' },
  { id: 'bob',    name: 'Bob',    voll: 'Marcel',    farbe: '#3f6fc4', haar: '#aa905f', haut: '#d3a898', kleidung: '#1456a0', mimik: ['mad'], info: 'Der Arzt der Gruppe. Heißt nicht Bob.' },
  { id: 'romano', name: 'Romano', voll: '„Ramona“',  farbe: '#4d8a5a', haar: '#866c5e', haut: '#d9b6a3', kleidung: '#4e7848', frisur: 'glatze', bart: '#927869', brille: '#3a3a3a', info: 'Optiker, PS5-Zocker, Meister des Monologs.' },
  { id: 'jatha',  name: 'Jatha',  voll: 'Jathavan',  farbe: '#d9822b', haar: '#1c1a1b', haut: '#7a573b', kleidung: '#88898b', bart: '#1c1a1b', mimik: ['sus'], info: 'Chemiker. Ständig in einer Sidequest.' },
  { id: 'yanyan', name: 'YanYan', voll: 'Alina',     farbe: '#7a4fc4', haar: '#65503d', haut: '#cfa192', kleidung: '#2a2a2a', frisur: 'lang', hemd: '#d8d8d8', info: 'Absolute Bossbitch. Winkt bei Lob ab.' },
  { id: 'mina',   name: 'Mina',   voll: 'Melina',    farbe: '#2a9db0', haar: '#4b392f', haut: '#d69889', kleidung: '#ac271a', frisur: 'lang', ohrringe: '#d69519', info: 'Köchin, Eishockey-Fan, Unfallwunder.' },
  { id: 'mara',   name: 'Mara',   voll: '„Mare“',     farbe: '#e0558c', haar: '#693923', haut: '#dbaa8c', kleidung: '#a8a6b4', frisur: 'lang', ohrringe: '#d69519', mimik: ['genervt', 'denkt'], info: 'Elas kleine Schwester. Kampfsport-Talent.' },
  { id: 'alex',   name: 'Alex',   voll: 'Alex',      farbe: '#e0b02a', haar: '#8f6245', haut: '#cea48e', kleidung: '#b1afb2', mimik: ['hyped'], info: 'Klein, aber der klügste Rätsel-Lehrling.' },
  { id: 'sascha', name: 'Sascha', voll: 'Sascha',    farbe: '#5a6a7a', haar: '#312320', haut: '#c89b84', kleidung: '#555555', bart: '#4c382f', brille: '#3a3a3a', info: 'IT-Profi. Charakter-Editor-Weltmeister.' }
];

// NPCs (nicht spielbar). katze: true = Katzen-Platzhalter
SPIEL.npcs = {
  kiki:      { name: 'Kiki',    farbe: '#8a5a2b', haar: '#85503e', haut: '#efc6b5', kleidung: '#b1998d', frisur: 'lang', brille: '#7d3f30', hemd: '#ffffff', krawatte: '#7d3f30', muetze: '#947769', mimik: ['mad', 'denkt'] },
  gordana:   { name: 'Gordana', farbe: '#a0522d', haar: '#41291f', haut: '#dea98a', kleidung: '#f3e2d8', frisur: 'lang', ohrringe: '#ffffff', mimik: ['schock'] },
  akira:     { name: 'Akira',   farbe: '#6e6e78', katze: true },
  luna:      { name: 'Luna',    farbe: '#e8e4dc', katze: true },
  lani:      { name: 'Lani',    farbe: '#c9893a', katze: true },
  erzaehler: { name: '' }
};
