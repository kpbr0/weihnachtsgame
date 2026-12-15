// Quest-Szene: der Ort mit den 3 Rätseln (+ Bonus), danach die Hinweiskarte
(function () {
  'use strict';
  var S = window.SPIEL, el = S.el;

  function raetselListe() { return S.raetsel[S.zustand.figur] || []; }
  function bonusListe() { return (S.bonusRaetsel && S.bonusRaetsel[S.zustand.figur]) || []; }
  function rid(i) { return S.zustand.figur + '-' + i; }
  function bid(i) { return S.zustand.figur + '-bonus-' + i; }
  function alleGeloest() {
    var l = raetselListe();
    for (var i = 0; i < l.length; i++) if (!S.zustand.geloest[rid(i)]) return false;
    return l.length > 0;
  }

  S.quest = {
    betreten: function () {
      var z = S.zustand;
      zeichne();
      S.zeige('szene');
      if (!z.questIntro) {
        z.questIntro = true; S.speichern();
        S.sprich(S.quests[z.figur].intro);
      }
    }
  };

  function zeichne() {
    var z = S.zustand, q = S.quests[z.figur];
    var screen = S.$('#s-szene');
    screen.innerHTML = '';
    var buehne = el('div', { class: 'szene-bild', style: 'background:' + q.szene.farbe },
      el('div', { class: 'szene-ort' }, q.ortName),
      el('div', { class: 'szene-deko' }, q.szene.deko),
      el('img', { class: 'szene-figur', src: S.grafik.portraitUrl(z.figur), alt: '' }));
    screen.appendChild(buehne);

    var liste = el('div', { class: 'szene-liste' });
    raetselListe().forEach(function (r, i) {
      var geloest = !!z.geloest[rid(i)];
      liste.appendChild(el('button', { class: 'szene-raetsel' + (geloest ? ' geloest' : ''), onclick: function () { oeffne(r, rid(i)); } },
        el('span', { class: 'szene-frage' }, geloest ? '✓' : '?'),
        el('span', { class: 'szene-text' }, el('small', null, 'Rätsel ' + r.nr), el('b', null, r.titel)),
        el('span', { class: 'szene-wert' }, '🍪 ' + (r.kekse || S.einstellungen.kekseProRaetsel))));
    });
    bonusListe().forEach(function (r, i) {
      var geloest = !!z.geloest[bid(i)];
      liste.appendChild(el('button', { class: 'szene-raetsel bonus' + (geloest ? ' geloest' : ''), onclick: function () { oeffne(r, bid(i)); } },
        el('span', { class: 'szene-frage' }, geloest ? '✓' : '★'),
        el('span', { class: 'szene-text' }, el('small', null, 'Bonus für Hannah & Elisa'), el('b', null, r.titel)),
        el('span', { class: 'szene-wert' }, '🍪 ' + r.kekse)));
    });
    screen.appendChild(liste);

    if (z.questFertig) {
      screen.appendChild(el('button', { class: 'btn zweit breit', onclick: function () { S.zeigeHinweiskarte(z.figur); } }, '📜 Meine Hinweiskarte ansehen'));
    }
    screen.appendChild(el('button', { class: 'btn zweit breit', onclick: zurueckInsHaus }, '🏠 Zurück ins Haus'));
  }

  function oeffne(r, id) {
    S.raetselOeffnen(r, id).then(function () {
      zeichne();
      S.zeige('szene');
      if (alleGeloest() && !S.zustand.questFertig) questAbschliessen();
    });
  }

  function questAbschliessen() {
    var z = S.zustand, q = S.quests[z.figur];
    S.sprich(q.outro).then(function () {
      z.questFertig = true;
      S.speichern();
      return S.zeigeHinweiskarte(z.figur, true);
    }).then(function () {
      zeichne();
      zurueckInsHaus();
      S.sprich(S.variante(S.dialoge.kikiNachQuest, 'kikiNach'));
    });
  }

  function zurueckInsHaus() {
    S.zeige('karte');
  }

  // Hinweiskarte anzeigen (Promise)
  S.zeigeHinweiskarte = function (figId, neu) {
    var q = S.quests[figId], f = S.figur(figId);
    var karte = el('div', { class: 'hinweiskarte' + (neu ? ' neu' : '') },
      el('div', { class: 'hk-kopf' }, '🔎 Hinweiskarte'),
      el('div', { class: 'hk-von' }, f.name + ' · ' + q.ortName),
      el('div', { class: 'hk-titel' }, q.hinweis.titel),
      el('div', { class: 'hk-text' }, q.hinweis.text),
      el('div', { class: 'hk-fuss' }, 'Lies diese Karte im Finale den anderen vor!'));
    return S.frage(el('div', null, neu ? el('div', { class: 'ergebnis-gross' }, 'Hinweis gefunden!') : null, karte), [{ text: 'Behalten', klasse: 'haupt' }]);
  };
})();
