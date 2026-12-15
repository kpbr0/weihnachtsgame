// Grafiken: echte PNGs laden, falls vorhanden – sonst Platzhalter zeichnen
(function () {
  'use strict';
  var S = window.SPIEL;
  var bilder = {};      // geladene PNGs
  var platzhalter = {}; // erzeugte Platzhalter-Bilder (data-URLs)

  function lade(pfad) {
    return new Promise(function (res) {
      var i = new Image();
      i.onload = function () { res(i); };
      i.onerror = function () { res(null); };
      i.src = pfad;
    });
  }

  S.grafik = {
    vorladen: function () {
      var ids = S.figuren.map(function (f) { return f.id; }).concat(Object.keys(S.npcs).filter(function (k) { return k !== 'erzaehler'; }));
      var jobs = [];
      ids.forEach(function (id) {
        jobs.push(lade('assets/portraits/' + id + '.png').then(function (i) { if (i) bilder['p_' + id] = i; }));
        jobs.push(lade('assets/sprites/' + id + '.png').then(function (i) { if (i) bilder['s_' + id] = i; }));
        (S.person(id).mimik || []).forEach(function (m) {
          jobs.push(lade('assets/portraits/' + id + '_' + m + '.png').then(function (i) { if (i) bilder['p_' + id + '_' + m] = i; }));
        });
      });
      // Titelbild extra: ist groß, darf beim ersten Laden etwas länger brauchen
      var titelJob = lade('assets/ui/titel.png').then(function (i) { if (i) bilder.titel = i; });
      jobs.push(lade('assets/ui/gruppenbild.png').then(function (i) { if (i) bilder.gruppenbild = i; }));
      // Szenenbilder fürs Finale und Ende (assets/ui/<name>.jpg)
      ['aufloesung_getraenke', 'aufloesung_mara', 'aufloesung_bebos', 'ende_versteck', 'ende_gut', 'ende_schlecht'].forEach(function (n) {
        jobs.push(lade('assets/ui/' + n + '.jpg').then(function (i) { if (i) bilder[n] = i; }));
      });
      // Kiki freigestellt (ohne Hintergrund) für den Brief am Ende
      jobs.push(lade('assets/portraits/kiki_brief.png').then(function (i) { if (i) bilder.kiki_brief = i; }));
      // nicht ewig warten (z. B. langsames WLAN)
      return Promise.race([Promise.all(jobs), S.warte(4000)]).then(function () { return Promise.race([titelJob, S.warte(8000)]); });
    },
    // mimik (optional): z. B. 'mad' → portraits/<id>_mad.png, sonst das normale Porträt
    portraitUrl: function (id, mimik) {
      if (id === 'spieler') id = S.zustand.figur;
      if (mimik && bilder['p_' + id + '_' + mimik]) return bilder['p_' + id + '_' + mimik].src;
      if (bilder['p_' + id]) return bilder['p_' + id].src;
      if (!platzhalter[id]) platzhalter[id] = zeichnePortrait(id);
      return platzhalter[id];
    },
    sprite: function (id) { return bilder['s_' + id] || null; },
    bild: function (name) { return bilder[name] || null; }
  };

  function dunkler(hex, f) {
    var n = parseInt(hex.slice(1), 16);
    var r = Math.round(((n >> 16) & 255) * f), g = Math.round(((n >> 8) & 255) * f), b = Math.round((n & 255) * f);
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  // Einfaches Pixel-Porträt 64×64, groß skaliert angezeigt
  function zeichnePortrait(id) {
    var p = S.person(id);
    var c = document.createElement('canvas');
    c.width = c.height = 64;
    var g = c.getContext('2d');
    g.fillStyle = dunkler(p.farbe || '#888888', 0.45);
    g.fillRect(0, 0, 64, 64);
    if (p.katze) {
      g.fillStyle = p.farbe;
      g.beginPath(); g.moveTo(14, 28); g.lineTo(18, 8); g.lineTo(28, 20); g.fill();
      g.beginPath(); g.moveTo(50, 28); g.lineTo(46, 8); g.lineTo(36, 20); g.fill();
      g.fillRect(12, 18, 40, 30);
      g.fillRect(16, 46, 32, 6);
      g.fillStyle = '#2a8a3a'; g.fillRect(20, 28, 6, 6); g.fillRect(38, 28, 6, 6);
      g.fillStyle = '#111'; g.fillRect(22, 29, 2, 4); g.fillRect(40, 29, 2, 4);
      g.fillStyle = '#e88'; g.fillRect(30, 37, 4, 3);
      g.fillStyle = '#333'; g.fillRect(6, 38, 14, 1); g.fillRect(44, 38, 14, 1); g.fillRect(6, 42, 14, 1); g.fillRect(44, 42, 14, 1);
    } else {
      g.fillStyle = p.farbe; g.fillRect(10, 48, 44, 16);              // Schultern
      g.fillStyle = '#f1c9a5'; g.fillRect(18, 14, 28, 30);            // Gesicht
      g.fillStyle = p.haar || '#3a2a1a'; g.fillRect(16, 8, 32, 10); g.fillRect(14, 12, 6, 18); g.fillRect(44, 12, 6, 18);
      g.fillStyle = '#222'; g.fillRect(24, 26, 4, 5); g.fillRect(36, 26, 4, 5);
      g.fillStyle = '#b55'; g.fillRect(28, 37, 8, 2);
      if (id === 'kiki') { // Detektivhut
        g.fillStyle = '#6b4a2a'; g.fillRect(12, 6, 40, 5); g.fillRect(18, 0, 28, 8);
        g.fillStyle = '#c33'; g.fillRect(18, 5, 28, 2);
      }
      if (id === 'romano') { g.fillStyle = '#222'; g.fillRect(21, 24, 10, 1); g.fillRect(33, 24, 10, 1); g.fillRect(21, 24, 1, 8); g.fillRect(30, 24, 1, 8); g.fillRect(33, 24, 1, 8); g.fillRect(42, 24, 1, 8); g.fillRect(21, 31, 10, 1); g.fillRect(33, 31, 10, 1); }
    }
    // Name
    g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, 55, 64, 9);
    g.fillStyle = '#fff'; g.font = 'bold 8px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(p.name.toUpperCase(), 32, 60);
    // scharf auf 256 vergrößern, damit Porträts überall glatt angezeigt werden können
    var gross = document.createElement('canvas');
    gross.width = gross.height = 256;
    var gg = gross.getContext('2d');
    gg.imageSmoothingEnabled = false;
    gg.drawImage(c, 0, 0, 256, 256);
    return gross.toDataURL();
  }

  // Figur auf der Karte zeichnen (Sprite-Sheet 32×128: Reihen unten, links, rechts, oben)
  var RICHTUNG = { unten: 0, links: 1, rechts: 2, oben: 3 };
  S.grafik.zeichneFigur = function (g, id, x, fussY, richtung, wippen) {
    var sheet = S.grafik.sprite(id);
    var dy = wippen ? -1 : 0;
    if (sheet) {
      var reihe = RICHTUNG[richtung] || 0;
      var proReihe = sheet.width >= 96 ? 3 : 1;
      var bild = proReihe === 3 ? (wippen ? 1 + (Math.floor(Date.now() / 150) % 2) : 0) : 0;
      g.drawImage(sheet, bild * 32, reihe * 32, 32, 32, Math.round(x - 16), Math.round(fussY - 32 + dy), 32, 32);
      return;
    }
    var p = S.person(id);
    x = Math.round(x); fussY = Math.round(fussY + dy);
    if (p.katze) {
      var gross = id === 'akira';
      var w = gross ? 18 : 14, h = gross ? 11 : 9;
      g.fillStyle = p.farbe;
      g.fillRect(x - w / 2, fussY - h, w, h - 2);                 // Körper
      g.fillRect(x - w / 2, fussY - 2, 3, 2); g.fillRect(x + w / 2 - 3, fussY - 2, 3, 2); // Pfoten
      var kx = richtung === 'links' ? x - w / 2 - 4 : x + w / 2 - 4;
      g.fillRect(kx, fussY - h - 6, 8, 7);                       // Kopf
      g.fillRect(kx, fussY - h - 8, 2, 2); g.fillRect(kx + 6, fussY - h - 8, 2, 2); // Ohren
      var sx = richtung === 'links' ? x + w / 2 : x - w / 2 - 2;
      g.fillRect(sx, fussY - h - 4, 2, 6);                       // Schwanz
      g.fillStyle = '#111'; g.fillRect(kx + 2, fussY - h - 4, 1, 1); g.fillRect(kx + 5, fussY - h - 4, 1, 1);
      return;
    }
    // Farben und Merkmale aus Kikis Porträts (data/figuren.js)
    var kl = p.kleidung || p.farbe, hr = p.haar || '#3a2a1a', vorn = richtung === 'unten';
    var links = richtung === 'links', rechts = richtung === 'rechts', oben = richtung === 'oben';
    g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x - 8, fussY - 1, 16, 2);
    g.fillStyle = '#3a3a4a'; g.fillRect(x - 5, fussY - 8, 4, 8); g.fillRect(x + 1, fussY - 8, 4, 8); // Beine
    g.fillStyle = kl; g.fillRect(x - 7, fussY - 20, 14, 13);                                        // Oberteil
    if (vorn && p.hemd) { g.fillStyle = p.hemd; g.fillRect(x - 2, fussY - 20, 4, 6); }             // Hemd unterm Blazer
    if (vorn && p.krawatte) { g.fillStyle = p.krawatte; g.fillRect(x - 1, fussY - 19, 2, 6); }
    g.fillStyle = p.haut || '#f1c9a5'; g.fillRect(x - 6, fussY - 31, 12, 11);                       // Kopf
    g.fillStyle = hr;
    if (p.frisur !== 'glatze') g.fillRect(x - 7, fussY - 33, 14, 4);
    var lang = p.frisur === 'lang';
    if (oben) { if (p.frisur === 'glatze') g.fillRect(x - 6, fussY - 27, 12, 5); else g.fillRect(x - 6, fussY - 31, 12, lang ? 14 : 9); }
    else if (links) g.fillRect(x + 2, fussY - 31, 5, lang ? 13 : 7);
    else if (rechts) g.fillRect(x - 7, fussY - 31, 5, lang ? 13 : 7);
    else if (p.frisur === 'glatze') { g.fillRect(x - 7, fussY - 29, 1, 5); g.fillRect(x + 6, fussY - 29, 1, 5); }
    else if (lang) { g.fillRect(x - 8, fussY - 31, 2, 13); g.fillRect(x + 6, fussY - 31, 2, 13); }
    if (p.frisur === 'dutt') g.fillRect(x - 3, fussY - 37, 6, 4);
    if (!oben) {
      g.fillStyle = '#222';
      if (links) g.fillRect(x - 4, fussY - 26, 2, 2);
      else if (rechts) g.fillRect(x + 2, fussY - 26, 2, 2);
      else { g.fillRect(x - 4, fussY - 26, 2, 2); g.fillRect(x + 2, fussY - 26, 2, 2); }
      if (p.bart) {
        g.fillStyle = p.bart;
        if (links) g.fillRect(x - 6, fussY - 23, 7, 3);
        else if (rechts) g.fillRect(x - 1, fussY - 23, 7, 3);
        else g.fillRect(x - 5, fussY - 23, 10, 3);
      }
      if (p.brille) {
        g.fillStyle = p.brille;
        var glas = function (gx) { g.fillRect(gx, fussY - 27, 4, 1); g.fillRect(gx, fussY - 24, 4, 1); g.fillRect(gx, fussY - 27, 1, 4); g.fillRect(gx + 3, fussY - 27, 1, 4); };
        if (links) glas(x - 5); else if (rechts) glas(x + 1);
        else { glas(x - 5); glas(x + 1); }
      }
      if (vorn && p.ohrringe) { g.fillStyle = p.ohrringe; g.fillRect(x - 7, fussY - 24, 1, 2); g.fillRect(x + 6, fussY - 24, 1, 2); }
    }
    if (p.muetze) { // Kikis karierte Mütze
      g.fillStyle = p.muetze; g.fillRect(x - 8, fussY - 36, 16, 5);
      g.fillStyle = dunkler(p.muetze, 0.7);
      for (var mx = -7; mx < 8; mx += 3) g.fillRect(x + mx, fussY - 36, 1, 5);
      g.fillRect(x - 8, fussY - 34, 16, 1);
    }
    // Anfangsbuchstabe auf dem Oberteil (nicht über Hemd/Krawatte)
    if (!(vorn && (p.hemd || p.krawatte))) {
      var n = parseInt(kl.slice(1), 16);
      var hell = ((n >> 16) & 255) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11 > 150;
      g.fillStyle = hell ? '#333' : '#fff'; g.font = 'bold 8px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(p.name.charAt(0), x, fussY - 13);
    }
  };
})();
