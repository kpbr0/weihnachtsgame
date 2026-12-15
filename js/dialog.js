// Dialoge mit Porträt: Tippen = weiter
(function () {
  'use strict';
  var S = window.SPIEL;

  // zeilen: [{ wer, text }] → Promise, wenn alle Zeilen durch sind
  S.sprich = function (zeilen) {
    return new Promise(function (fertig) {
      if (!zeilen || !zeilen.length) { fertig(); return; }
      var box = S.$('#dialog'), bild = S.$('#dialog-bild'), name = S.$('#dialog-name'), text = S.$('#dialog-text');
      var i = 0, timer = null, voll = false, ganz = '';

      function zeige() {
        var z = zeilen[i], wer = z.wer || 'erzaehler', p = S.person(wer);
        var erz = wer === 'erzaehler';
        box.classList.toggle('erzaehler', erz);
        bild.hidden = erz;
        name.hidden = erz;
        if (!erz) {
          bild.src = S.grafik.portraitUrl(wer, z.mimik);
          name.textContent = p.name;
          name.style.background = p.farbe || '#555';
        }
        ganz = S.ersetze(z.text);
        text.textContent = '';
        voll = false;
        var n = 0;
        clearInterval(timer);
        timer = setInterval(function () {
          n += 2;
          text.textContent = ganz.slice(0, n);
          if (n >= ganz.length) { clearInterval(timer); voll = true; }
        }, 28);
      }
      function weiter(ev) {
        if (ev) { ev.preventDefault(); ev.stopPropagation(); }
        if (!voll) { clearInterval(timer); text.textContent = ganz; voll = true; return; }
        i++;
        if (i >= zeilen.length) {
          box.hidden = true;
          box.onclick = null;
          fertig();
        } else zeige();
      }
      box.onclick = weiter;
      box.hidden = false;
      zeige();
    });
  };
})();
