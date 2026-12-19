/* My Skill - hasil animasi video referensi, digerakkan scroll (maju turun, mundur naik) · t.me/kepental */
(function () {
  var ID = 'my-skill';

  function c01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function smooth(v) { v = c01(v); return v * v * (3 - 2 * v); }
  function mix(a, b, x) { return a + (b - a) * x; }
  function seg(x, a, b) { return smooth((x - a) / Math.max(1e-6, b - a)); }

  var SEC, STICKY, SVG, MSG = [], SW = [], SRV = [], MINI = [], BIG = [];
  var fokusX = 880, fokusY = 450;
  var p = 0, t = 0, raf = 0, prev = 0;

  /* batas tiap adegan dalam progress 0..1 (dipetakan dari 20 detik video) */
  var T = {
    s1: [0.000, 0.050],
    s2: [0.050, 0.250],
    s3: [0.250, 0.330],
    s4: [0.330, 0.420],
    s5: [0.420, 0.520],
    s6: [0.520, 0.575],
    s7: [0.575, 0.660],
    s8: [0.660, 0.860],
    s9: [0.860, 1.000]
  };

  var BG = [
    [0.000, [250, 250, 250]],
    [0.050, [39, 41, 45]],
    [0.420, [39, 41, 45]],
    [0.440, [250, 250, 250]],
    [0.520, [250, 250, 250]],
    [0.535, [88, 101, 242]],
    [0.560, [88, 101, 242]],
    [0.575, [250, 250, 250]],
    [1.000, [250, 250, 250]]
  ];

  function warnaLatar(x) {
    for (var i = 0; i < BG.length - 1; i++) {
      if (x >= BG[i][0] && x <= BG[i + 1][0]) {
        var a = BG[i], b = BG[i + 1];
        var k = (x - a[0]) / Math.max(1e-6, b[0] - a[0]);
        return 'rgb(' + Math.round(mix(a[1][0], b[1][0], k)) + ',' +
          Math.round(mix(a[1][1], b[1][1], k)) + ',' +
          Math.round(mix(a[1][2], b[1][2], k)) + ')';
      }
    }
    return 'rgb(250,250,250)';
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

    function mini(n) {
      return '<div class="ms-mini"><span class="ms-mini-ic">#</span>General <i>' + n + '</i></div>';
    }
    function sw(cls, nama, hex) {
      return '<div class="ms-swatch ' + cls + '"><span class="ms-sw-b"></span><div class="ms-sw-t"><b>' + nama + '</b><i>' + hex + '</i></div></div>';
    }
    function srv(ic, nama, teks) {
      return '<div class="ms-srv"><span class="ms-srv-ic">' + ic + '</span><b>' + nama + '</b><p>' + teks + '</p></div>';
    }

    sec.innerHTML =
      '<div class="ms-sticky">' +
        '<span class="ms-kicker">MY SKILL</span>' +

        /* 1 - intro putih */
        '<div class="ms-scene ms-s1">' +
          '<div class="ms-intro"><span class="ms-dot"></span><b>VinnDev</b></div>' +
        '</div>' +

        /* 2 - chat gelap */
        '<div class="ms-scene ms-s2">' +
          '<div class="ms-chat">' +
            '<div class="ms-msg"><span class="ms-ava">W</span><div class="ms-msg-b"><span class="ms-msg-n">Waguri <i>6:34 AM</i></span><span class="ms-bub">Hey Daop</span></div></div>' +
            '<div class="ms-msg"><span class="ms-ava ms-ava--x"></span><div class="ms-msg-b"><span class="ms-bub">Wanna see something cute?</span></div></div>' +
            '<div class="ms-msg ms-msg--me"><div class="ms-msg-b"><span class="ms-bub ms-bub--me">What?</span></div></div>' +
          '</div>' +
          '<div class="ms-pill">Message @Waguri</div>' +
        '</div>' +

        /* 3 - teks besar + kartu General */
        '<div class="ms-scene ms-s3">' +
          '<h3 class="ms-big"><span>HANGOUT</span><span>WITH YOUR FRIENDS</span></h3>' +
          '<div class="ms-minis">' + mini(1) + mini(2) + mini(3) + '</div>' +
        '</div>' +

        /* 4 - HOP IN WHENEVER */
        '<div class="ms-scene ms-s4">' +
          '<h3 class="ms-big ms-big--hop"><span>HOP IN</span><span>WHENEVER</span></h3>' +
        '</div>' +

        /* 5 - kartu warna */
        '<div class="ms-scene ms-s5">' +
          '<div class="ms-swatches">' +
            sw('ms-sw--w', 'WHITE', '#FFFFFF') +
            sw('ms-sw--k', 'BLACK', '#000000') +
            sw('ms-sw--p', 'BLURPLE', '#5865F2') +
          '</div>' +
        '</div>' +

        /* 6 - biru blurple */
        '<div class="ms-scene ms-s6">' +
          '<h3 class="ms-big ms-big--find"><span>FIND YOUR</span><span>COMMUNITY</span></h3>' +
        '</div>' +

        /* 7 - kartu server */
        '<div class="ms-scene ms-s7">' +
          '<div class="ms-srvs">' +
            srv('P', 'Pokémon', 'The largest Pokémon community on Discord!') +
            srv('A', 'Animal Lovers', 'A community for animal lovers run by enthusiasts!') +
            srv('C', 'Community Architects', 'Bringing together mods, admins, and creators.') +
            srv('N', 'Nintendo', 'An international leader in gaming, together.') +
          '</div>' +
        '</div>' +

        /* 8 - teks kinetik WHEREVER YOU WANT */
        '<div class="ms-scene ms-s8">' +
          '<svg class="ms-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
            '<text class="ms-t" x="720" y="450" text-anchor="middle" dominant-baseline="central" textLength="1180" lengthAdjust="spacingAndGlyphs">' + huruf + '</text>' +
          '</svg>' +
        '</div>' +

        /* 9 - penutup */
        '<div class="ms-scene ms-s9"><b class="ms-end">Daop.</b></div>' +
      '</div>';

    return sec;
  }

  function ukurTinggi() {
    if (!STICKY) return;
    var h = document.querySelector('.home-ui-scale');
    var z = h ? parseFloat(getComputedStyle(h).zoom) || 1 : 1;
    STICKY.style.height = (window.innerHeight / z) + 'px';
  }

  function ukurFokus() {
    var e = SEC && SEC.querySelector('.ms-i');
    if (!e) return;
    try {
      var b = e.getBBox();
      if (b.width > 0 && b.height > 0) { fokusX = b.x + b.width / 2; fokusY = b.y + b.height / 2; }
    } catch (err) { }
  }

  function tampil(nama, x) {
    var s = SEC.querySelector('.ms-' + nama);
    if (!s) return 0;
    var a = T[nama][0], b = T[nama][1];
    var v = seg(x, a - 0.006, a + 0.008) * (1 - seg(x, b - 0.008, b + 0.006));
    s.style.opacity = v.toFixed(3);
    return v;
  }

  function gambar() {
    if (!SEC) return;
    STICKY.style.backgroundColor = warnaLatar(p);

    /* 1 - intro */
    var v1 = tampil('s1', p);
    var q1 = seg(p, 0.004, 0.04);
    if (SEC.querySelector('.ms-intro')) {
      SEC.querySelector('.ms-intro').style.transform = 'scale(' + (0.6 + 0.4 * q1).toFixed(3) + ')';
      SEC.querySelector('.ms-intro').style.opacity = q1.toFixed(3);
    }

    /* 2 - chat */
    var v2 = tampil('s2', p);
    for (var i = 0; i < MSG.length; i++) {
      var q = seg(p, 0.058 + i * 0.026, 0.075 + i * 0.026);
      MSG[i].style.opacity = q.toFixed(3);
      MSG[i].style.transform = 'translateY(' + ((1 - q) * 22).toFixed(1) + 'px) scale(' + (0.95 + 0.05 * q).toFixed(3) + ')';
    }
    var pill = SEC.querySelector('.ms-pill');
    if (pill) { var qp = seg(p, 0.185, 0.215); pill.style.opacity = qp.toFixed(3); pill.style.transform = 'translateY(' + ((1 - qp) * 16).toFixed(1) + 'px)'; }

    /* 3 - HANGOUT + General */
    var v3 = tampil('s3', p);
    if (BIG[0]) {
      BIG[0].style.transform = 'scale(' + mix(0.72, 1, seg(p, 0.252, 0.29)).toFixed(3) + ')';
      BIG[0].style.opacity = seg(p, 0.252, 0.28).toFixed(3);
    }
    for (var m = 0; m < MINI.length; m++) {
      var qm = seg(p, 0.285 + m * 0.012, 0.305 + m * 0.012);
      MINI[m].style.opacity = qm.toFixed(3);
      MINI[m].style.transform = 'translateY(' + ((1 - qm) * 26).toFixed(1) + 'px) scale(' + (0.92 + 0.08 * qm).toFixed(3) + ')';
    }

    /* 4 - HOP IN WHENEVER */
    var v4 = tampil('s4', p);
    if (BIG[1]) {
      BIG[1].style.transform = 'scale(' + mix(0.7, 1, seg(p, 0.332, 0.39)).toFixed(3) + ')';
      BIG[1].style.opacity = seg(p, 0.332, 0.37).toFixed(3);
    }

    /* 5 - kartu warna */
    var v5 = tampil('s5', p);
    for (var s = 0; s < SW.length; s++) {
      var qs = seg(p, 0.424 + s * 0.014, 0.448 + s * 0.014);
      SW[s].style.opacity = qs.toFixed(3);
      SW[s].style.transform = 'translateY(' + ((1 - qs) * 34).toFixed(1) + 'px) scale(' + (0.9 + 0.1 * qs).toFixed(3) + ')';
    }

    /* 6 - FIND YOUR COMMUNITY */
    var v6 = tampil('s6', p);
    if (BIG[2]) {
      BIG[2].style.transform = 'scale(' + mix(0.78, 1, seg(p, 0.522, 0.55)).toFixed(3) + ')';
      BIG[2].style.opacity = seg(p, 0.522, 0.545).toFixed(3);
    }

    /* 7 - kartu server */
    var v7 = tampil('s7', p);
    for (var r = 0; r < SRV.length; r++) {
      var qr = seg(p, 0.566 + r * 0.012, 0.59 + r * 0.012);
      SRV[r].style.opacity = qr.toFixed(3);
      SRV[r].style.transform = 'translateY(' + ((1 - qr) * 30).toFixed(1) + 'px) scale(' + (0.92 + 0.08 * qr).toFixed(3) + ')';
    }

    /* 8 - teks kinetik (pompa + zoom, kurva sama dengan video) */
    var v8 = tampil('s8', p);
    if (SVG) {
      var x8 = c01((p - T.s8[0]) / (T.s8[1] - T.s8[0]));
      var skala, cx = 720, cy = 450;
      if (x8 < 0.20) {
        skala = mix(0.045, 1, smooth(x8 / 0.20));
      } else if (x8 < 0.33) {
        skala = mix(1, 0.56, smooth((x8 - 0.20) / 0.13));
      } else {
        var c = c01((x8 - 0.33) / 0.67);
        skala = 0.56 * Math.pow(16, 1 - Math.pow(1 - c, 3));
        var qc = smooth(c01((x8 - 0.33) / 0.34));
        cx = mix(720, fokusX, qc);
        cy = mix(450, fokusY, qc);
      }
      var w = 1440 / skala, h = 900 / skala;
      SVG.setAttribute('viewBox',
        (cx - w / 2).toFixed(3) + ' ' + (cy - h / 2).toFixed(3) + ' ' + w.toFixed(3) + ' ' + h.toFixed(3));
    }

    /* 9 - penutup */
    var v9 = tampil('s9', p);
    if (SEC.querySelector('.ms-end')) {
      var q9 = seg(p, 0.865, 0.93);
      SEC.querySelector('.ms-end').style.transform = 'scale(' + mix(0.86, 1, q9).toFixed(3) + ')';
      SEC.querySelector('.ms-end').style.opacity = q9.toFixed(3);
    }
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

  /* jaga urutan: GitHub Activity (aktivitas koding) harus SELALU di atas My Skill */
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
    SVG = SEC.querySelector('.ms-svg');
    MSG = Array.prototype.slice.call(SEC.querySelectorAll('.ms-msg'));
    SW = Array.prototype.slice.call(SEC.querySelectorAll('.ms-swatch'));
    SRV = Array.prototype.slice.call(SEC.querySelectorAll('.ms-srv'));
    MINI = Array.prototype.slice.call(SEC.querySelectorAll('.ms-mini'));
    BIG = Array.prototype.slice.call(SEC.querySelectorAll('.ms-s3 .ms-big, .ms-s4 .ms-big, .ms-s6 .ms-big'));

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
