/* My Skill - motion graphic scroll-driven (skill: bang-motion + motion-design) · t.me/kepental */
(function () {
  var ID = 'my-skill';

  function c01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function smooth(v) { v = c01(v); return v * v * (3 - 2 * v); }
  function mix(a, b, x) { return a + (b - a) * x; }
  function seg(x, a, b) { return smooth((x - a) / Math.max(1e-6, b - a)); }

  var SEC, STICKY, STAGE, SURF, LENS, SVG, KICK;
  var SHOT = [], INEL = [];
  var fokusX = 880, fokusY = 450;
  var p = 0, t = 0, raf = 0, prev = 0;

  /* sembilan shot, dibagi rata dari 20 detik video (ambil ritme & energinya) */
  var SH = [
    { t0: 0.000, t1: 0.055, bg: [250, 250, 250], ink: 0 },
    { t0: 0.055, t1: 0.245, bg: [39, 41, 45], ink: 1 },
    { t0: 0.245, t1: 0.325, bg: [39, 41, 45], ink: 1 },
    { t0: 0.325, t1: 0.415, bg: [39, 41, 45], ink: 1 },
    { t0: 0.415, t1: 0.515, bg: [250, 250, 250], ink: 0 },
    { t0: 0.515, t1: 0.575, bg: [88, 101, 242], ink: 1 },
    { t0: 0.575, t1: 0.665, bg: [250, 250, 250], ink: 0 },
    { t0: 0.665, t1: 0.870, bg: [250, 250, 250], ink: 0 },
    { t0: 0.870, t1: 1.000, bg: [250, 250, 250], ink: 0 }
  ];

  /* titik light leak (jatah 2 per video, hanya di cut yang termotivasi) */
  var LEAK = [0.245, 0.665];

  function warnaLatar(x) {
    for (var i = 0; i < SH.length - 1; i++) {
      if (x <= SH[i].t1) {
        var a = SH[i].bg, b = SH[i + 1].bg;
        var k = smooth(c01((x - (SH[i].t1 - 0.012)) / 0.024));
        return 'rgb(' + Math.round(mix(a[0], b[0], k)) + ',' + Math.round(mix(a[1], b[1], k)) + ',' + Math.round(mix(a[2], b[2], k)) + ')';
      }
    }
    var z = SH[SH.length - 1].bg;
    return 'rgb(' + z[0] + ',' + z[1] + ',' + z[2] + ')';
  }

  function mini(n) {
    return '<div class="ms-mini"><span class="ms-mini-ic">#</span>General <i>' + n + '</i></div>';
  }
  function sw(cls, nama, hex) {
    return '<div class="ms-swatch ' + cls + '"><span class="ms-sw-b"></span><div class="ms-sw-t"><b>' + nama + '</b><i>' + hex + '</i></div></div>';
  }
  function srv(ic, nama, teks) {
    return '<div class="ms-srv"><span class="ms-srv-ic">' + ic + '</span><b>' + nama + '</b><p>' + teks + '</p></div>';
  }

  function kerangka() {
    var sec = document.createElement('section');
    sec.id = ID;
    sec.className = 'ms-section';
    sec.setAttribute('aria-label', 'My Skill');

    var huruf = 'WHEREVER YOU WANT'.split('').map(function (c) {
      if (c === ' ') return '<tspan class="ms-sp"> </tspan>';
      return '<tspan' + (c === 'I' ? ' class="ms-i"' : '') + '>' + c + '</tspan>';
    }).join('');

    sec.innerHTML =
      '<div class="ms-sticky">' +
        '<div class="ms-surface">' +
          '<span class="ms-glob ms-glob--a"></span>' +
          '<span class="ms-glob ms-glob--b"></span>' +
          '<span class="ms-glob ms-glob--c"></span>' +
          '<span class="ms-grain"></span>' +
        '</div>' +

        '<div class="ms-stage">' +

          '<div class="ms-shot ms-shot--0">' +
            '<div class="ms-intro"><span class="ms-dot"></span><b>VinnDev</b></div>' +
          '</div>' +

          '<div class="ms-shot ms-shot--1">' +
            '<div class="ms-chat">' +
              '<div class="ms-msg"><span class="ms-ava">W</span><div class="ms-msg-b"><span class="ms-msg-n">Waguri <i>6:34 AM</i></span><span class="ms-bub">Hey Daop</span></div></div>' +
              '<div class="ms-msg"><span class="ms-ava ms-ava--x"></span><div class="ms-msg-b"><span class="ms-bub">Wanna see something cute?</span></div></div>' +
              '<div class="ms-msg ms-msg--me"><div class="ms-msg-b"><span class="ms-bub ms-bub--me">What?</span></div></div>' +
            '</div>' +
            '<div class="ms-pill">Message @Waguri</div>' +
          '</div>' +

          '<div class="ms-shot ms-shot--2">' +
            '<h3 class="ms-big"><span>HANGOUT</span><span>WITH YOUR FRIENDS</span></h3>' +
            '<div class="ms-minis">' + mini(1) + mini(2) + mini(3) + '</div>' +
          '</div>' +

          '<div class="ms-shot ms-shot--3">' +
            '<h3 class="ms-big ms-big--hop"><span>HOP IN</span><span>WHENEVER</span></h3>' +
          '</div>' +

          '<div class="ms-shot ms-shot--4">' +
            '<div class="ms-swatches">' +
              sw('ms-sw--w', 'WHITE', '#FFFFFF') +
              sw('ms-sw--k', 'BLACK', '#000000') +
              sw('ms-sw--p', 'BLURPLE', '#5865F2') +
            '</div>' +
          '</div>' +

          '<div class="ms-shot ms-shot--5">' +
            '<h3 class="ms-big ms-big--find"><span>FIND YOUR</span><span>COMMUNITY</span></h3>' +
          '</div>' +

          '<div class="ms-shot ms-shot--6">' +
            '<div class="ms-srvs">' +
              srv('P', 'Pokémon', 'The largest Pokémon community on Discord!') +
              srv('A', 'Animal Lovers', 'A community for animal lovers run by enthusiasts!') +
              srv('C', 'Community Architects', 'Bringing together mods, admins, and creators.') +
              srv('N', 'Nintendo', 'An international leader in gaming, together.') +
            '</div>' +
          '</div>' +

          '<div class="ms-shot ms-shot--7">' +
            '<svg class="ms-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
              '<text class="ms-t" x="720" y="450" text-anchor="middle" dominant-baseline="central" textLength="1180" lengthAdjust="spacingAndGlyphs">' + huruf + '</text>' +
            '</svg>' +
          '</div>' +

          '<div class="ms-shot ms-shot--8"><b class="ms-end">Daop.</b></div>' +

        '</div>' +

        '<div class="ms-lens"></div>' +
        '<span class="ms-kicker">MY SKILL</span>' +
      '</div>';

    return sec;
  }

  function ukurFokus() {
    var e = SEC && SEC.querySelector('.ms-i');
    if (!e) return;
    try {
      var b = e.getBBox();
      if (b.width > 0 && b.height > 0) { fokusX = b.x + b.width / 2; fokusY = b.y + b.height / 2; }
    } catch (err) { }
  }

  function ukurTinggi() {
    if (!STICKY) return;
    var h = document.querySelector('.home-ui-scale');
    var z = h ? parseFloat(getComputedStyle(h).zoom) || 1 : 1;
    STICKY.style.height = (window.innerHeight / z) + 'px';
  }

  function kirim(el, q, d, dur) {
    var v = c01((q - d) / dur);
    var e = smooth(v);
    el.style.opacity = e.toFixed(3);
    el.style.transform = 'translate3d(0,' + ((1 - e) * 20).toFixed(1) + 'px,0)';
  }

  function gambar() {
    if (!SEC) return;
    STICKY.style.backgroundColor = warnaLatar(p);

    /* permukaan hidup: dua bola cahaya melayang pelan, selalu gerak */
    SURF.style.background =
      'radial-gradient(60% 55% at ' + (30 + 12 * Math.sin(p * 9)).toFixed(1) + '% ' + (28 + 8 * Math.cos(p * 7)).toFixed(1) + '%, rgba(255,255,255,.10), transparent 70%),' +
      'radial-gradient(50% 45% at ' + (72 + 10 * Math.cos(p * 6)).toFixed(1) + '% ' + (70 + 9 * Math.sin(p * 8)).toFixed(1) + '%, rgba(255,255,255,.07), transparent 72%)';
    var ga = SEC.querySelector('.ms-glob--a'), gb = SEC.querySelector('.ms-glob--b'), gc = SEC.querySelector('.ms-glob--c');
    if (ga) { ga.style.transform = 'translate3d(' + (18 * Math.sin(p * 8)).toFixed(1) + 'vw,' + (14 * Math.cos(p * 6)).toFixed(1) + 'vh,0)'; }
    if (gb) { gb.style.transform = 'translate3d(' + (-16 * Math.cos(p * 5)).toFixed(1) + 'vw,' + (12 * Math.sin(p * 7)).toFixed(1) + 'vh,0)'; }
    if (gc) { gc.style.transform = 'translate3d(' + (10 * Math.sin(p * 11)).toFixed(1) + 'vw,' + (-12 * Math.cos(p * 9)).toFixed(1) + 'vh,0)'; }

    /* kamera: napas pelan, tidak pernah diam */
    var napas = 1 + 0.012 * Math.sin(p * 42) + 0.004 * Math.sin(p * 91);
    STAGE.style.transform = 'scale(' + napas.toFixed(4) + ') translate3d(' + (8 * Math.sin(p * 21)).toFixed(2) + 'px,' + (6 * Math.cos(p * 17)).toFixed(2) + 'px,0)';

    /* tiap shot: masuk dari kedalaman (push-through) lalu keluar cepat */
    for (var i = 0; i < SHOT.length; i++) {
      var s = SH[i];
      var el = SHOT[i];
      var q = (p - s.t0) / (s.t1 - s.t0);
      if (q <= -0.02 || q >= 1.02) {
        el.style.opacity = '0';
        el.style.visibility = 'hidden';
        continue;
      }
      el.style.visibility = 'visible';
      var qi = c01(q);

      var masuk = smooth(c01(qi / 0.16));
      var keluar = smooth(c01((qi - 0.84) / 0.16));

      var sc = qi < 0.16 ? mix(1.30, 1, masuk) : qi > 0.84 ? mix(1, 1.18, keluar) : 1;
      var ry = qi < 0.16 ? mix(-11, 0, masuk) : qi > 0.84 ? mix(0, 7, keluar) : 0;
      var z = qi < 0.16 ? mix(-160, 0, masuk) : qi > 0.84 ? mix(0, -90, keluar) : 0;

      var op;
      if (i === 0) op = c01((1 - qi) / 0.08);
      else if (i === SHOT.length - 1) op = c01(qi / 0.10);
      else op = Math.min(c01(qi / 0.10), c01((1 - qi) / 0.10));

      el.style.opacity = op.toFixed(3);
      el.style.transform = 'perspective(1400px) translate3d(0,0,' + z.toFixed(1) + 'px) scale(' + sc.toFixed(4) + ') rotateY(' + ry.toFixed(2) + 'deg)';

      /* koreografi elemen: masuk berurutan, keluar lebih cepat (asimetris) */
      var anak = INEL[i];
      if (anak) {
        for (var k = 0; k < anak.length; k++) {
          kirim(anak[k], qi, 0.06 + k * 0.045, 0.22);
        }
      }
    }

    /* light leak: 2 kali saja, di cut yang termotivasi */
    var leak = 0;
    for (var L = 0; L < LEAK.length; L++) {
      var d = Math.abs(p - LEAK[L]);
      var v = c01(1 - d / 0.026);
      if (v > leak) leak = v;
    }
    LENS.style.opacity = (leak * 0.85).toFixed(3);
    LENS.style.transform = 'scale(' + (1 + leak * 0.25).toFixed(3) + ')';

    /* shot 7: zoom menyelam ke batang huruf I (satu momen istimewa) */
    if (SVG) {
      var s7 = SH[7];
      var x7 = c01((p - s7.t0) / (s7.t1 - s7.t0));
      var skala, cx = 720, cy = 450;
      if (x7 < 0.20) {
        skala = mix(0.045, 1, smooth(x7 / 0.20));
      } else if (x7 < 0.33) {
        skala = mix(1, 0.56, smooth((x7 - 0.20) / 0.13));
      } else {
        var c = c01((x7 - 0.33) / 0.67);
        skala = 0.56 * Math.pow(16, 1 - Math.pow(1 - c, 3));
        var qc = smooth(c01((x7 - 0.33) / 0.34));
        cx = mix(720, fokusX, qc);
        cy = mix(450, fokusY, qc);
      }
      var w = 1440 / skala, h = 900 / skala;
      SVG.setAttribute('viewBox',
        (cx - w / 2).toFixed(3) + ' ' + (cy - h / 2).toFixed(3) + ' ' + w.toFixed(3) + ' ' + h.toFixed(3));
    }

    /* shot 8: Daop naik dari kedalaman */
    var s8 = SH[8];
    var q8 = c01((p - s8.t0) / (s8.t1 - s8.t0));
    var endEl = SEC.querySelector('.ms-end');
    if (endEl) {
      var e8 = smooth(c01((q8 - 0.05) / 0.25));
      endEl.style.opacity = e8.toFixed(3);
      endEl.style.transform = 'translateY(' + ((1 - e8) * 26).toFixed(1) + 'px) scale(' + mix(0.9, 1, e8).toFixed(3) + ')';
    }

    /* kicker memudar di shot terakhir */
    if (KICK) KICK.style.opacity = String(1 - c01((p - 0.86) / 0.06));
  }

  function hit() {
    var r = SEC.getBoundingClientRect();
    var vh = window.innerHeight || 1;
    return c01(-r.top / Math.max(1, r.height - vh));
  }

  function loop(now) {
    var dt = prev ? Math.min(64, now - prev) : 16;
    prev = now;
    var k = 1 - Math.pow(0.0015, dt / 1000);
    p += (t - p) * k;
    if (Math.abs(t - p) < 0.0003) p = t;
    gambar();
    if (p !== t) raf = requestAnimationFrame(loop);
    else { raf = 0; prev = 0; }
  }

  function ukur() {
    if (!SEC) return;
    t = hit();
    if (!raf) { raf = requestAnimationFrame(loop); }
  }

  /* jaga urutan: aktivitas koding (GitHub) selalu di ATAS My Skill */
  function jagaUrutan() {
    if (!SEC) return;
    var gh = document.getElementById('gh-activity');
    if (!gh || gh.parentNode !== SEC.parentNode) return;
    if (gh.compareDocumentPosition(SEC) & Node.DOCUMENT_POSITION_PRECEDING) {
      gh.parentNode.insertBefore(SEC, gh.nextSibling);
    }
  }

  function pasang() {
    if (document.getElementById(ID)) return true;
    var ref = document.querySelector('.contact-root-section') || document.getElementById('Contact');
    if (!ref || !ref.parentNode) return false;

    SEC = kerangka();
    ref.parentNode.insertBefore(SEC, ref);
    STICKY = SEC.querySelector('.ms-sticky');
    STAGE = SEC.querySelector('.ms-stage');
    SURF = SEC.querySelector('.ms-surface');
    LENS = SEC.querySelector('.ms-lens');
    SVG = SEC.querySelector('.ms-svg');
    KICK = SEC.querySelector('.ms-kicker');

    SHOT = Array.prototype.slice.call(SEC.querySelectorAll('.ms-shot'));
    INEL = SHOT.map(function (s) {
      var daftar = [];
      var cari = function (e) {
        for (var k = 0; k < e.children.length; k++) {
          var c = e.children[k];
          var cl = c.className + '';
          if (/ms-msg|ms-mini|ms-swatch|ms-srv/.test(cl)) daftar.push(c);
          else if (/ms-big|ms-intro|ms-swatches|ms-minis|ms-srvs|ms-chat|ms-pill/.test(cl)) cari(c);
        }
      };
      cari(s);
      return daftar;
    });

    ukurTinggi();
    ukurFokus();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ukurFokus);

    jagaUrutan();
    t = p = hit();
    gambar();

    window.addEventListener('scroll', ukur, { passive: true });
    window.addEventListener('resize', function () { ukurTinggi(); ukurFokus(); t = p = hit(); gambar(); }, { passive: true });
    return true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang);
  else pasang();

  var n = 0;
  var tmr = setInterval(function () {
    pasang();
    jagaUrutan();
    if (++n > 120) {
      clearInterval(tmr);
      setInterval(pasang, 1500);
    }
  }, 250);
})();
