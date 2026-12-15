/* Mountain hero parallax · diadaptasi dari ekawahyu-portofolio · t.me/kepental */
(function () {
  var sec = document.getElementById('mtn-hero');
  if (!sec) return;

  var forest = sec.querySelector('.mtn-forest');
  var title = sec.querySelector('.mtn-title-layer');
  var l1 = sec.querySelector('.mtn-l1');
  var l2 = sec.querySelector('.mtn-l2');
  var l4 = sec.querySelector('.mtn-l4');
  var mq = window.matchMedia('(max-width: 767px)');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  var p = 0, target = 0, rafId = 0, prev = 0;

  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function eInOut(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function eOut(t) { return 1 - Math.pow(1 - t, 3); }
  function eIn(t) { return t * t; }
  function n(v, d) { return v.toFixed(d); }

  function draw(s) {
    var mob = mq.matches;

    var a = clamp01(s / .22);
    var ea = eInOut(a);
    forest.style.transform = 'scale(' + n(1 + ((mob ? 3.8 : 4.6) - 1) * ea, 4) + ')';
    forest.style.opacity = n(1 - ea, 4);
    forest.style.display = a >= 1 ? 'none' : '';

    var b = clamp01((s - .22) / .12);
    var eb = eOut(b);
    var yIn = (mob ? 16 : 25) * (1 - eb);
    var tScale = .94 + .06 * eb;

    var c = clamp01((s - .22) / .78);
    var d = clamp01((s - .82) / .12);
    var op = eb * (1 - eIn(d));

    l1.style.transform = 'translate(0%,' + n((mob ? -10 : -15) * c, 4) + '%)';
    l2.style.transform = 'translate(0%,' + n((mob ? -22 : -32) * c, 4) + '%) scale(' + n(1 + .06 * c, 4) + ')';
    l4.style.transform = 'translate(0%,' + n((mob ? -45 : -60) * c, 4) + '%) scale(' + n(1 + .04 * c, 4) + ')';
    title.style.transform = 'translate(0%,' + n((mob ? -24 : -50) * c, 4) + '%) translateY(' + n(yIn, 2) + 'px) scale(' + n(tScale, 4) + ')';
    title.style.opacity = n(op, 4);
  }

  function measure() {
    var r = sec.getBoundingClientRect();
    var h = window.innerHeight || 1;
    var total = r.height - h;
    target = total > 0 ? clamp01(-r.top / total) : 0;
  }

  function loop(t) {
    var dt = Math.min(.05, (t - prev) / 1000) || .016;
    prev = t;
    var k = 1 - Math.exp(-dt / .2);
    p += (target - p) * k;
    if (Math.abs(target - p) < .0005) p = target;
    draw(p);
    if (p !== target) rafId = requestAnimationFrame(loop);
    else rafId = 0;
  }

  function kick() {
    if (reduce.matches) { p = target; draw(p); return; }
    if (!rafId) { prev = performance.now(); rafId = requestAnimationFrame(loop); }
  }

  var pending = false;
  function onScroll() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () {
      pending = false;
      measure();
      kick();
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () {
    measure();
    p = target;
    draw(p);
    kick();
  }, { passive: true });

  measure();
  p = target;
  draw(p);
  document.documentElement.classList.add('mtn-hero-ready');

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href="#Home"]') : null;
    if (!a) return;
    e.preventDefault();
    e.stopPropagation();
    window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' });
  }, true);
})();
/* tombol panah: tur scroll otomatis */
(function () {
  var btn = document.getElementById('cine-btn');
  if (!btn) return;

  var on = false, raf = 0, prev = 0, SPEED = 220;

  function stop() {
    if (!on) return;
    on = false;
    btn.classList.remove('is-on');
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function loop(t) {
    if (!on) { raf = 0; return; }
    if (!prev) prev = t;
    var dt = Math.min(0.05, (t - prev) / 1000);
    prev = t;
    var max = document.documentElement.scrollHeight - window.innerHeight - 2;
    var y = window.scrollY + SPEED * dt;
    if (y >= max) { window.scrollTo(0, max); stop(); return; }
    window.scrollTo(0, y);
    raf = requestAnimationFrame(loop);
  }

  btn.addEventListener('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (on) { stop(); return; }
    on = true;
    prev = 0;
    btn.classList.add('is-on');
    if (!raf) raf = requestAnimationFrame(loop);
  });

  ['wheel', 'touchstart', 'keydown'].forEach(function (nm) {
    window.addEventListener(nm, function (ev) {
      if (ev.target && ev.target.nodeType === 1 && btn.contains(ev.target)) return;
      stop();
    }, { passive: true });
  });
})();
