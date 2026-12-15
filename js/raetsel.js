// Rätsel-Engine: ein Bildschirm, viele Rätsel-Typen. Inhalte kommen aus data/raetsel.js
(function () {
  'use strict';
  var S = window.SPIEL, el = S.el;
  var TYPEN = {};

  function norm(t) {
    return String(t).toLowerCase().trim()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/\s+/g, '').replace(/uhr$/, '').replace(/€$/, '');
  }
  function liste(x) { return Array.isArray(x) ? x : [x]; }

  // ---------- Multiple Choice ----------
  TYPEN.auswahl = function (r, bereich) {
    var wahl = null, box = el('div', { class: 'optionen' });
    r.optionen.forEach(function (o, i) {
      box.appendChild(el('button', {
        class: 'option',
        onclick: function () {
          wahl = i;
          Array.prototype.forEach.call(box.children, function (b, j) { b.classList.toggle('gewaehlt', j === i); });
        }
      }, el('span', { class: 'buchstabe' }, String.fromCharCode(65 + i)), o));
    });
    bereich.appendChild(box);
    return { pruefen: function () { return wahl === null ? null : wahl === r.loesung; } };
  };

  // ---------- Zahl ----------
  TYPEN.zahl = function (r, bereich) {
    var inp = el('input', { type: 'text', inputmode: Array.isArray(r.loesung) ? 'text' : 'decimal', class: 'eingabe', placeholder: 'Antwort', autocomplete: 'off', enterkeyhint: 'done' });
    bereich.appendChild(el('div', { class: 'eingabe-zeile' }, inp, r.einheit ? el('span', { class: 'einheit' }, r.einheit) : null));
    return {
      pruefen: function () {
        var v = inp.value.trim();
        if (!v) return null;
        if (Array.isArray(r.loesung)) return r.loesung.some(function (l) { return norm(l) === norm(v); });
        var zahl = parseFloat(v.replace(',', '.').replace(/[^0-9.\-]/g, ''));
        return Math.abs(zahl - r.loesung) < 1e-9;
      },
      fokus: inp
    };
  };

  // ---------- Wort ----------
  TYPEN.wort = function (r, bereich) {
    var inp = el('input', { type: 'text', class: 'eingabe', placeholder: 'Wort eingeben', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', enterkeyhint: 'done' });
    bereich.appendChild(el('div', { class: 'eingabe-zeile' }, inp));
    return {
      pruefen: function () {
        if (!inp.value.trim()) return null;
        return liste(r.loesung).some(function (l) { return norm(l) === norm(inp.value); });
      },
      fokus: inp
    };
  };

  // ---------- Reihenfolge (antippen in der richtigen Reihenfolge) ----------
  function elementInhalt(e) {
    if (typeof e === 'object') return el('span', { style: 'font-size:' + (e.groesse || 32) + 'px;line-height:1' }, e.text);
    return e;
  }
  TYPEN.reihenfolge = function (r, bereich) {
    var n = r.elemente.length, indizes = [];
    for (var i = 0; i < n; i++) indizes.push(i);
    var gemischt = S.mischen(indizes), versuche = 0;
    while (gemischt.join() === indizes.join() && versuche++ < 10) gemischt = S.mischen(indizes);
    var gewaehlt = [];
    var plaetze = el('div', { class: 'plaetze' }), pool = el('div', { class: 'pool' });
    function zeichne() {
      plaetze.innerHTML = ''; pool.innerHTML = '';
      for (var p = 0; p < n; p++) {
        var idx = gewaehlt[p];
        var label = r.plaetze ? r.plaetze[p] : (p + 1) + '.';
        plaetze.appendChild(el('button', {
          class: 'platz' + (idx === undefined ? ' leer' : ''),
          onclick: (function (pp) { return function () { if (gewaehlt[pp] !== undefined) { gewaehlt.splice(pp, 1); zeichne(); } }; })(p)
        }, el('span', { class: 'platz-label' }, label), idx === undefined ? el('span', { class: 'platz-leer' }, '…') : el('span', { class: 'platz-inhalt' }, elementInhalt(r.elemente[idx]))));
      }
      gemischt.forEach(function (idx) {
        if (gewaehlt.indexOf(idx) >= 0) return;
        pool.appendChild(el('button', { class: 'chip', onclick: function () { gewaehlt.push(idx); zeichne(); } }, elementInhalt(r.elemente[idx])));
      });
      if (!pool.children.length) pool.appendChild(el('div', { class: 'pool-hinweis' }, 'Antippen, um ein Teil zurückzulegen.'));
    }
    zeichne();
    bereich.appendChild(el('div', { class: 'hinweis-klein' }, 'Tippe die Teile in der richtigen Reihenfolge an:'));
    bereich.appendChild(pool);
    bereich.appendChild(plaetze);
    return {
      pruefen: function () {
        if (gewaehlt.length < n) return null;
        // Vergleich über den Text, falls zwei Elemente gleich aussehen
        return gewaehlt.every(function (idx, p) { return JSON.stringify(r.elemente[idx]) === JSON.stringify(r.elemente[p]); });
      }
    };
  };

  // ---------- Antippen im Bild ----------
  // Kampfbild (z. B. Rätsel 005): echtes Bild, sonst Platzhalter-Szene
  function kampfBild(k) {
    var box = el('div', { class: 'kampf' });
    function platzhalter() {
      box.innerHTML = '';
      box.classList.remove('mit-bild');
      box.appendChild(el('div', { class: 'kampf-info gegner' },
        el('b', null, k.gegner.name),
        el('div', { class: 'kampf-typen' }, (k.gegner.typen || []).map(function (t) { return el('span', null, t); })),
        el('div', { class: 'kp' }, el('i'))));
      box.appendChild(el('div', { class: 'kampf-monster gegner' }, k.gegner.emoji));
      box.appendChild(el('div', { class: 'kampf-monster eigen' }, k.eigen.emoji));
      box.appendChild(el('div', { class: 'kampf-info eigen' },
        el('b', null, k.eigen.name),
        el('div', { class: 'kp' }, el('i'))));
      box.appendChild(el('small', { class: 'kampf-hinweis' }, 'Platzhalter: ' + k.bild));
    }
    if (k.bild) {
      var img = el('img', { class: 'kampf-bild', src: k.bild, alt: 'Kampf' });
      img.onerror = platzhalter;
      box.classList.add('mit-bild');
      box.appendChild(img);
    } else platzhalter();
    return box;
  }

  function bildFeld(r, objekte, interaktiv, beiTipp) {
    var feld = el('div', { class: 'bildfeld' + (r.blinken ? ' blinken' : ''), style: 'height:' + (r.hoehe || 240) + 'px;background:' + (r.hintergrund || '#f4e6c8') });
    objekte.forEach(function (o, i) {
      var b = el(interaktiv ? 'button' : 'span', {
        class: 'objekt', style: 'left:' + o.x + '%;top:' + o.y + '%;animation-delay:' + (i * 0.37 % 2).toFixed(2) + 's',
        onclick: interaktiv ? function () { beiTipp(i, b); } : null
      }, el('span', { style: 'display:inline-block;' + (o.stil || '') }, o.emoji));
      feld.appendChild(b);
    });
    return feld;
  }
  TYPEN.tippen = function (r, bereich, api) {
    var richtige = r.objekte.filter(function (o) { return o.richtig; }).length;
    var markiert = {};
    if (r.vorher) {
      bereich.appendChild(el('div', { class: 'bild-titel' }, 'Vorher'));
      bereich.appendChild(bildFeld(r, r.vorher, false));
      bereich.appendChild(el('div', { class: 'bild-titel' }, 'Jetzt – tippe hier'));
    }
    var zaehler = el('div', { class: 'zaehler' });
    function zaehlerText() {
      var n = Object.keys(markiert).length;
      zaehler.textContent = r.modus === 'finden' ? 'Gefunden: ' + n + ' / ' + richtige : 'Ausgewählt: ' + n;
    }
    var feld = bildFeld(r, r.objekte, true, function (i, b) {
      var o = r.objekte[i];
      if (r.modus === 'finden') {
        if (markiert[i]) return;
        if (o.richtig) {
          markiert[i] = true; b.classList.add('gefunden');
          zaehlerText();
          if (Object.keys(markiert).length === richtige) setTimeout(api.geloest, 400);
        } else {
          b.classList.remove('wackeln'); void b.offsetWidth; b.classList.add('wackeln');
          if (r.fehltippKosten && !api.schonGeloest()) S.kekse(-r.fehltippKosten);
        }
      } else {
        if (markiert[i]) delete markiert[i]; else markiert[i] = true;
        b.classList.toggle('markiert', !!markiert[i]);
        zaehlerText();
      }
    });
    bereich.appendChild(feld);
    bereich.appendChild(zaehler);
    zaehlerText();
    if (r.modus === 'finden') return { auto: true };
    return {
      pruefen: function () {
        if (!Object.keys(markiert).length) return null;
        return r.objekte.every(function (o, i) { return !!o.richtig === !!markiert[i]; });
      }
    };
  };

  // ---------- Gitter (Feld auf einer Karte antippen) ----------
  TYPEN.gitter = function (r, bereich) {
    var wahl = null, tab = el('div', { class: 'gitter', style: 'grid-template-columns: 22px repeat(' + r.spalten.length + ', 1fr)' });
    for (var zeile = r.reihen; zeile >= 1; zeile--) {
      tab.appendChild(el('div', { class: 'gitter-label' }, String(zeile)));
      for (var s = 0; s < r.spalten.length; s++) {
        var name = r.spalten[s] + zeile;
        tab.appendChild(el('button', {
          class: 'gitter-feld', 'data-feld': name,
          onclick: (function (nm) {
            return function (ev) {
              wahl = nm;
              Array.prototype.forEach.call(tab.querySelectorAll('.gitter-feld'), function (b) { b.classList.toggle('gewaehlt', b.getAttribute('data-feld') === nm); });
            };
          })(name)
        }, (r.felder && r.felder[name]) || ''));
      }
    }
    tab.appendChild(el('div'));
    for (var s2 = 0; s2 < r.spalten.length; s2++) tab.appendChild(el('div', { class: 'gitter-label' }, r.spalten[s2]));
    bereich.appendChild(tab);
    return { pruefen: function () { return wahl === null ? null : norm(wahl) === norm(r.loesung); } };
  };

  // ---------- Umfüllen ----------
  TYPEN.umfuellen = function (r, bereich, api) {
    var inhalt = r.start.slice(), quelle = null, schritte = 0, einheit = r.einheit || 'l';
    var box = el('div', { class: 'becher-reihe' });
    var info = el('div', { class: 'zaehler' });
    var maxKap = Math.max.apply(null, r.becher);
    function fertig() {
      if (r.zielGenau) return inhalt.join() === r.zielGenau.join();
      return inhalt.some(function (m, i) { return m === r.ziel && (r.zielBecher === undefined || r.zielBecher === i); });
    }
    function zeichne() {
      box.innerHTML = '';
      r.becher.forEach(function (kap, i) {
        var hoehe = 40 + 110 * kap / maxKap;
        var becher = el('button', { class: 'becher' + (quelle === i ? ' gewaehlt' : ''), style: 'height:' + hoehe + 'px', onclick: function () { tippe(i); } },
          el('div', { class: 'fluessigkeit', style: 'height:' + (100 * inhalt[i] / kap) + '%' }),
          el('div', { class: 'becher-menge' }, inhalt[i] + ' ' + einheit));
        var spalte = el('div', { class: 'becher-spalte' }, becher, el('div', { class: 'becher-kap' }, kap + '-' + einheit + '-Becher'));
        if (r.hahn) {
          spalte.appendChild(el('div', { class: 'becher-knoepfe' },
            el('button', { class: 'mini', onclick: function () { inhalt[i] = kap; quelle = null; schritt(); } }, '🚰 Füllen'),
            el('button', { class: 'mini', onclick: function () { inhalt[i] = 0; quelle = null; schritt(); } }, '🗑️ Leeren')));
        }
        box.appendChild(spalte);
      });
      info.textContent = quelle === null ? 'Schritte: ' + schritte : 'Wohin umfüllen? Tippe einen anderen Becher an.';
    }
    function tippe(i) {
      if (quelle === null) { if (inhalt[i] > 0) quelle = i; zeichne(); return; }
      if (quelle === i) { quelle = null; zeichne(); return; }
      var menge = Math.min(inhalt[quelle], r.becher[i] - inhalt[i]);
      inhalt[quelle] -= menge; inhalt[i] += menge; quelle = null;
      schritt();
    }
    function schritt() {
      schritte++;
      zeichne();
      if (fertig()) setTimeout(api.geloest, 500);
    }
    bereich.appendChild(box);
    bereich.appendChild(info);
    bereich.appendChild(el('button', { class: 'btn klein', onclick: function () { inhalt = r.start.slice(); quelle = null; schritte = 0; zeichne(); } }, '↺ Neu anfangen'));
    zeichne();
    return { auto: true };
  };

  // ---------- Rutsch-Puzzle ----------
  TYPEN.rutsch = function (r, bereich, api) {
    var raster = r.raster.map(function (z) { return z.split(''); });
    var hoehe = raster.length, breite = raster[0].length, start = null, fertig = false;
    raster.forEach(function (z, y) { z.forEach(function (c, x) { if (c === 'P') { start = { x: x, y: y }; z[x] = '.'; } }); });
    var puck = { x: start.x, y: start.y }, zuege = 0;
    var feld = el('div', { class: 'eisfeld', style: 'grid-template-columns: repeat(' + breite + ', 1fr)' });
    var info = el('div', { class: 'zaehler' });
    function zeichne() {
      feld.innerHTML = '';
      for (var y = 0; y < hoehe; y++) for (var x = 0; x < breite; x++) {
        var c = raster[y][x], inhalt = '';
        if (c === '#') inhalt = '🪨'; else if (c === 'T') inhalt = '🥅';
        if (puck.x === x && puck.y === y) inhalt = '⚫';
        feld.appendChild(el('div', { class: 'eis' + (c === '#' ? ' stein' : '') }, inhalt));
      }
      info.textContent = 'Züge: ' + zuege + (r.maxZuege ? ' von höchstens ' + r.maxZuege : '');
    }
    function bewege(dx, dy) {
      if (fertig) return;
      var x = puck.x, y = puck.y, bewegt = false;
      while (true) {
        var nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= breite || ny >= hoehe || raster[ny][nx] === '#') break;
        x = nx; y = ny; bewegt = true;
        if (raster[y][x] === 'T') { fertig = true; break; }
      }
      if (!bewegt) return;
      puck.x = x; puck.y = y; zuege++;
      zeichne();
      if (fertig) setTimeout(api.geloest, 500);
      else if (r.maxZuege && zuege >= r.maxZuege) {
        S.toast('Zu viele Züge – nochmal von vorne!', 'schlecht');
        setTimeout(function () { puck = { x: start.x, y: start.y }; zuege = 0; zeichne(); }, 900);
      }
    }
    // Wischen
    var sx = 0, sy = 0;
    feld.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    feld.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 25) return;
      if (Math.abs(dx) > Math.abs(dy)) bewege(dx > 0 ? 1 : -1, 0); else bewege(0, dy > 0 ? 1 : -1);
    });
    feld.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false });
    bereich.appendChild(feld);
    bereich.appendChild(el('div', { class: 'pfeile' },
      el('button', { class: 'pfeil', onclick: function () { bewege(0, -1); } }, '⬆'),
      el('div', { class: 'pfeil-reihe' },
        el('button', { class: 'pfeil', onclick: function () { bewege(-1, 0); } }, '⬅'),
        el('button', { class: 'pfeil', onclick: function () { bewege(0, 1); } }, '⬇'),
        el('button', { class: 'pfeil', onclick: function () { bewege(1, 0); } }, '➡'))));
    bereich.appendChild(info);
    bereich.appendChild(el('button', { class: 'btn klein', onclick: function () { puck = { x: start.x, y: start.y }; zuege = 0; fertig = false; zeichne(); } }, '↺ Neu anfangen'));
    zeichne();
    return { auto: true };
  };

  S.raetselTypen = TYPEN;

  // ================= Rätsel-Bildschirm =================
  function tippKosten(n) {
    var extra = S.einstellungen.tippKostenExtra || {};
    var k = extra[S.zustand.figur] || S.einstellungen.tippKosten;
    return Array.isArray(k) ? (k[n] !== undefined ? k[n] : k[k.length - 1]) : k;
  }

  // Öffnet ein Rätsel. Promise → true, wenn (neu oder schon) gelöst
  S.raetselOeffnen = function (r, id) {
    return new Promise(function (zurueck) {
      var z = S.zustand;
      var schonGeloest = !!z.geloest[id];
      var screen = S.$('#s-raetsel');
      screen.innerHTML = '';
      S.zeige('raetsel');

      var kopf = el('div', { class: 'raetsel-kopf' },
        el('div', { class: 'raetsel-nr' }, 'Rätsel ' + (r.nr || '')),
        el('div', { class: 'raetsel-wert' }, '🍪 ' + (r.kekse || S.einstellungen.kekseProRaetsel)));
      var titel = el('h2', { class: 'raetsel-titel' }, r.titel, r.platzhalter ? el('span', { class: 'schild' }, 'Platzhalter') : null, schonGeloest ? el('span', { class: 'schild gruen' }, 'gelöst ✓') : null);
      var karte = el('div', { class: 'raetsel-karte' }, titel);
      if (r.kampf) karte.appendChild(kampfBild(r.kampf));
      if (r.tafel) {
        var lang = r.tafel.some(function (z) { return z.length > 12; });
        karte.appendChild(el('div', { class: 'tafel' + (lang ? ' lang' : '') }, r.tafel.map(function (z) { return el('div', null, z); })));
      }
      karte.appendChild(S.absaetze(r.text));
      var bereich = el('div', { class: 'raetsel-bereich' });
      karte.appendChild(bereich);

      var erledigt = false;
      var api = { geloest: function () { if (!erledigt) richtig(); }, schonGeloest: function () { return !!S.zustand.geloest[id]; } };
      var typ = TYPEN[r.typ];
      var steuerung = typ ? typ(r, bereich, api) : (bereich.appendChild(el('p', null, 'Unbekannter Rätsel-Typ: ' + r.typ)), { auto: true });

      var knoepfe = el('div', { class: 'raetsel-knoepfe' });
      knoepfe.appendChild(el('button', { class: 'btn zweit', onclick: function () { zurueck(!!S.zustand.geloest[id]); } }, '⬅ Zurück'));
      if (!r.ohneTipps && r.tipps && r.tipps.length) knoepfe.appendChild(el('button', { class: 'btn zweit', onclick: zeigeTipps }, '💡 Tipps'));
      if (!steuerung.auto) knoepfe.appendChild(el('button', { class: 'btn haupt', onclick: pruefen }, 'Antwort prüfen'));

      screen.appendChild(kopf);
      screen.appendChild(karte);
      screen.appendChild(knoepfe);

      if (steuerung.fokus) steuerung.fokus.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); steuerung.fokus.blur(); pruefen(); } });

      function pruefen() {
        if (erledigt) return;
        var ergebnis = steuerung.pruefen();
        if (ergebnis === null) { S.toast('Erst eine Antwort wählen!'); return; }
        if (ergebnis) richtig();
        else falsch();
      }
      function falsch() {
        karte.classList.remove('wackeln'); void karte.offsetWidth; karte.classList.add('wackeln');
        if (!S.zustand.geloest[id]) S.kekse(-S.einstellungen.falscheAntwortKosten);
        S.modal(el('div', { class: 'ergebnis falsch' }, el('div', { class: 'ergebnis-gross' }, 'Leider falsch!'),
          el('p', null, S.zustand.geloest[id] ? 'Versuch es nochmal.' : 'Das kostet ' + S.einstellungen.falscheAntwortKosten + ' 🍪. Versuch es nochmal – oder hol dir einen Tipp.')), [{ text: 'Nochmal' }]);
      }
      function richtig() {
        erledigt = true;
        var neu = !S.zustand.geloest[id];
        var belohnung = r.kekse || S.einstellungen.kekseProRaetsel;
        if (neu) { S.zustand.geloest[id] = true; S.kekse(belohnung); }
        // Erklärung aufteilen: Lösungsweg + Spruch der Figur am Ende („Name: „…““)
        var erkl = r.erklaerung || '', spruch = null;
        var m = erkl.match(/\s*([A-ZÄÖÜ][A-Za-zÄÖÜäöüß]+): („[^“]*“)\s*$/);
        if (m) { spruch = { name: m[1], text: m[2] }; erkl = erkl.slice(0, m.index); }
        S.modal(el('div', { class: 'ergebnis richtig' },
          el('div', { class: 'ergebnis-gross' }, 'RICHTIG!'),
          neu ? el('div', { class: 'belohnung' }, '+' + belohnung + ' 🍪') : null,
          r.wichtig ? el('div', { class: 'erg-wichtig' }, el('div', { class: 'erg-wichtig-kopf' }, '🔎 Wichtig für den Fall!'), el('div', null, r.wichtig)) : null,
          spruch ? el('div', { class: 'erg-spruch' }, el('b', null, spruch.name + ': '), spruch.text) : null,
          erkl ? el('div', { class: 'erg-loesung' }, el('div', { class: 'erg-loesung-kopf' }, 'Lösungsweg'), S.absaetze(erkl)) : null),
          [{ text: 'Weiter', klasse: 'haupt', aktion: function () { zurueck(true); } }]);
        if (r.wichtig) {
          // Weiter-Knopf kurz sperren, damit man den Hinweis nicht wegklickt
          var knopf = S.$('#modal .knoepfe button');
          if (knopf) { knopf.disabled = true; setTimeout(function () { knopf.disabled = false; }, 1500); }
        }
      }
      function zeigeTipps() {
        var gekauft = S.zustand.tipps[id] || 0;
        var inhalt = el('div', { class: 'tipps' }, el('h3', null, '💡 Tipps'));
        r.tipps.forEach(function (t, i) {
          var name = i === 2 ? 'Super-Tipp' : 'Tipp ' + (i + 1);
          if (i < gekauft) inhalt.appendChild(el('div', { class: 'tipp offen' }, el('b', null, name + ': '), t));
          else if (i === gekauft) {
            var kosten = tippKosten(i);
            inhalt.appendChild(el('button', {
              class: 'tipp kaufen', onclick: function () {
                if (S.zustand.kekse >= kosten) S.kekse(-kosten);
                else if (S.zustand.kekse > 0) S.kekse(-S.zustand.kekse);
                else S.toast('Keine Kekse mehr – Kiki drückt ein Auge zu 😉');
                S.zustand.tipps[id] = gekauft + 1;
                S.speichern();
                zeigeTipps();
              }
            }, '🔓 ' + name + ' ansehen (' + kosten + ' 🍪)'));
          } else inhalt.appendChild(el('div', { class: 'tipp zu' }, '🔒 ' + name));
        });
        S.modal(inhalt, [{ text: 'Schließen' }]);
      }

      // kleiner Dialog vor dem Rätsel (nur beim ersten Mal)
      if (r.intro && !z.introGesehen[id]) {
        z.introGesehen[id] = true; S.speichern();
        S.sprich(r.intro);
      }
    });
  };
})();
