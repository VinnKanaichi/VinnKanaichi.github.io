/* Transisi PORTOFOLIO + galeri foto melayang · t.me/kepental */
(function () {
  var FOTO = [];
  for (var fi = 1; fi <= 9; fi++) FOTO.push('/assets/pz/p' + fi + '.webp');
  var SEBAR = [
    { x0: -470, y0: -160, x1: -330, y1: -80, r0: -13, r1: -7 },
    { x0: 430, y0: -200, x1: 340, y1: -110, r0: 11, r1: 6 },
    { x0: -320, y0: 250, x1: -410, y1: 170, r0: 9, r1: 4 },
    { x0: 460, y0: 200, x1: 320, y1: 120, r0: -10, r1: -5 },
    { x0: -80, y0: -350, x1: 170, y1: -200, r0: 15, r1: 8 },
    { x0: 260, y0: 330, x1: -160, y1: 200, r0: -7, r1: -3 },
    { x0: -180, y0: 320, x1: 260, y1: 190, r0: 12, r1: 6 },
    { x0: 380, y0: -60, x1: -260, y1: -40, r0: -14, r1: -8 },
    { x0: -420, y0: 60, x1: 60, y1: 40, r0: 8, r1: 4 }
  ];
  var ZOOM_K = 2.2, GAL_K = 2.6, END_K = 1.7, QUOTE_K = 1.6, BYE_K = 1.9;
  var FX = 0.57, FY = 0.47;
  var zoomSvg = null, zoomX = 820, zoomY = 450;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function orbs() {
    return '<div class="pz-bg">' +
      '<span class="pz-orb pz-orb--1"></span>' +
      '<span class="pz-orb pz-orb--2"></span>' +
      '<span class="pz-orb pz-orb--3"></span>' +
      '<span class="pz-lines"></span>' +
      '</div>';
  }

  var A = document.createElement('section');
  A.id = 'pz-zoom';
  A.className = 'pz-section';
  A.innerHTML =
    '<div class="pz-sticky">' +
      orbs() +
      '<div class="pz-word pz-word--zoom">' +
        '<svg class="pz-word__svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
          '<text class="pz-word__t" x="720" y="450" text-anchor="middle" dominant-baseline="central" textLength="1180" lengthAdjust="spacingAndGlyphs">' +
            'PORTOFOLIO'.split('').map(function (c3, i3) { return '<tspan class="' + (c3 === 'I' ? 'pz-word__i' : '') + '">' + c3 + '</tspan>'; }).join('') +
          '</text>' +
        '</svg>' +
      '</div>' +
      '<div class="pz-white"></div>' +
      '<div class="pz-bridge"><span class="pz-bridge__line"></span><span class="pz-bridge__txt">Galeri</span><span class="pz-bridge__line"></span></div>' +
      '<div class="pz-bloom"></div>' +
      '<div class="pz-caption"><span class="pz-caption__txt">Scroll ke bawah</span><span class="pz-caption__line"><i></i></span></div>' +
    '</div>';

  var B = document.createElement('section');
  B.id = 'pz-gal';
  B.className = 'pz-section is-light';
  B.innerHTML =
    '<div class="pz-sticky">' +
      orbs() +
      '<div class="pz-gal-stage">' +
        FOTO.map(function (f, i) {
          return '<figure class="pz-card" data-i="' + i + '"><img src="' + f + '" alt="" loading="lazy" decoding="async"></figure>';
        }).join('') +
      '</div>' +
      '<div class="pz-hint"><span>geser terus</span></div>' +
      '<div class="pz-auto">' +
        '<span class="pz-auto__hint">Geser manual, atau</span>' +
        '<button type="button" class="pz-auto__btn"><i></i><span>Scroll Otomatis</span></button>' +
      '</div>' +
      '<div class="pz-side"><span class="pz-side__track"><i class="pz-side__fill"></i><b class="pz-side__dot"></b></span></div>' +
      '<div class="pz-vig"></div>' +
    '</div>';

  var C = document.createElement('section');
  C.id = 'pz-end';
  C.className = 'pz-section is-light';
  C.innerHTML = '<div class="pz-sticky"><div class="pz-word pz-word--end">PORTOFOLIO</div><div class="pz-cover"></div></div>';


  var Q = document.createElement('section');
  Q.id = 'pz-quote';
  Q.className = 'pz-section';
  Q.innerHTML =
    '<div class="pz-sticky">' +
      '<div class="pq-photo"><img src="/assets/quote/curtain.webp" alt="" loading="lazy" decoding="async"></div>' +
      '<div class="pq-panel">' +
        '<div class="pq-inner">' +
          '<span class="pq-mark" aria-hidden="true">&#8220;</span>' +
          '<blockquote class="pq-quote">' +
            '<p class="pq-text">Bikin sesuatu yang kamu sendiri bangga buat lihat, bukan cuma yang orang lain suka.</p>' +
            '<div class="pq-meta">' +
              '<span class="pq-avatar" aria-hidden="true">V</span>' +
              '<cite class="pq-cite">Vinn</cite>' +
            '</div>' +
          '</blockquote>' +
        '</div>' +
      '</div>' +
    '</div>';

  var huruf = '';
  'Thank You'.split('').forEach(function (c2) {
    huruf += c2 === ' ' ? '<span class="bye-sp"></span>' : '<span class="bye-ch">' + c2 + '</span>';
  });

  var BYE = document.createElement('section');
  BYE.id = 'pz-bye';
  BYE.className = 'pz-section';
  BYE.innerHTML =
    '<div class="pz-sticky">' +
      '<div class="bye-white"></div>' +
      '<div class="bye-drop"></div>' +
      '<div class="bye-ripple"></div>' +
      '<div class="bye-block">' +
        '<h2 class="bye-title">' + huruf + '</h2>' +
        '<p class="bye-sub">My portofolio Vinn</p>' +
      '</div>' +
    '</div>';

  function pasang() {
    var ref = document.querySelector('.contact-root-section');
    if (!ref || !ref.parentNode || document.getElementById('pz-zoom')) return;
    var foot = document.querySelector('.footer-root');
    if (foot && foot.parentNode && !document.getElementById('pz-bye')) foot.parentNode.insertBefore(BYE, foot);
    ref.parentNode.insertBefore(Q, ref);
    ref.parentNode.insertBefore(C, Q);
    ref.parentNode.insertBefore(B, C);
    ref.parentNode.insertBefore(A, B);
    window.dispatchEvent(new Event('resize'));
  }

  var word, bloom, white, cap, stage, hint, wordEnd, cover, stA, stB, stC, cards, lines, bridge;
  var qPhoto, qPanel, qQuote, byeWhite, byeTitle, byeSub, byeDrop, byeRipple, byeChars, contactEl;
  var side, sideFill, sideDot, autoBox, autoBtn, autoOn = false, autoRaf = 0, autoPrev = 0;
    var allLines = [];
  var pA = 0, pB = 0, pC = 0, pQ = 0, pZ = 0, pAZ = 0, tA = 0, tB = 0, tC = 0, tQ = 0, tZ = 0, tAZ = 0, raf = 0, prev = 0, zk = 0.9, sk = 1;

  function c01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function mix(a, b, t) { return a + (b - a) * t; }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function smooth2(t) { return t * t * t * (t * (t * 6 - 15) + 10); }

  function ukurFokus() {
    var t = document.querySelector('.pz-word__i');
    if (!t) return;
    try {
      var b = t.getBBox();
      if (b.width > 0 && b.height > 0) { zoomX = b.x + b.width / 2; zoomY = b.y + b.height / 2; }
    } catch (e) { }
  }

  function ukuran() {
    var host = document.querySelector('.home-ui-scale');
    zk = 0.9;
    if (host) { var v = parseFloat(getComputedStyle(host).zoom); if (v > 0.2 && v < 2) zk = v; }
    var vh = window.innerHeight || 1, vw = window.innerWidth || 1;
    sk = Math.min(1, Math.max(0.28, vw / 1440));
    var px = Math.round(vh / zk) + 'px';
    A.style.height = Math.round(vh * ZOOM_K / zk) + 'px';
    B.style.height = Math.round(vh * GAL_K / zk) + 'px';
    C.style.height = Math.round(vh * END_K / zk) + 'px';
    Q.style.height = Math.round(vh * QUOTE_K / zk) + 'px';
    BYE.style.height = Math.round(vh * BYE_K / zk) + 'px';
    [A, B, C, Q, BYE].forEach(function (s) { var e = s.querySelector('.pz-sticky'); if (e) e.style.height = px; });
    var fs = Math.round(vw * (vw < 760 ? 0.2 : 0.155) / zk) + 'px';
    if (wordEnd) { wordEnd.style.fontSize = fs; wordEnd.style.transformOrigin = (FX * 100) + '% ' + (FY * 100) + '%'; }
    ukurFokus();
    return vh;
  }

  function autoStop() {
    if (!autoOn) return;
    autoOn = false;
    if (autoBtn) { autoBtn.classList.remove('is-on'); autoBtn.querySelector('span').textContent = 'Scroll Otomatis'; }
  }

  function autoLoop(t) {
    if (!autoOn) { autoRaf = 0; return; }
    if (!autoPrev) autoPrev = t;
    var dt = Math.min(0.05, (t - autoPrev) / 1000);
    autoPrev = t;
    window.scrollTo(0, (window.scrollY || 0) + 210 * dt);
    var lim = C.getBoundingClientRect().top + window.scrollY - (window.innerHeight || 1) * 0.2;
    if ((window.scrollY || 0) >= lim) { autoStop(); autoRaf = 0; return; }
    autoRaf = requestAnimationFrame(autoLoop);
  }

  function autoToggle() {
    autoOn = !autoOn;
    if (autoBtn) {
      autoBtn.classList.toggle('is-on', autoOn);
      autoBtn.querySelector('span').textContent = autoOn ? 'Berhenti' : 'Scroll Otomatis';
    }
    if (autoOn) {
      autoPrev = 0;
      if (!autoRaf) autoRaf = requestAnimationFrame(autoLoop);
    }
  }

  function ukur() {
    var vh = window.innerHeight || 1;
    function hit(el) { var r = el.getBoundingClientRect(); return c01(-r.top / Math.max(1, r.height - vh)); }
    tA = hit(A); tB = hit(B); tC = hit(C); tQ = hit(Q); tZ = hit(BYE);
    var rb = BYE.getBoundingClientRect();
    tAZ = c01((vh - rb.top) / Math.max(1, vh));

  }

  function gambar() {
    if (!word || !stage) return;

    /* 1. zoom beneran masuk ke dalam badan huruf putih (viewBox SVG = tetap tajam) */
    if (zoomSvg) {
      var q = smooth(c01(pA / 0.96));
      var skala = Math.pow(150, q);
      var wv = 1440 / skala, hv = 900 / skala;
      var qc = smooth(c01(pA / 0.42));
      var cx = mix(720, zoomX, qc), cy = mix(450, zoomY, qc);
      zoomSvg.setAttribute('viewBox',
        (cx - wv / 2).toFixed(3) + ' ' + (cy - hv / 2).toFixed(3) + ' ' + wv.toFixed(3) + ' ' + hv.toFixed(3));
    }
    if (word) word.style.opacity = '1';
    var es = smooth(c01((pA - 0.9) / 0.1));
    white.style.opacity = String(es);
    white.style.transform = 'none';
    cap.style.opacity = String(1 - c01((pA - 0.12) / 0.14));
    if (bridge) bridge.style.opacity = String(smooth(c01((pA - 0.93) / 0.07)));


    /* 2. galeri foto melayang */
    for (var i = 0; i < cards.length; i++) {
      var s = SEBAR[i], c = cards[i];
      var t = c01((pB - 0.02 - i * 0.075) / 0.26);
      var e = smooth2(t);
      var x = mix(s.x0, s.x1, e) * sk, y = mix(s.y0, s.y1, e) * sk;
      var z = mix(-1400, 650, e * e * (1.05 - 0.05 * e));
      var rot = mix(s.r0, s.r1, e) + Math.sin(e * Math.PI) * 3;
      c.style.transform = 'translate3d(calc(-50% + ' + x.toFixed(1) + 'px), calc(-50% + ' + y.toFixed(1) + 'px), ' + z.toFixed(0) + 'px) rotate(' + rot.toFixed(2) + 'deg)';
      var op = t <= 0 ? 0 : (t < 0.10 ? t / 0.10 : (t > 0.88 ? Math.max(0, (1 - t) / 0.12) : 1));
      c.style.opacity = smooth(op).toFixed(3);
      var bf = Math.max(0, (t - 0.62) / 0.38) * 15;
      c.style.filter = bf > 0.1 ? 'blur(' + bf.toFixed(1) + 'px)' : '';
      c.style.zIndex = String(200 - i);
    }
    for (var k = 0; k < allLines.length; k++) {
      allLines[k].style.transform = 'translate3d(0,' + (-pB * 90).toFixed(1) + 'px,0)';
    }
    var blur = c01((pB - 0.86) / 0.14) * 22;
    stage.style.filter = 'blur(' + blur.toFixed(2) + 'px)';
    stage.style.opacity = String(1 - c01((pB - 0.9) / 0.1));
    hint.style.opacity = String(c01((pB - 0.02) / 0.08) * (1 - c01((pB - 0.4) / 0.2)));

    if (autoBox) {
      autoBox.style.opacity = String(1 - c01((pB - 0.14) / 0.08));
      autoBox.style.pointerEvents = pB < 0.2 ? 'auto' : 'none';
    }

    if (side) {
      var sp = c01(pB / 0.96);
      side.style.opacity = String(smooth(c01((pB - 0.01) / 0.06)) * (1 - c01((pB - 0.9) / 0.07)));
      sideFill.style.height = (sp * 100).toFixed(2) + '%';
      sideDot.style.top = (sp * 100).toFixed(2) + '%';
    }

    /* 3. teks PORTOFOLIO muncul lagi -> tahan -> tayangan hitam */
    var masuk = c01(pC / 0.42);
    var em = smooth(masuk);
    wordEnd.style.opacity = String(em);
    wordEnd.style.filter = 'blur(' + ((1 - em) * 26).toFixed(1) + 'px)';
    wordEnd.style.transform = 'scale(' + (1.14 - 0.14 * em).toFixed(3) + ')';
    /* 4. quote: tirai putih ditarik ke atas -> teks muncul + glow sekali */
    if (qPanel) {
      // gambar DIAM, panel quote naik dari bawah buat menutupinya
      var up = smooth(c01(pQ / 0.72));
      qPanel.style.transform = 'translateY(' + ((1 - up) * 101).toFixed(2) + '%)';

      // gambar makin blur begitu mulai ketutup (mulai dari 35% ketutup)
      var bl = smooth(c01((pQ - 0.22) / 0.45)) * 16;
      if (qPhoto) {
        qPhoto.style.filter = bl > 0.1 ? 'blur(' + bl.toFixed(2) + 'px)' : '';
        qPhoto.style.transform = 'scale(' + (1 + 0.03 * smooth(c01(pQ / 0.9))).toFixed(3) + ')';
      }

      var tq = smooth(c01((pQ - 0.3) / 0.34));
      qQuote.style.opacity = String(tq);
      qQuote.style.transform = 'translateY(' + ((1 - tq) * 26).toFixed(1) + 'px)';
      var gl = Math.max(0, 1 - Math.abs(pQ - 0.66) / 0.28);
      qQuote.style.setProperty('--glow', smooth(gl).toFixed(3));
    }

    /* 5. penutup: putih naik + blur halaman kontak, 1 tetes, lalu teks terbentuk */
    if (byeWhite) {
      var cov = smooth(c01((pAZ - 0.12) / 0.72));
      byeWhite.style.transform = 'translateY(' + ((1 - cov) * 101).toFixed(2) + '%)';
      if (contactEl) contactEl.style.filter = cov > 0.005 ? 'blur(' + (cov * 18).toFixed(2) + 'px)' : '';

      var dt2 = c01((pZ - 0.08) / 0.34);
      var de2 = dt2 * dt2;
      byeDrop.style.transform = 'translate3d(-50%,' + (-16 + de2 * 34).toFixed(2) + 'vh,0) scale(' + (1 - 0.3 * de2).toFixed(3) + ',' + (1 + 1.1 * de2).toFixed(3) + ')';
      byeDrop.style.opacity = dt2 <= 0 ? '0' : (dt2 > 0.94 ? '0' : '1');

      var rp = c01((pZ - 0.4) / 0.3);
      byeRipple.style.opacity = String(rp <= 0 ? 0 : (1 - rp) * 0.55);
      byeRipple.style.transform = 'translate(-50%,-50%) scale(' + (0.2 + rp * 2.6).toFixed(3) + ')';

      for (var ci = 0; ci < byeChars.length; ci++) {
        var ct = c01((pZ - (0.42 + ci * 0.032)) / 0.26);
        var ce = smooth(ct);
        var ch = byeChars[ci];
        ch.style.opacity = String(ce);
        ch.style.transform = 'translateY(' + ((1 - ce) * 34).toFixed(1) + 'px) scale(' + (0.82 + 0.18 * ce).toFixed(3) + ')';
        ch.style.filter = ce < 0.99 ? 'blur(' + ((1 - ce) * 12).toFixed(1) + 'px)' : '';
      }

      var subT = smooth(c01((pZ - 0.8) / 0.18));
      byeSub.style.opacity = String(subT);
      byeSub.style.transform = 'translateY(' + ((1 - subT) * 12).toFixed(1) + 'px)';
    }

    var tutup = smooth(c01((pC - 0.72) / 0.28));
    var alpha = (1 - tutup).toFixed(3);
    cover.style.opacity = '0';
    stC.style.backgroundColor = 'rgba(250,250,250,' + alpha + ')';
    C.style.backgroundColor = 'rgba(250,250,250,' + alpha + ')';
  }

  function loop(now) {
    var dt = Math.min(0.05, (now - prev) / 1000) || 0.016;
    prev = now;
    var k = 1 - Math.exp(-dt / 0.06);
    pA += (tA - pA) * k; pB += (tB - pB) * k; pC += (tC - pC) * k; pQ += (tQ - pQ) * k; pZ += (tZ - pZ) * k; pAZ += (tAZ - pAZ) * k;
    if (Math.abs(tA - pA) < 0.0004) pA = tA;
    if (Math.abs(tB - pB) < 0.0004) pB = tB;
    if (Math.abs(tC - pC) < 0.0004) pC = tC;
    if (Math.abs(tQ - pQ) < 0.0004) pQ = tQ;
    if (Math.abs(tZ - pZ) < 0.0004) pZ = tZ;
    if (Math.abs(tAZ - pAZ) < 0.0004) pAZ = tAZ;
    gambar();
    if (pA !== tA || pB !== tB || pC !== tC || pQ !== tQ || pZ !== tZ || pAZ !== tAZ) raf = requestAnimationFrame(loop);
    else raf = 0;
  }

  function kick() {
    if (reduce.matches) { pA = tA; pB = tB; pC = tC; pQ = tQ; pZ = tZ; pAZ = tAZ; gambar(); return; }
    if (!raf) { prev = performance.now(); raf = requestAnimationFrame(loop); }
  }

  var pend = false;
  function onScroll() {
    if (pend) return;
    pend = true;
    requestAnimationFrame(function () { pend = false; ukur(); kick(); });
  }

  pasang();
  var n = 0;
  var t = setInterval(function () {
    pasang();
    word = document.querySelector('.pz-word');
    zoomSvg = document.querySelector('.pz-word__svg');
    if (word || ++n > 60) {
      clearInterval(t);
      bloom = document.querySelector('.pz-bloom');
      white = document.querySelector('.pz-white');
      bridge = document.querySelector('.pz-bridge');
      qPhoto = document.querySelector('.pq-photo');
      qPanel = document.querySelector('.pq-panel');
      byeWhite = document.querySelector('.bye-white');
      byeTitle = document.querySelector('.bye-title');
      byeSub = document.querySelector('.bye-sub');
      byeDrop = document.querySelector('.bye-drop');
      byeRipple = document.querySelector('.bye-ripple');
      byeChars = document.querySelectorAll('.bye-ch');
      contactEl = document.querySelector('.contact-root-section');
      qQuote = document.querySelector('.pq-quote');
      cap = document.querySelector('.pz-caption');
      stage = document.querySelector('.pz-gal-stage');
      hint = document.querySelector('.pz-hint');
      side = document.querySelector('.pz-side');
      sideFill = document.querySelector('.pz-side__fill');
      sideDot = document.querySelector('.pz-side__dot');
      autoBox = document.querySelector('.pz-auto');
      autoBtn = document.querySelector('.pz-auto__btn');
      if (autoBtn) autoBtn.addEventListener('click', function (ev) { ev.preventDefault(); autoToggle(); });
      ['wheel', 'touchstart'].forEach(function (nm) {
        window.addEventListener(nm, function (ev) {
          if (autoBtn && ev.target && ev.target.nodeType === 1 && autoBtn.contains(ev.target)) return;
          autoStop();
        }, { passive: true });
      });
      wordEnd = document.querySelector('.pz-word--end');
      cover = document.querySelector('.pz-cover');
      stA = document.querySelector('#pz-zoom .pz-sticky');
      stB = document.querySelector('#pz-gal .pz-sticky');
      stC = document.querySelector('#pz-end .pz-sticky');
      cards = document.querySelectorAll('.pz-card');
      lines = document.querySelectorAll('.pz-lines');
      allLines = Array.prototype.slice.call(lines);
      ukuran(); ukur();
      pA = tA; pB = tB; pC = tC; pQ = tQ; pZ = tZ; pAZ = tAZ;
      gambar();
    }
  }, 150);

  window.addEventListener('scroll', onScroll, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ukurFokus);

  window.addEventListener('resize', function () { ukuran(); ukur(); pA = tA; pB = tB; pC = tC; pQ = tQ; pZ = tZ; pAZ = tAZ; gambar(); kick(); }, { passive: true });
})();