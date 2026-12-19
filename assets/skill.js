/* My Skill - motion mengikuti scroll (maju kalau turun, mundur kalau naik) · t.me/kepental */
(function () {
  var TEKS = 'MY SKILL';
  var SEC_ID = 'my-skill';

  function c01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function smooth(v) { return v * v * (3 - 2 * v); }
  function mix(a, b, t) { return a + (b - a) * t; }

  function kerangka() {
    var sec = document.createElement('section');
    sec.id = SEC_ID;
    sec.className = 'ms-section';
    sec.setAttribute('aria-label', 'My Skill');

    var huruf = TEKS.split('').map(function (c) {
      if (c === ' ') return '<tspan class="ms-sp"> </tspan>';
      return '<tspan' + (c === 'I' ? ' class="ms-i"' : '') + '>' + c + '</tspan>';
    }).join('');

    sec.innerHTML =
      '<div class="ms-sticky">' +
        '<span class="ms-kicker">Skills</span>' +
        '<div class="ms-stage">' +
          '<svg class="ms-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
            '<text class="ms-t" x="720" y="450" text-anchor="middle" dominant-baseline="central" textLength="980" lengthAdjust="spacingAndGlyphs">' + huruf + '</text>' +
          '</svg>' +
        '</div>' +
        '<p class="ms-list">HTML &middot; CSS &middot; JavaScript &middot; Python &middot; Go</p>' +
      '</div>';
    return sec;
  }

  var SEC, SVG, KICK, LIST;
  var fokusX = 820, fokusY = 450;
  var p = 0, t = 0, raf = 0, prev = 0;

  function ukurFokus() {
    var e = SEC && SEC.querySelector('.ms-i');
    if (!e) return;
    try {
      var b = e.getBBox();
      if (b.width > 0 && b.height > 0) { fokusX = b.x + b.width / 2; fokusY = b.y + b.height / 2; }
    } catch (err) { }
  }

  function hit() {
    var r = SEC.getBoundingClientRect();
    var vh = window.innerHeight || 1;
    return c01(-r.top / Math.max(1, r.height - vh));
  }

  function gambar() {
    if (!SVG) return;

    /* fase ngikutin video:
       0.00-0.18  masuk dari satu titik (kurva S)
       0.18-0.30  susut balik
       0.30-1.00  zoom gede (ease-out) */
    var skala, cx = 720, cy = 450;

    if (p < 0.18) {
      var a = smooth(c01(p / 0.18));
      skala = mix(0.045, 1, a);
    } else if (p < 0.30) {
      var b = smooth(c01((p - 0.18) / 0.12));
      skala = mix(1, 0.56, b);
    } else {
      var c = c01((p - 0.30) / 0.70);
      var eo = 1 - Math.pow(1 - c, 3);
      skala = 0.56 * Math.pow(16, eo);
      var qc = smooth(c01((p - 0.30) / 0.34));
      cx = mix(720, fokusX, qc);
      cy = mix(450, fokusY, qc);
    }

    var w = 1440 / skala, h = 900 / skala;
    SVG.setAttribute('viewBox',
      (cx - w / 2).toFixed(3) + ' ' + (cy - h / 2).toFixed(3) + ' ' + w.toFixed(3) + ' ' + h.toFixed(3));

    if (KICK) KICK.style.opacity = String(1 - c01(p / 0.12));
    if (LIST) LIST.style.opacity = String(c01((p - 0.10) / 0.12) * (1 - c01((p - 0.34) / 0.1)));
  }

  function loop(now) {
    var dt = prev ? Math.min(64, now - prev) : 16;
    prev = now;
    var k = 1 - Math.pow(0.0015, dt / 1000);
    p += (t - p) * k;
    if (Math.abs(t - p) < 0.0004) p = t;
    gambar();
    if (p !== t) raf = requestAnimationFrame(loop);
    else { raf = 0; prev = 0; }
  }

  function ukur() {
    if (!SEC) return;
    t = hit();
    if (!raf) { raf = requestAnimationFrame(loop); }
  }

  function pasang() {
    if (document.getElementById(SEC_ID)) return true;
    var ref = document.querySelector('.contact-root-section') || document.getElementById('Contact');
    if (!ref || !ref.parentNode) return false;

    SEC = kerangka();
    ref.parentNode.insertBefore(SEC, ref);
    SVG = SEC.querySelector('.ms-svg');
    KICK = SEC.querySelector('.ms-kicker');
    LIST = SEC.querySelector('.ms-list');

    ukurFokus();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ukurFokus);

    t = p = hit();
    gambar();

    window.addEventListener('scroll', ukur, { passive: true });
    window.addEventListener('resize', function () { ukurFokus(); t = p = hit(); gambar(); }, { passive: true });
    return true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang);
  else pasang();

  var n = 0;
  var tmr = setInterval(function () {
    pasang();
    if (++n > 120) {
      clearInterval(tmr);
      setInterval(pasang, 1500);
    }
  }, 250);
})();
