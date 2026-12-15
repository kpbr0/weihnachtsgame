// Finale (3 Stufen, auf jedem Handy gleich) und Ende
(function () {
  'use strict';
  var S = window.SPIEL, el = S.el;

  S.finaleStarten = function () {
    var z = S.zustand;
    z.phase = 'finale'; S.speichern();
    S.zeige('finale');
    if (z.finaleStufe >= S.finale.stufen.length) { if (z.endeArt) S.endeZeigen(); else keksdose(); return; }
    zeichneStufe();
    if (!z.finaleIntro) {
      z.finaleIntro = true; S.speichern();
      S.sprich(S.finale.intro);
    }
  };

  function zeichneStufe() {
    var z = S.zustand, stufe = S.finale.stufen[z.finaleStufe];
    var screen = S.$('#s-finale');
    screen.innerHTML = '';
    var auswahl = [];
    var knopf = el('button', { class: 'btn haupt breit', disabled: true, onclick: pruefen }, stufe.typ === 'auswahl' ? 'Das ist die Antwort!' : 'Beschuldigen!');

    screen.appendChild(el('div', { class: 'finale-kopf' },
      el('div', { class: 'finale-teil' }, 'FINALE · Teil ' + (z.finaleStufe + 1) + ' von ' + S.finale.stufen.length),
      el('h2', null, stufe.titel)));

    var bereich;
    if (stufe.typ === 'auswahl') {
      bereich = el('div', { class: 'optionen' });
      stufe.optionen.forEach(function (o, i) {
        bereich.appendChild(el('button', {
          class: 'option', onclick: function () {
            auswahl = [i];
            Array.prototype.forEach.call(bereich.children, function (b, j) { b.classList.toggle('gewaehlt', j === i); });
            knopf.disabled = false;
          }
        }, el('span', { class: 'buchstabe' }, String.fromCharCode(65 + i)), o));
      });
    } else {
      bereich = el('div', { class: 'verdaechtige' });
      S.finale.verdaechtige.forEach(function (id) {
        var b = el('button', {
          class: 'verdaechtig', onclick: function () {
            var pos = auswahl.indexOf(id);
            if (pos >= 0) auswahl.splice(pos, 1);
            else { if (auswahl.length >= stufe.anzahl) auswahl.shift(); auswahl.push(id); }
            Array.prototype.forEach.call(bereich.children, function (k) { k.classList.toggle('gewaehlt', auswahl.indexOf(k.getAttribute('data-id')) >= 0); });
            knopf.disabled = auswahl.length !== stufe.anzahl;
          }, 'data-id': id
        }, el('img', { src: S.grafik.portraitUrl(id), alt: '' }), el('span', null, S.person(id).name));
        bereich.appendChild(b);
      });
    }
    screen.appendChild(bereich);
    if (stufe.anzahl > 1) screen.appendChild(el('div', { class: 'hinweis-klein mitte' }, 'Wähle genau ' + stufe.anzahl + ' Verdächtige.'));
    screen.appendChild(knopf);
    screen.appendChild(el('button', { class: 'btn zweit breit', onclick: function () { S.zeigeMeineKarten(); } }, '📜 Hinweiskarten & Notizen'));

    function pruefen() {
      var richtig;
      if (stufe.typ === 'auswahl') richtig = auswahl[0] === stufe.loesung;
      else {
        var treffer = auswahl.filter(function (id) { return stufe.loesung.indexOf(id) >= 0; }).length;
        richtig = treffer === stufe.loesung.length && auswahl.length === stufe.loesung.length;
      }
      if (richtig) {
        var sb = stufe.bild && S.grafik.bild(stufe.bild);
        if (sb) {
          screen.innerHTML = '';
          screen.appendChild(el('div', { class: 'finale-kopf' }, el('div', { class: 'finale-teil' }, 'Aufgeklärt!'), el('h2', null, stufe.titel)));
          screen.appendChild(el('img', { class: 'szenenbild', src: sb.src, alt: '' }));
        }
        S.sprich(stufe.richtig).then(function () {
          z.finaleStufe++; S.speichern();
          if (z.finaleStufe >= S.finale.stufen.length) keksdose();
          else zeichneStufe();
        });
        return;
      }
      S.kekse(-S.einstellungen.finaleFalschKosten);
      var zeilen = [];
      if (stufe.typ !== 'auswahl') {
        auswahl.forEach(function (id) {
          if (stufe.loesung.indexOf(id) < 0 && stufe.reaktionen && stufe.reaktionen[id]) zeilen = zeilen.concat(stufe.reaktionen[id]);
        });
        var t = auswahl.filter(function (id) { return stufe.loesung.indexOf(id) >= 0; }).length;
        if (t > 0 && stufe.teilweise) zeilen = zeilen.concat(stufe.teilweise);
        else zeilen = zeilen.concat(stufe.falsch);
      } else zeilen = stufe.falsch;
      S.sprich(zeilen);
    }
  }

  // ---------- Keksdose ----------
  function keksdose() {
    var z = S.zustand, d = S.finale.keksdose, screen = S.$('#s-finale');
    screen.innerHTML = '';
    var spieler = el('input', { type: 'number', inputmode: 'numeric', class: 'eingabe', id: 'dose-spieler', min: 1, max: 20, value: z.doseSpieler || d.standardSpieler });
    var summe = el('input', { type: 'number', inputmode: 'numeric', class: 'eingabe', id: 'dose-summe', placeholder: 'Summe', min: 0 });
    var ziel = el('div', { class: 'dose-ziel' });
    function zielText() {
      var n = Math.max(1, parseInt(spieler.value, 10) || 1);
      ziel.textContent = 'Ihr braucht mindestens 🍪 ' + n * d.proPerson + ' (' + d.proPerson + ' pro Person).';
    }
    spieler.addEventListener('input', zielText);
    zielText();
    screen.appendChild(el('div', { class: 'finale-kopf' },
      el('div', { class: 'finale-teil' }, 'FINALE · Die Keksdose'),
      el('h2', null, 'Lockt Akira mit Keksen!')));
    screen.appendChild(el('div', { class: 'raetsel-karte dose' },
      el('div', { class: 'dose-bild' }, '🫙'),
      el('div', { class: 'dose-eigene' }, 'Deine Kekse: 🍪 ' + z.kekse),
      el('p', null, 'Zählt laut zusammen, wie viele Kekse ihr alle habt.'),
      el('label', { class: 'dose-feld', for: 'dose-spieler' }, el('span', null, 'Wie viele spielen mit?'), spieler),
      el('label', { class: 'dose-feld', for: 'dose-summe' }, el('span', null, 'Kekse zusammen'), summe),
      ziel));
    screen.appendChild(el('button', { class: 'btn haupt breit', onclick: einzahlen }, '🍪 Kekse in die Dose!'));
    S.zeige('finale');
    S.sprich(d.intro);

    function einzahlen() {
      var n = Math.max(1, parseInt(spieler.value, 10) || 1);
      var k = parseInt(summe.value, 10);
      if (isNaN(k) || k < 0) { S.toast('Erst die Summe eintippen!'); return; }
      S.frage(el('div', null, el('h3', null, 'Sicher?'), el('p', null, k + ' Kekse von ' + n + ' Personen. Das lässt sich nicht mehr ändern.')),
        [{ text: 'Nochmal zählen' }, { text: 'Einzahlen!', klasse: 'haupt' }]).then(function (i) {
        if (i !== 1) return;
        z.doseSpieler = n; z.doseSumme = k;
        z.endeArt = k >= n * d.proPerson ? 'gut' : 'schlecht';
        S.speichern();
        S.endeZeigen();
      });
    }
  }

  // ---------- Ende ----------
  // Ablauf: Akira-Bild → Dialog bis zur Zeile mit umklappen: true → Bild wackelt und klappt
  // zum Good/Bad-Bild um → restlicher Dialog → großes „Frohe Weihnachten“ → Brief-Popup.
  S.endeZeigen = function () {
    var z = S.zustand;
    z.phase = 'ende'; S.speichern();
    var gut = z.endeArt !== 'schlecht';
    var screen = S.$('#s-ende');
    screen.innerHTML = '';

    var vb = S.grafik.bild('ende_versteck');
    var eb = S.grafik.bild(gut ? 'ende_gut' : 'ende_schlecht');
    var vorne = vb
      ? el('img', { src: vb.src, alt: 'Akira unter der Couch' })
      : el('div', { class: 'karte-ersatz' }, '🛋️', el('img', { class: 'akira', src: S.grafik.portraitUrl('akira'), alt: 'Akira' }), '🍗🥩🍰');
    var hinten = eb
      ? el('img', { src: eb.src, alt: gut ? 'Alle essen zusammen' : 'Akira hat alles gefressen' })
      : el('div', { class: 'karte-ersatz' }, gut ? '🍗🥳🎄' : '🐈💤🍕');
    var bildKarte = el('div', { class: 'ende-karte' },
      el('div', { class: 'ende-innen' }, el('div', { class: 'ende-seite vorne' }, vorne), el('div', { class: 'ende-seite hinten' }, hinten)));
    screen.appendChild(bildKarte);
    S.zeige('ende');

    if (z.endeGesehen) { bildKarte.classList.add('umgedreht'); schlussZeigen(); return; }

    var zeilen = gut ? S.finale.aufloesungGut : S.finale.aufloesungSchlecht;
    var k = -1;
    for (var i = 0; i < zeilen.length; i++) if (zeilen[i].umklappen) { k = i; break; }
    var vorher = k < 0 ? zeilen : zeilen.slice(0, k + 1);
    var nachher = k < 0 ? [] : zeilen.slice(k + 1);

    S.sprich(vorher)
      .then(function () {
        // Akira rückt und wackelt …
        bildKarte.classList.add('wackelt');
        return S.warte(1400);
      })
      .then(function () {
        // … und flip zum Endbild
        bildKarte.classList.remove('wackelt');
        bildKarte.classList.add('umgedreht');
        return S.warte(900);
      })
      .then(function () { return S.sprich(nachher); })
      .then(function () {
        z.endeGesehen = true; S.speichern();
        schlussZeigen();
      });

    function schlussZeigen() {
      var gruss = el('button', { class: 'frohe-weihnachten ' + (gut ? 'gut' : 'schlecht'), onclick: briefPopup },
        el('div', { class: 'fw-titel' }, 'Frohe Weihnachten!'),
        el('div', { class: 'fw-unter' }, gut ? 'Das Festmahl wurde gerettet! 🍗' : 'Akira hat das Festmahl geschnappt! 🍕'),
        el('div', { class: 'fw-tipp' }, 'Antippen 💌'));
      screen.appendChild(gruss);
    }
  };

  // ---------- Nachricht mit Passwort (Datum TT.MM.JJJJ) ----------
  function b64(t) { return Uint8Array.from(atob(t), function (c) { return c.charCodeAt(0); }); }
  function entschluesseln(g, pw) {
    var c = window.crypto && window.crypto.subtle;
    if (!c) return Promise.reject(new Error('kein WebCrypto'));
    return c.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey'])
      .then(function (basis) {
        return c.deriveKey({ name: 'PBKDF2', salt: b64(g.salt), iterations: g.iter, hash: 'SHA-256' }, basis, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      })
      .then(function (key) { return c.decrypt({ name: 'AES-GCM', iv: b64(g.iv) }, key, b64(g.daten)); })
      .then(function (buf) { return new TextDecoder().decode(buf); });
  }
  function alsDatum(wert) {
    var d = wert.replace(/\D/g, '').slice(0, 8);
    if (d.length > 4) return d.slice(0, 2) + '.' + d.slice(2, 4) + '.' + d.slice(4);
    if (d.length > 2) return d.slice(0, 2) + '.' + d.slice(2);
    return d;
  }
  function geheimSchloss(g) {
    var box = el('div', { class: 'brief-text geheim' });
    function frage() {
      box.innerHTML = '';
      var feld = el('input', { class: 'geheim-feld', type: 'text', inputmode: 'numeric', autocomplete: 'off', placeholder: 'TT.MM.JJJJ', maxlength: '10' });
      var knopf = el('button', { class: 'btn haupt breit', onclick: pruefen }, '🔓 Öffnen');
      feld.addEventListener('input', function () { feld.value = alsDatum(feld.value); });
      feld.addEventListener('keydown', function (e) { if (e.key === 'Enter') pruefen(); });
      box.appendChild(el('div', { class: 'geheim-frage' }, g.frage));
      box.appendChild(feld);
      box.appendChild(knopf);
      setTimeout(function () { feld.focus(); }, 50);
      function pruefen() {
        if (feld.value.length < 10) { feld.classList.add('wackeln'); setTimeout(function () { feld.classList.remove('wackeln'); }, 400); return; }
        knopf.disabled = true; knopf.textContent = '🔑 Moment …';
        entschluesseln(g, feld.value).then(function (t) {
          box.innerHTML = ''; box.className = 'brief-text'; box.textContent = t;
        }, function () {
          box.innerHTML = ''; box.className = 'brief-text';
          box.appendChild(el('div', null, g.falsch));
          box.appendChild(el('button', { class: 'btn zweit geheim-nochmal', onclick: function () { box.className = 'brief-text geheim'; frage(); } }, 'Nochmal versuchen'));
        });
      }
    }
    frage();
    return box;
  }

  // Brief-Popup: erst der Umschlag, nach Antippen die persönliche Nachricht von Kiki
  function briefPopup() {
    var z = S.zustand, f = S.figur(z.figur);
    var alt = document.querySelector('.brief-overlay');
    if (alt) alt.remove();
    var overlay = el('div', { class: 'brief-overlay' });
    var umschlag = el('button', { class: 'umschlag', onclick: oeffnen },
      el('div', { class: 'umschlag-symbol' }, '✉️'),
      el('div', { class: 'umschlag-text' }, 'Ein Brief an dich!'),
      el('div', { class: 'fw-tipp' }, 'Antippen zum Öffnen'));
    overlay.appendChild(umschlag);
    document.body.appendChild(overlay);

    function oeffnen() {
      var text = S.nachrichten[z.figur] || '';
      var geheim = S.geheimNachricht && S.geheimNachricht[z.figur];
      var kikiBild = S.grafik.bild('kiki_brief');
      var brief = el('div', { class: 'brief' },
        el('div', { class: 'brief-kopf' }, 'Für ' + f.name),
        geheim ? geheimSchloss(geheim) : el('div', { class: 'brief-text' + (text.indexOf('TODO') === 0 ? ' todo' : '') }, text));
      if (S.extraNachricht && S.extraNachricht[z.figur]) brief.appendChild(el('div', { class: 'brief-extra' }, S.extraNachricht[z.figur]));
      brief.appendChild(el('div', { class: 'brief-gruss' },
        el('div', { class: 'brief-unterschrift' }, 'gezeichnet Kiki'),
        el('img', { class: 'brief-kiki', src: kikiBild ? kikiBild.src : S.grafik.portraitUrl('kiki'), alt: 'Kiki' })));
      brief.appendChild(el('button', { class: 'btn haupt breit', onclick: function () { overlay.remove(); S.abspann(); } }, 'Schließen'));
      overlay.innerHTML = '';
      overlay.appendChild(brief);
      overlay.scrollTop = 0;
    }
  }

  // ---------- Abspann (nach dem Brief) ----------
  // Läuft langsam von selbst nach oben; sobald man selbst scrollt oder tippt, hört das auf.
  // Danach: alle Bilder zum Herunterladen und „Zurück zum Start“.
  var ABSPANN_BILDER = [
    ['ui/titel.png', 'Titelbild'],
    ['ui/kampf-005.png', 'Bobs Kampf'],
    ['ui/aufloesung_getraenke.jpg', 'Die Getränke'],
    ['ui/aufloesung_mara.jpg', 'Mara und der Keks'],
    ['ui/aufloesung_bebos.jpg', 'Akira & Lani'],
    ['ui/ende_versteck.jpg', 'Akira unter der Couch'],
    ['ui/ende_gut.jpg', 'Good Ending'],
    ['ui/ende_schlecht.jpg', 'Bad Ending']
  ];

  S.abspann = function () {
    var alt = document.querySelector('.abspann');
    if (alt) alt.remove();
    var rolle = el('div', { class: 'abspann-rolle' });
    var box = el('div', { class: 'abspann' }, rolle);

    function zeile(titel, wer) {
      rolle.appendChild(el('div', { class: 'abspann-block' },
        el('div', { class: 'abspann-titel' }, titel),
        el('div', { class: 'abspann-name' }, wer)));
    }
    rolle.appendChild(el('div', { class: 'abspann-abstand' }));
    rolle.appendChild(el('div', { class: 'abspann-gross' }, 'Kiki und das Geheimnis von Hotel Ela'));
    rolle.appendChild(el('div', { class: 'abspann-sub' }, 'Ein Weihnachts-Krimi für die Baby Mafia'));
    zeile('Idee, Geschichte, Rätsel & Figuren', 'Kiki');
    zeile('Bilder', 'Kiki, mit ChatGPT');
    zeile('Bildbearbeitung', 'Kiki, in Procreate');
    zeile('Programmierung & Schreibhilfe', 'Claude');
    zeile('Regie, Kekse & alles andere', 'Kiki');
    zeile('In den Hauptrollen', S.figuren.map(function (f) { return f.name; }).join(' · '));
    zeile('Als Mama Gordana', 'Gordana');
    zeile('Die Bebos', 'Akira · Luna · Lani');
    zeile('Kommissarin', 'Kiki');
    rolle.appendChild(el('div', { class: 'abspann-gross klein' }, 'Frohe Weihnachten 2026! 🎄'));

    // Galerie
    var galerie = el('div', { class: 'abspann-galerie' });
    var liste = ABSPANN_BILDER.slice();
    S.figuren.concat(Object.keys(S.npcs).map(function (k) { return { id: k, name: S.npcs[k].name }; }))
      .forEach(function (f) { if (S.grafik.bild('p_' + f.id)) liste.push(['portraits/' + f.id + '.png', f.name]); });
    liste.forEach(function (b) {
      var pfad = 'assets/' + b[0];
      galerie.appendChild(el('a', { class: 'abspann-bild', href: pfad, download: b[0].split('/').pop(), target: '_blank', rel: 'noopener' },
        el('img', { src: pfad, alt: b[1], loading: 'lazy' }),
        el('span', null, '⬇ ' + b[1])));
    });
    rolle.appendChild(el('div', { class: 'abspann-titel mitte' }, 'Alle Bilder zum Herunterladen'));
    rolle.appendChild(el('div', { class: 'abspann-tipp' }, 'Antippen zum Speichern (am Handy: Bild gedrückt halten → „Sichern“)'));
    rolle.appendChild(galerie);

    rolle.appendChild(el('button', { class: 'btn haupt breit', onclick: zumStart }, '↺ Zurück zum Start'));
    rolle.appendChild(el('div', { class: 'abspann-tipp' }, 'Spiel den Fall nochmal aus der Sicht einer anderen Figur.'));
    rolle.appendChild(el('div', { class: 'abspann-abstand klein' }));
    document.body.appendChild(box);

    // langsames Scrollen
    var laeuft = true, rest = 0, letzte = null;
    function stop() { laeuft = false; }
    ['touchstart', 'wheel', 'mousedown', 'keydown'].forEach(function (ev) { box.addEventListener(ev, stop, { passive: true }); });
    function schritt(t) {
      if (!laeuft) return;
      if (letzte !== null) {
        rest += (t - letzte) * 0.045; // ca. 45 px pro Sekunde
        var px = Math.floor(rest); rest -= px;
        box.scrollTop += px;
        if (box.scrollTop + box.clientHeight >= box.scrollHeight - 2) { laeuft = false; return; }
      }
      letzte = t;
      requestAnimationFrame(schritt);
    }
    setTimeout(function () { requestAnimationFrame(schritt); }, 1200);

    function zumStart() {
      // Nach dem Abspann geht es nur noch zum Start (Teo, 15.12.): kein Zurück, Spielstand wird gelöscht
      stop();
      S.loeschen();
      location.reload();
    }
  };
})();
