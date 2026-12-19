/* My Skill - showcase horizontal scroll-driven (versi v3, mulus tanpa cut) · t.me/kepental */
(function () {
  var ID = 'my-skill';
  var DATA = [
    { n: '01', nama: 'HTML',   t: 'struktur & semantik',   c: '#e34c26', f: 'k1' },
    { n: '02', nama: 'CSS',    t: 'layout & animasi',      c: '#7c4dff', f: 'k2' },
    { n: '03', nama: 'JavaScript', t: 'interaktif & logic web', c: '#f1d21a', f: 'k3' },
    { n: '04', nama: 'Python', t: 'scripting & otomasi',   c: '#3572A5', f: 'k4' },
    { n: '05', nama: 'Go',     t: 'backend & CLI',         c: '#00ADD8', f: 'k5' },
    { n: '06', nama: 'VinnDev',t: 'portofolio ini',        c: '#5865F2', f: 'k6' }
  ];

  function c01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function smooth(v) { v = c01(v); return v * v * (3 - 2 * v); }
  function mix(a, b, x) { return a + (b - a) * x; }

  var SEC, STICKY, TRACK, WORD, BAR, CARDS = [];
  var p = 0, t = 0, raf = 0, prev = 0;
  var maxShift = 0;

  function kartu(d, i) {
    return '<article class="ms-card" style="--c:' + d.c + '">' +
      '<div class="ms-card-img"><img src="assets/skill/' + d.f + '.webp" alt="' + d.nama + '" loading="lazy" decoding="async"></div>' +
      '<div class="ms-card-body">' +
        '<span class="ms-card-no">' + d.n + '</span>' +
        '<h3 class="ms-card-name">' + d.nama + '</h3>' +
        '<p class="ms-card-txt">' + d.t + '</p>' +
      '</div>' +
    '</article>';
  }

  function kerangka() {
    var sec = document.createElement('section');
    sec.id = ID;
    sec.className = 'ms-section';
    sec.setAttribute('aria-label', 'My Skill');

    var isi = '';
    for (var i = 0; i < DATA.length; i++) isi += kartu(DATA[i], i);

    sec.innerHTML =
      '<div class="ms-sticky">' +
        '<span class="ms-word">MY SKILL</span>' +
        '<span class="ms-eyebrow">My Skill</span>' +
        '<div class="ms-track">' + isi + '</div>' +
        '<div class="ms-bar"><i></i></div>' +
        '<span class="ms-hint">geser &middot; scroll</span>' +
      '</div>';

    return sec;
  }

  function ukurTinggi() {
    if (!STICKY) return;
    var h = document.querySelector('.home-ui-scale');
    var z = h ? parseFloat(getComputedStyle(h).zoom) || 1 : 1;
    STICKY.style.height = (window.innerHeight / z) + 'px';
  }

  function ukurLebar() {
    if (!TRACK || !STICKY) return;
    maxShift = Math.max(0, TRACK.offsetWidth - STICKY.offsetWidth + 40);
  }

  function gambar() {
    if (!SEC || !TRACK) return;

    var shift = p * maxShift;
    TRACK.style.transform = 'translate3d(' + (-shift).toFixed(2) + 'px,0,0)';

    var vw = STICKY.offsetWidth || 1;
    var tengah = shift + vw / 2;

    for (var i = 0; i < CARDS.length; i++) {
      var c = CARDS[i];
      var cc = c.oLeft + c.oWidth / 2;
      var d = (cc - tengah) / vw;

      var k = c01(Math.abs(d));
      var rot = -d * 9;
      var sc = 1 - k * 0.10;
      var ty = d * 26;
      var op = 1 - c01((k - 0.55) / 0.45) * 0.55;

      c.el.style.transform =
        'translate3d(0,' + ty.toFixed(2) + 'px,0) rotateY(' + rot.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';
      c.el.style.opacity = op.toFixed(3);
    }

    if (WORD) {
      WORD.style.transform = 'translate3d(' + mix(6, -36, p).toFixed(2) + 'vw,0,0)';
      WORD.style.opacity = String(mix(0.055, 0.03, p));
    }

    if (BAR) BAR.style.transform = 'scaleX(' + p.toFixed(4) + ')';
  }

  function hit() {
    var r = SEC.getBoundingClientRect();
    var vh = window.innerHeight || 1;
    return c01(-r.top / Math.max(1, r.height - vh));
  }

  function loop(now) {
    var dt = prev ? Math.min(48, now - prev) : 16;
    prev = now;
    /* exponential smoothing: makin halus, gak ada lompatan */
    var a = 1 - Math.pow(0.0009, dt / 1000);
    p += (t - p) * a;
    if (Math.abs(t - p) < 0.00025) p = t;
    gambar();
    if (p !== t) raf = requestAnimationFrame(loop);
    else { raf = 0; prev = 0; }
  }

  function ukur() {
    if (!SEC) return;
    t = hit();
    if (!raf) raf = requestAnimationFrame(loop);
  }

  /* GitHub activity (aktivitas koding) wajib selalu di atas My Skill */
  function jagaUrutan() {
    if (!SEC) return;
    var gh = document.getElementById('gh-activity');
    if (!gh || gh.parentNode !== SEC.parentNode) return;
    if (gh.compareDocumentPosition(SEC) & Node.DOCUMENT_POSITION_PRECEDING) {
      gh.parentNode.insertBefore(SEC, gh.nextSibling);
    }
  }

  function ukurKartu() {
    CARDS = [];
    var els = SEC.querySelectorAll('.ms-card');
    for (var i = 0; i < els.length; i++) {
      CARDS.push({ el: els[i], oLeft: els[i].offsetLeft, oWidth: els[i].offsetWidth });
    }
  }

  function pasang() {
    if (document.getElementById(ID)) return true;
    var ref = document.querySelector('.contact-root-section') || document.getElementById('Contact');
    if (!ref || !ref.parentNode) return false;

    SEC = kerangka();
    ref.parentNode.insertBefore(SEC, ref);
    STICKY = SEC.querySelector('.ms-sticky');
    TRACK = SEC.querySelector('.ms-track');
    WORD = SEC.querySelector('.ms-word');
    BAR = SEC.querySelector('.ms-bar i');

    ukurTinggi();
    ukurKartu();
    ukurLebar();
    jagaUrutan();

    t = p = hit();
    gambar();

    window.addEventListener('scroll', ukur, { passive: true });
    window.addEventListener('resize', function () { ukurTinggi(); ukurKartu(); ukurLebar(); t = p = hit(); gambar(); }, { passive: true });
    return true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang);
  else pasang();

  var n = 0;
  var tmr = setInterval(function () {
    pasang();
    jagaUrutan();
    if (++n > 120) { clearInterval(tmr); setInterval(pasang, 1500); }
  }, 250);
})();
