// ============================================================
//  EINSTELLUNGEN – Kekse & Tempo
//  Werte aus dem Vorschlag in „Rätsel.md“ (noch nicht von Kiki freigegeben).
//  Die Belohnung pro Rätsel steht beim Rätsel selbst (kekse: 10/15/20).
// ============================================================
window.SPIEL = window.SPIEL || {};

SPIEL.einstellungen = {
  startKekse: 5,                           // Kekse zu Beginn
  startKekseExtra: { alex: 15, mara: 15 },  // Alex und Mara starten mit mehr Keksen
  kekseProRaetsel: 10,                     // falls ein Rätsel keine eigene Zahl hat
  tippKosten: [1, 2, 3],                   // Tipp 1, Tipp 2, Super-Tipp
  tippKostenExtra: { alex: [1, 2, 4], mara: [1, 2, 4] }, // Super-Tipp kostet bei Alex & Mara 4
  falscheAntwortKosten: 2,                 // falsche Antwort im Rätsel (nie unter 0)
  finaleFalschKosten: 5,                   // falsche Wahl im Finale
  laufTempo: 120                           // wie schnell die Figur im Haus läuft
};
