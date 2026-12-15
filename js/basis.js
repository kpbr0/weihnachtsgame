// Grundfunktionen: Spielstand, Bildschirme, Kekse, Hilfsfunktionen
(function () {
  'use strict';
  var S = window.SPIEL = window.SPIEL || {};
  var SPEICHER_KEY = 'hotelEla_spielstand_v1';

  S.$ = function (sel, root) { return (root || document).querySelector(sel); };

  // Element bauen: S.el('button', { class: 'btn', onclick: fn }, 'Text', kind, …)
  S.el = function (tag, props) {
    var e = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        var v = props[k];
        if (v === undefined || v === null || v === false) return;
        if (k === 'class') e.className = v;
        else if (k === 'text') e.textContent = v;
        else if (k === 'style') e.style.cssText = v;
        else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
        else e.setAttribute(k, v === true ? '' : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) anhaengen(e, arguments[i]);
    return e;
  };
  function anhaengen(e, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { anhaengen(e, x); }); return; }
    e.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  }

  // Text mit \n in Absätze umwandeln
  S.absaetze = function (text) {
    var box = S.el('div', { class: 'absaetze' });
    S.ersetze(text || '').split('\n').forEach(function (z) { box.appendChild(S.el('p', null, z)); });
    return box;
  };

  // ---------- Spielstand ----------
  S.neuerZustand = function () {
    return {
      phase: 'titel', figur: null, kekse: 0,
      geloest: {}, tipps: {}, introGesehen: {},
      questIntro: false, questFertig: false,
      finaleIntro: false, finaleStufe: 0, endeArt: null, doseSumme: null, doseSpieler: null,
      npcZaehler: {}, notizen: '', pos: null
    };
  };
  S.zustand = S.neuerZustand();

  S.speichern = function () {
    try { localStorage.setItem(SPEICHER_KEY, JSON.stringify(S.zustand)); } catch (e) { /* privat-Modus o. Ä. */ }
  };
  S.laden = function () {
    try {
      var t = localStorage.getItem(SPEICHER_KEY);
      if (!t) return null;
      var z = JSON.parse(t), neu = S.neuerZustand();
      Object.keys(z).forEach(function (k) { neu[k] = z[k]; });
      return neu;
    } catch (e) { return null; }
  };
  S.loeschen = function () { try { localStorage.removeItem(SPEICHER_KEY); } catch (e) { /* egal */ } };

  // ---------- Bildschirme ----------
  var MIT_LEISTE = ['karte', 'szene', 'raetsel', 'finale'];
  S.zeige = function (id) {
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) screens[i].classList.toggle('aktiv', screens[i].id === 's-' + id);
    S.aktuellerScreen = id;
    S.$('#leiste').hidden = MIT_LEISTE.indexOf(id) < 0;
    S.leisteAktualisieren();
    if (S.karte) S.karte.aktiv(id === 'karte');
    var aktiv = S.$('#s-' + id);
    if (aktiv) aktiv.scrollTop = 0;
  };

  // ---------- Kekse ----------
  S.kekse = function (delta) {
    var z = S.zustand, vorher = z.kekse;
    z.kekse = Math.max(0, z.kekse + delta);
    S.speichern();
    S.leisteAktualisieren();
    var echt = z.kekse - vorher;
    if (echt) {
      S.toast((echt > 0 ? '+' : '') + echt + ' 🍪', echt > 0 ? 'gut' : 'schlecht');
      var k = S.$('#leiste-kekse');
      k.classList.remove('wackeln'); void k.offsetWidth; k.classList.add('wackeln');
    }
  };
  S.leisteAktualisieren = function () {
    var f = S.figur(S.zustand.figur);
    S.$('#leiste-figur').textContent = f ? f.name : '';
    S.$('#leiste-kekse').textContent = '🍪 ' + S.zustand.kekse;
  };

  S.toast = function (text, art) {
    var t = S.$('#toast');
    t.textContent = text;
    t.className = 'zeigen ' + (art || '');
    clearTimeout(S._toastTimer);
    S._toastTimer = setTimeout(function () { t.className = ''; }, 1500);
  };

  // ---------- Modal-Fenster ----------
  // knoepfe: [{ text, aktion, klasse }]
  S.modal = function (inhalt, knoepfe) {
    var m = S.$('#modal'), box = S.$('.modal-box', m);
    box.innerHTML = '';
    box.appendChild(inhalt);
    var leiste = S.el('div', { class: 'knoepfe' });
    (knoepfe || [{ text: 'OK' }]).forEach(function (k) {
      leiste.appendChild(S.el('button', {
        class: 'btn ' + (k.klasse || ''),
        onclick: function () { if (!k.offenLassen) m.hidden = true; if (k.aktion) k.aktion(); }
      }, k.text));
    });
    box.appendChild(leiste);
    m.hidden = false;
    box.scrollTop = 0;
  };
  S.modalZu = function () { S.$('#modal').hidden = true; };
  // Modal als Promise: löst mit dem Index des gedrückten Knopfes auf
  S.frage = function (inhalt, knoepfe) {
    return new Promise(function (res) {
      S.modal(inhalt, knoepfe.map(function (k, i) {
        return { text: k.text, klasse: k.klasse, aktion: function () { res(i); } };
      }));
    });
  };

  // ---------- Daten-Helfer ----------
  S.figur = function (id) {
    for (var i = 0; i < S.figuren.length; i++) if (S.figuren[i].id === id) return S.figuren[i];
    return null;
  };
  S.person = function (id) {
    if (id === 'spieler') id = S.zustand.figur;
    return S.figur(id) || S.npcs[id] || { name: id, farbe: '#888' };
  };
  S.ersetze = function (t) {
    var f = S.figur(S.zustand.figur);
    return String(t).replace(/\{name\}/g, f ? f.name : '');
  };
  S.mischen = function (a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };
  S.warte = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
})();
