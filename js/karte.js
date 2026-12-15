// Das Haus „Hotel Ela“ als Querschnitt auf einem Canvas. Tippen = hinlaufen.
(function () {
  'use strict';
  var S = window.SPIEL;
  var W = 360, H = 600;
  var TREPPE_X = 306;
  var STOCK = {
    dach:   { oben: 62,  boden: 140, xmin: 70, xmax: 318, name: 'Dachgeschoss' },
    og2:    { oben: 140, boden: 262, xmin: 22, xmax: 338, name: '2. OG · Hotel Ela' },
    og1:    { oben: 262, boden: 372, xmin: 22, xmax: 338, name: '1. OG · Gordana' },
    eg:     { oben: 372, boden: 466, xmin: 22, xmax: 338, name: 'Erdgeschoss · Flur' },
    keller: { oben: 490, boden: 586, xmin: 22, xmax: 338, name: 'Keller' }
  };

  var canvas, g, skala = 1, laeuft = false, letzte = 0;
  var spieler = { stock: 'og2', x: 270, y: 0, richtung: 'unten', weg: [], ziel: null, bewegt: false };
  var schnee = [];
  var hintergrund = null; // vorgerenderte Karte (spart Rechenzeit auf alten Handys)

  function bodenY(stock) { return STOCK[stock].boden; }

  S.karte = {
    init: function () {
      canvas = S.$('#karte');
      g = canvas.getContext('2d');
      for (var i = 0; i < 40; i++) schnee.push({ x: Math.random() * W, y: Math.random() * 60, v: 6 + Math.random() * 10 });
      canvas.addEventListener('pointerdown', tippen);
      window.addEventListener('resize', groesse);
      groesse();
    },
    aktiv: function (an) {
      if (an && !laeuft) { laeuft = true; groesse(); letzte = performance.now(); requestAnimationFrame(schleife); }
      if (!an) laeuft = false;
      if (an) S.karte.infoAktualisieren();
    },
    setzeSpieler: function (pos) {
      var p = pos || S.kartenDaten.start;
      spieler.stock = p.stock; spieler.x = p.x; spieler.y = bodenY(p.stock);
      spieler.weg = []; spieler.ziel = null; spieler.richtung = 'unten';
    },
    infoAktualisieren: function () {
      var z = S.zustand, info = S.$('#karte-info');
      var q = S.quests[z.figur];
      S.$('#btn-finale').hidden = !z.questFertig;
      if (!q) { info.textContent = ''; return; }
      if (!z.questFertig) info.textContent = 'Dein Fall: ' + q.ortName + ' – tippe auf das gelbe Ausrufezeichen!';
      else info.textContent = '✅ Quest geschafft! Vergleicht eure Hinweise – dann „Zum Finale“.';
    }
  };

  function groesse() {
    if (!canvas) return;
    var box = canvas.parentElement;
    var aw = box.clientWidth, ah = box.clientHeight;
    if (!aw || !ah) return;
    skala = Math.min(aw / W, ah / H);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.width = Math.floor(W * skala) + 'px';
    canvas.style.height = Math.floor(H * skala) + 'px';
    canvas.width = Math.floor(W * skala * dpr);
    canvas.height = Math.floor(H * skala * dpr);
    g.setTransform(skala * dpr, 0, 0, skala * dpr, 0, 0);
    g.imageSmoothingEnabled = false;
    hintergrund = null;
  }

  // ---------- Eingabe ----------
  function tippen(ev) {
    ev.preventDefault();
    var r = canvas.getBoundingClientRect();
    var x = (ev.clientX - r.left) / r.width * W;
    var y = (ev.clientY - r.top) / r.height * H;
    var z = S.zustand;

    // 1. Person angetippt?
    var npcs = S.hausNpcs();
    for (var i = 0; i < npcs.length; i++) {
      var n = npcs[i], b = bodenY(n.stock);
      if (Math.abs(x - n.x) < 15 && y > b - 40 && y < b + 6) {
        var seite = spieler.stock === n.stock && spieler.x > n.x ? 1 : -1;
        if (n.x + seite * 20 < STOCK[n.stock].xmin) seite = 1;
        laufeZu(n.stock, n.x + seite * 20, { art: 'npc', id: n.id, x: n.x });
        return;
      }
    }
    // 2. Quest-Ort angetippt?
    var q = S.quests[z.figur];
    if (q && !z.questFertig) {
      var ort = S.kartenDaten.orte[q.ort], ob = bodenY(ort.stock);
      if (Math.abs(x - ort.x) < 24 && y > ob - 70 && y < ob + 6) {
        laufeZu(ort.stock, ort.x, { art: 'quest' });
        return;
      }
    }
    // 3. Irgendwo auf einem Stockwerk
    var keys = Object.keys(STOCK);
    for (var k = 0; k < keys.length; k++) {
      var s = STOCK[keys[k]];
      if (y >= s.oben && y <= s.boden + 8) {
        laufeZu(keys[k], Math.max(s.xmin, Math.min(s.xmax, x)), null);
        return;
      }
    }
  }

  function laufeZu(stock, x, ziel) {
    var weg = [];
    var start = spieler.stock;
    // Gerade auf der Treppe? Erst zurück auf den Boden des aktuellen Stockwerks
    if (Math.abs(spieler.y - bodenY(start)) > 1) weg.push({ x: TREPPE_X, y: bodenY(start) });
    if (stock !== start) {
      weg.push({ x: TREPPE_X, y: bodenY(start) });
      weg.push({ x: TREPPE_X, y: bodenY(stock), stock: stock });
    }
    weg.push({ x: x, y: bodenY(stock), stock: stock });
    spieler.weg = weg;
    spieler.ziel = ziel;
  }

  function aktualisieren(dt) {
    spieler.bewegt = false;
    if (!spieler.weg.length) return;
    var p = spieler.weg[0];
    var dx = p.x - spieler.x, dy = p.y - spieler.y;
    var dist = Math.sqrt(dx * dx + dy * dy);
    var schritt = (S.einstellungen.laufTempo || 120) * dt;
    if (Math.abs(dy) > 0.5) spieler.richtung = dy < 0 ? 'oben' : 'unten';
    else if (Math.abs(dx) > 0.5) spieler.richtung = dx < 0 ? 'links' : 'rechts';
    if (dist <= schritt) {
      spieler.x = p.x; spieler.y = p.y;
      if (p.stock) spieler.stock = p.stock;
      spieler.weg.shift();
      if (!spieler.weg.length) angekommen();
    } else {
      spieler.x += dx / dist * schritt;
      spieler.y += dy / dist * schritt;
      spieler.bewegt = true;
    }
  }

  function angekommen() {
    var ziel = spieler.ziel;
    spieler.ziel = null;
    S.zustand.pos = { stock: spieler.stock, x: Math.round(spieler.x) };
    S.speichern();
    if (!ziel) return;
    if (ziel.art === 'npc') {
      spieler.richtung = ziel.x > spieler.x ? 'rechts' : 'links';
      S.redeMitNpc(ziel.id);
    } else if (ziel.art === 'quest') {
      spieler.richtung = 'oben';
      S.quest.betreten();
    }
  }

  // ---------- Zeichnen ----------
  function schleife(t) {
    if (!laeuft) return;
    var dt = Math.min(0.05, (t - letzte) / 1000);
    letzte = t;
    aktualisieren(dt);
    zeichnen(t);
    requestAnimationFrame(schleife);
  }

  function rect(f, x, y, w, h) { g.fillStyle = f; g.fillRect(x, y, w, h); }
  function text(t, x, y, farbe, groesse, ausr) {
    g.fillStyle = farbe; g.font = 'bold ' + (groesse || 8) + 'px monospace';
    g.textAlign = ausr || 'left'; g.textBaseline = 'top'; g.fillText(t, x, y);
  }

  function zeichneHintergrund() {
    // Himmel
    var hg = g.createLinearGradient(0, 0, 0, 480);
    hg.addColorStop(0, '#0d1633'); hg.addColorStop(1, '#2c3a66');
    g.fillStyle = hg; g.fillRect(0, 0, W, 480);
    for (var i = 0; i < 30; i++) rect('#c8d0ff', (i * 97) % W, (i * 53) % 120, 1, 1);
    // Mond
    g.fillStyle = '#f4eec8'; g.beginPath(); g.arc(30, 22, 9, 0, Math.PI * 2); g.fill(); g.fillStyle = '#16214a'; g.beginPath(); g.arc(35, 19, 8, 0, Math.PI * 2); g.fill();
    // Erde + Keller
    rect('#4a3524', 0, 470, W, 130);
    rect('#5b4330', 0, 470, W, 4);
    rect('#f2f6ff', 0, 466, W, 4); // Schnee am Boden
    // Dach (Mansarde)
    g.fillStyle = '#7a2f2f';
    g.beginPath(); g.moveTo(4, 142); g.lineTo(64, 56); g.lineTo(296, 56); g.lineTo(356, 142); g.closePath(); g.fill();
    g.fillStyle = '#f2f6ff';
    g.beginPath(); g.moveTo(4, 142); g.lineTo(64, 56); g.lineTo(296, 56); g.lineTo(356, 142); g.lineTo(346, 142); g.lineTo(292, 62); g.lineTo(68, 62); g.lineTo(14, 142); g.closePath(); g.fill();
    rect('#f2f6ff', 64, 50, 232, 8);
    // Schornstein
    rect('#6a4a3a', 230, 30, 16, 26); rect('#f2f6ff', 228, 28, 20, 4);
    // Hauswand
    rect('#b56a4a', 10, 140, 340, 330);
    // Räume
    raum(72, 66, 246, 74, '#d9c7a3');                    // Dach innen
    raum(16, 146, 84, 116, '#f1e3c4');                   // Küche
    raum(104, 146, 92, 116, '#e8d6e6');                  // Wohnzimmer
    raum(200, 146, 80, 116, '#d6e2ef');                  // Schlafzimmer
    raum(16, 268, 264, 104, '#efd9c0');                  // Gordana
    raum(16, 378, 264, 88, '#d8d2c4');                   // Flur
    raum(16, 494, 264, 92, '#9a9a96');                   // Keller
    // Treppenhaus
    rect('#5a4636', 284, 66, 50, 520);
    for (var s = 70; s < 586; s += 8) rect('#7a6450', 286, s, 46, 3);
    rect('#8a7058', 284, 140, 50, 3); rect('#8a7058', 284, 262, 50, 3); rect('#8a7058', 284, 372, 50, 3); rect('#8a7058', 284, 466, 50, 3);
    // Böden
    [140, 262, 372, 466, 586].forEach(function (y) { rect('#6b4a2a', 14, y, 272, 4); });

    // --- Möbel Dach: Sessel, Fernseher, Aschenbecher
    rect('#7a4a8a', 120, 118, 26, 22); rect('#5a3a6a', 120, 108, 6, 32);
    rect('#222', 190, 100, 34, 22); rect('#3a6aaa', 192, 102, 30, 18); rect('#111', 200, 132, 18, 8);
    rect('#999', 96, 134, 10, 4);
    text('Raucherzimmer', 80, 70, '#5a3a20', 7);
    // --- Küche: Kühlschrank, Herd, Stuhl
    rect('#f4f6f8', 22, 186, 24, 76); rect('#c8ccd2', 22, 214, 24, 2); rect('#8a8f96', 40, 192, 2, 14); rect('#8a8f96', 40, 222, 2, 16);
    rect('#555', 56, 230, 30, 32); rect('#333', 58, 226, 26, 4);
    text('Küche', 20, 150, '#6a4a2a', 7);
    // --- Wohnzimmer: Sofa, Weihnachtsbaum
    rect('#8a3a3a', 110, 240, 44, 16); rect('#6a2a2a', 110, 232, 44, 10);
    g.fillStyle = '#2a7a3a'; g.beginPath(); g.moveTo(176, 200); g.lineTo(162, 252); g.lineTo(190, 252); g.closePath(); g.fill();
    rect('#5a3a1a', 174, 252, 4, 10); rect('#ffd84a', 174, 196, 4, 4);
    rect('#e33', 170, 220, 3, 3); rect('#3ae', 180, 236, 3, 3); rect('#fd4', 168, 242, 3, 3);
    text('Wohnzimmer', 108, 150, '#6a4a5a', 7);
    // --- Schlafzimmer: Bett, Badezimmertür
    rect('#6b4a2a', 206, 240, 52, 18); rect('#f4f4f4', 208, 234, 48, 8); rect('#7aa0d8', 222, 234, 34, 8);
    rect('#a07850', 262, 196, 16, 62); text('Bad', 262, 186, '#3a4a6a', 7);
    text('Schlafzimmer', 204, 150, '#3a4a6a', 7);
    // --- Gordana: Herd mit Topf, Tisch, Balkonkiste
    rect('#555', 160, 336, 34, 36); rect('#bbb', 166, 324, 22, 12); rect('#888', 164, 322, 26, 3);
    rect('#a0703a', 220, 348, 44, 6); rect('#a0703a', 224, 354, 4, 18); rect('#a0703a', 256, 354, 4, 18);
    text('Gordanas Wohnung', 20, 272, '#7a4a2a', 7);
    // --- Flur: Haustür, Briefkästen, Fußmatte
    rect('#5a3a1a', 20, 410, 30, 56); rect('#7a5a3a', 23, 413, 24, 50); rect('#d8b84a', 42, 438, 3, 3);
    rect('#888', 90, 410, 30, 16); rect('#666', 92, 413, 8, 4); rect('#666', 102, 413, 8, 4); rect('#666', 112, 413, 6, 4);
    rect('#8a5a3a', 18, 462, 34, 4);
    text('Flur', 60, 382, '#4a4a4a', 7);
    // --- Keller: Router, Kisten, Fahrrad
    rect('#222', 96, 556, 30, 12); rect('#444', 100, 546, 2, 10); rect('#444', 120, 546, 2, 10);
    rect('#9a7a4a', 180, 556, 30, 30); rect('#8a6a3a', 214, 566, 22, 20); rect('#9a7a4a', 186, 536, 20, 20);
    text('Keller', 20, 498, '#333', 7);
    // Stockwerksnamen
    text('2. OG', 338, 146, '#ffe9c0', 7, 'right');
    text('1. OG', 338, 268, '#ffe9c0', 7, 'right');
    text('EG', 338, 378, '#ffe9c0', 7, 'right');
    text('DG', 338, 120, '#ffe9c0', 7, 'right');
    text('UG', 338, 494, '#ffe9c0', 7, 'right');
  }
  function raum(x, y, w, h, farbe) {
    rect(farbe, x, y, w, h);
    rect('rgba(0,0,0,.06)', x, y, w, 6);
  }

  function zeichnen(t) {
    // Statische Karte einmal in ein Offscreen-Canvas rendern
    if (!hintergrund) {
      hintergrund = document.createElement('canvas');
      hintergrund.width = canvas.width; hintergrund.height = canvas.height;
      var alt = g;
      g = hintergrund.getContext('2d');
      g.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
      g.imageSmoothingEnabled = false;
      zeichneHintergrund();
      g = alt;
    }
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(hintergrund, 0, 0); g.restore();

    var sek = t / 1000;
    // Schnee
    g.fillStyle = '#ffffff';
    schnee.forEach(function (f) {
      f.y += f.v / 60; if (f.y > 140) { f.y = -4; f.x = Math.random() * W; }
      g.fillRect(f.x + Math.sin(sek + f.x) * 2, f.y, 2, 2);
    });
    // Router-Licht
    rect(Math.floor(sek * 2) % 2 ? '#3f3' : '#131', 100, 560, 3, 3);
    // Dampf aus Gordanas Topf
    g.fillStyle = 'rgba(255,255,255,.6)';
    for (var d = 0; d < 3; d++) { var dy = (sek * 12 + d * 8) % 24; g.fillRect(172 + d * 5 + Math.sin(sek * 3 + d) * 2, 318 - dy, 3, 3); }
    // Rauch bei Gordana im Flur
    var gd = S.kartenDaten.npcs.filter(function (n) { return n.id === 'gordana'; })[0];
    if (gd) for (var r = 0; r < 2; r++) { var ry = (sek * 10 + r * 10) % 20; g.fillStyle = 'rgba(220,220,220,' + (0.7 - ry / 30) + ')'; g.fillRect(gd.x + 8 + Math.sin(sek * 2 + r) * 2, bodenY('eg') - 28 - ry, 3, 3); }

    // Quest-Marker
    var z = S.zustand, q = S.quests[z.figur];
    if (q && !z.questFertig) {
      var ort = S.kartenDaten.orte[q.ort];
      var by = bodenY(ort.stock) - 54 + Math.sin(sek * 4) * 3;
      rect('#000', ort.x - 8, by - 1, 16, 18);
      rect('#ffd84a', ort.x - 7, by, 14, 16);
      rect('#000', ort.x - 1, by + 3, 3, 7); rect('#000', ort.x - 1, by + 12, 3, 2);
      rect('#ffd84a', ort.x - 2, by + 16, 4, 3);
    }

    // Figuren (von hinten nach vorne)
    S.hausNpcs().forEach(function (n) {
      var b = bodenY(n.stock);
      var richtung = n.id === 'kiki' ? (spieler.x < n.x && spieler.stock === n.stock ? 'links' : 'rechts') : 'unten';
      var wipp = S.person(n.id).katze && n.id === 'lani' ? Math.floor(sek * 6) % 2 === 0 : false;
      S.grafik.zeichneFigur(g, n.id, n.x, b, richtung, wipp);
      text(S.person(n.id).name, n.x, b + 4, '#fff8e0', 6, 'center');
      // Sprechblase bei Kiki, wenn Quest fertig
      if (n.id === 'kiki' && z.questFertig) {
        rect('#fff', n.x - 7, b - 56 + Math.sin(sek * 4) * 2, 14, 10);
        text('…', n.x, b - 56 + Math.sin(sek * 4) * 2, '#000', 8, 'center');
      }
    });
    S.grafik.zeichneFigur(g, z.figur, spieler.x, spieler.y, spieler.richtung, spieler.bewegt && Math.floor(sek * 8) % 2 === 0);
    // Pfeil über dem Spieler
    rect('#ffd84a', spieler.x - 2, spieler.y - 44 + Math.sin(sek * 5) * 2, 4, 3);
  }
})();
