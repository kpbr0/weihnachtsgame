// Ablauf: Titel → Prolog → Figurenwahl → Haus → Quest → Finale → Ende
(function () {
  'use strict';
  var S = window.SPIEL, el = S.el;

  // ---------- Titel ----------
  function titel() {
    var screen = S.$('#s-titel');
    screen.innerHTML = '';
    var gespeichert = S.laden();
    var tb = S.grafik.bild('titel');
    if (tb) {
      // Titelbild mit Gruppenbild und Schriftzug (assets/ui/titel.png)
      screen.appendChild(el('div', { class: 'titel-box mit-bild' },
        el('img', { class: 'titelbild', src: tb.src, alt: 'Kiki und das Geheimnis von Hotel Ela – Ein Weihnachts-Krimi für die Baby Mafia' }),
        el('h1', { class: 'nur-sr' }, 'Kiki und das Geheimnis von Hotel Ela')));
    } else {
      screen.appendChild(el('div', { class: 'titel-box' },
        el('div', { class: 'titel-deko' }, '🎄🔎🐈'),
        el('div', { class: 'titel-klein' }, 'Kiki und das Geheimnis von'),
        el('h1', { class: 'titel-gross' }, 'Hotel Ela'),
        el('div', { class: 'titel-sub' }, 'Ein Weihnachts-Krimi für die Baby Mafia')));
    }
    var knoepfe = el('div', { class: 'titel-knoepfe' });
    if (gespeichert && gespeichert.figur) {
      knoepfe.appendChild(el('button', { class: 'btn haupt breit', onclick: function () { weiterspielen(gespeichert); } }, '▶ Weiterspielen (' + S.figur(gespeichert.figur).name + ')'));
      knoepfe.appendChild(el('button', { class: 'btn zweit breit', onclick: neuStartenFragen }, 'Neues Spiel'));
    } else {
      knoepfe.appendChild(el('button', { class: 'btn haupt breit', onclick: neuesSpiel }, '▶ Spiel starten'));
    }
    screen.appendChild(knoepfe);
    screen.appendChild(el('div', { class: 'titel-fuss' }, 'Version ' + (S.version || '')));
    S.zeige('titel');
  }

  function neuStartenFragen() {
    S.frage(el('p', null, 'Wirklich neu anfangen? Dein Spielstand und deine Kekse gehen verloren.'),
      [{ text: 'Abbrechen' }, { text: 'Ja, neu starten', klasse: 'rot' }]).then(function (i) {
      if (i === 1) { S.loeschen(); neuesSpiel(); }
    });
  }

  function neuesSpiel() {
    S.zustand = S.neuerZustand();
    S.zustand.phase = 'prolog';
    S.$('#s-titel').classList.add('dunkel');
    S.sprich(S.dialoge.prolog).then(function () {
      S.$('#s-titel').classList.remove('dunkel');
      auswahl();
    });
  }

  function weiterspielen(z) {
    S.zustand = z;
    if (z.phase === 'ende') { S.endeZeigen(); return; }
    if (z.phase === 'finale') { S.finaleStarten(); return; }
    insHaus();
  }

  // ---------- Figurenwahl ----------
  function auswahl() {
    var screen = S.$('#s-auswahl');
    screen.innerHTML = '';
    screen.appendChild(el('h2', { class: 'auswahl-titel' }, 'Wer bist du?'));
    var gitter = el('div', { class: 'figuren' });
    S.figuren.forEach(function (f) {
      gitter.appendChild(el('button', { class: 'figur-karte', style: 'border-color:' + f.farbe, onclick: function () { bestaetigen(f); } },
        el('img', { src: S.grafik.portraitUrl(f.id), alt: '' }),
        el('b', null, f.name)));
    });
    screen.appendChild(gitter);
    S.zeige('auswahl');
  }

  function bestaetigen(f) {
    var extra = S.einstellungen.startKekseExtra[f.id];
    S.frage(el('div', { class: 'figur-info' },
      el('img', { src: S.grafik.portraitUrl(f.id), alt: '' }),
      el('h3', null, f.name),
      el('p', null, f.info),
      el('p', { class: 'hinweis-klein' }, 'Dein Fall: ' + S.quests[f.id].ortName),
      el('p', { class: 'hinweis-klein' }, 'Start-Kekse: 🍪 ' + (extra || S.einstellungen.startKekse))),
      [{ text: 'Zurück' }, { text: 'Als ' + f.name + ' spielen', klasse: 'haupt' }]).then(function (i) {
      if (i !== 1) return;
      var z = S.zustand;
      z.figur = f.id;
      z.kekse = extra || S.einstellungen.startKekse;
      z.phase = 'karte';
      S.speichern();
      var weiter = f.id === 'sascha' ? S.editorStarten() : Promise.resolve();
      weiter.then(function () {
        insHaus();
        S.sprich([{ wer: 'kiki', text: '{name}! Dein Fall wartet: ' + S.quests[f.id].ortName + '. Tipp im Haus auf das gelbe Ausrufezeichen.' }]);
      });
    });
  }

  // ---------- Saschas Charakter-Editor ----------
  S.editorStarten = function () {
    return new Promise(function (fertig) {
      var d = S.dialoge.editor, screen = S.$('#s-editor'), aenderungen = 0, vorbei = false;
      screen.innerHTML = '';
      var stand = d.optionen.map(function () { return 0; });
      var zaehler = el('div', { class: 'zaehler' });
      var liste = el('div', { class: 'editor-liste' });
      d.optionen.forEach(function (o, i) {
        var wert = el('span', { class: 'editor-wert' }, o.werte[0]);
        function dreh(r) {
          if (vorbei) return;
          stand[i] = (stand[i] + r + o.werte.length) % o.werte.length;
          wert.textContent = o.werte[stand[i]];
          aenderungen++;
          zaehler.textContent = 'Einstellungen geändert: ' + aenderungen;
          if (aenderungen >= d.nachWieVielen) { vorbei = true; S.sprich(d.ende).then(fertig); }
        }
        liste.appendChild(el('div', { class: 'editor-zeile' },
          el('span', { class: 'editor-name' }, o.name),
          el('button', { class: 'mini', onclick: function () { dreh(-1); } }, '◀'), wert,
          el('button', { class: 'mini', onclick: function () { dreh(1); } }, '▶')));
      });
      screen.appendChild(el('h2', { class: 'auswahl-titel' }, '⚔️ ' + d.titel));
      screen.appendChild(el('img', { class: 'editor-bild', src: S.grafik.portraitUrl('sascha'), alt: '' }));
      screen.appendChild(liste);
      screen.appendChild(zaehler);
      var n = 0;
      screen.appendChild(el('button', { class: 'btn haupt breit', onclick: function () { if (!vorbei) S.sprich([d.nochNicht[n++ % d.nochNicht.length]]); } }, 'Fertig'));
      S.zeige('editor');
    });
  };

  // ---------- Haus ----------
  function insHaus() {
    S.karte.setzeSpieler(S.zustand.pos);
    S.zeige('karte');
  }

  // Alle Figuren im Haus: feste NPCs + die Gäste der gespielten Figur
  S.hausNpcs = function () {
    var g = (S.kartenDaten.gaeste || {})[S.zustand.figur] || [];
    return S.kartenDaten.npcs.concat(g);
  };

  // Eine von mehreren Varianten, der Reihe nach (damit sich Kiki nicht wiederholt)
  S.variante = function (liste, schluessel) {
    if (!liste.length || liste[0].wer) return liste; // nur eine Variante
    var z = S.zustand, n = z.npcZaehler[schluessel] || 0;
    z.npcZaehler[schluessel] = n + 1; S.speichern();
    return liste[n % liste.length];
  };

  S.redeMitNpc = function (id) {
    var z = S.zustand;
    if (id === 'kiki') {
      if (!z.questFertig) S.sprich(S.variante(S.dialoge.kikiVorQuest, 'kikiVor'));
      else S.sprich(S.variante(S.dialoge.kikiNachQuest, 'kikiNach')).then(finaleFragen);
      return;
    }
    var saetze = S.dialoge.npc[id];
    if (!saetze) return;
    var n = z.npcZaehler[id] || 0;
    z.npcZaehler[id] = n + 1; S.speichern();
    S.sprich(saetze[n % saetze.length]);
  };

  function finaleFragen() {
    S.frage(el('div', null, el('h3', null, 'Zum Finale?'), el('p', null, 'Startet das Finale, wenn alle ihre Quest geschafft haben. Ihr spielt es alle gleichzeitig auf euren Handys.')),
      [{ text: 'Noch nicht' }, { text: 'Finale starten!', klasse: 'haupt' }]).then(function (i) { if (i === 1) S.finaleStarten(); });
  }

  // ---------- Menü ----------
  S.zeigeMeineKarten = function () {
    var z = S.zustand;
    var inhalt = el('div', null, el('h3', null, '📜 Hinweiskarten'));
    if (z.questFertig) {
      var q = S.quests[z.figur];
      inhalt.appendChild(el('div', { class: 'hinweiskarte mini' }, el('div', { class: 'hk-titel' }, q.hinweis.titel), el('div', { class: 'hk-text' }, q.hinweis.text)));
    } else inhalt.appendChild(el('p', { class: 'hinweis-klein' }, 'Noch keine Karte – schließe deine Quest ab!'));
    inhalt.appendChild(el('h3', null, '📝 Notizen'));
    inhalt.appendChild(el('p', { class: 'hinweis-klein' }, 'Schreib auf, was die anderen herausgefunden haben:'));
    var feld = el('textarea', { class: 'notizen', rows: 6, placeholder: 'z. B. Mina: Feder in der Badewanne …' });
    feld.value = z.notizen || '';
    feld.addEventListener('input', function () { z.notizen = feld.value; S.speichern(); });
    inhalt.appendChild(feld);
    S.modal(inhalt, [{ text: 'Schließen' }]);
  };

  function menue() {
    var inhalt = el('div', { class: 'menue' },
      el('h3', null, '☰ Menü'),
      el('button', { class: 'btn zweit breit', onclick: function () { S.modalZu(); S.zeigeMeineKarten(); } }, '📜 Hinweiskarten & Notizen'),
      el('button', { class: 'btn zweit breit', onclick: function () { S.modalZu(); hilfe(); } }, '❓ So wird gespielt'),
      el('button', { class: 'btn zweit breit', onclick: function () { S.modalZu(); titel(); } }, '🏠 Zum Titelbildschirm'));
    S.modal(inhalt, [{ text: 'Schließen' }]);
  }
  function hilfe() {
    S.modal(el('div', null, el('h3', null, '❓ So wird gespielt'), el('ul', { class: 'hilfe' }, S.dialoge.hilfe.map(function (t) { return el('li', null, t); }))), [{ text: 'Alles klar' }]);
  }

  // ---------- Start ----------
  function start() {
    S.$('#btn-menue').addEventListener('click', menue);
    S.$('#btn-finale').addEventListener('click', finaleFragen);
    S.karte.init();
    S.grafik.vorladen().then(function () {
      S.$('#laden').hidden = true;
      titel();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
