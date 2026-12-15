/* Isi tambahan di section kartu lanyard · t.me/kepental */
(function () {
  var TEKS = {
    ghost: 'VINNDEV',
    kiri: {
      eyebrow: 'Tentang saya',
      judul: 'Bikin yang jalan,<br>bikin yang enak dilihat.',
      isi: 'Halo, saya Vinn. Saya senang mengubah ide jadi tampilan web yang hidup — mulai dari layout, animasi, sampai detail kecil yang bikin betah.'
    },
    kanan: {
      eyebrow: 'Bahasa & tools',
      isi: ['JavaScript', 'React', 'HTML', 'CSS', 'Python', 'PHP', 'MySQL', 'Git', 'Vite', 'Vercel']
    }
  };

  function buat() {
    var sec = document.querySelector('.hero-root-section');
    if (!sec || sec.querySelector('.card-extras')) return;

    var latar = document.createElement('div');
    latar.className = 'card-extras';
    latar.setAttribute('aria-hidden', 'true');
    latar.innerHTML = new Array(3).fill('<span class="card-extras__ghost">' + TEKS.ghost + '</span>').join('');

    var grid = document.createElement('div');
    grid.className = 'card-extras-grid';
    grid.setAttribute('aria-hidden', 'true');
    grid.innerHTML =
      '<div class="card-extras__col card-extras__col--left">' +
        '<span class="card-extras__eyebrow">' + TEKS.kiri.eyebrow + '</span>' +
        '<p class="card-extras__judul">' + TEKS.kiri.judul + '</p>' +
        '<p class="card-extras__isi">' + TEKS.kiri.isi + '</p>' +
      '</div>' +
      '<div class="card-extras__col card-extras__col--right">' +
        '<span class="card-extras__eyebrow">' + TEKS.kanan.eyebrow + '</span>' +
        '<ul class="card-extras__skills">' +
          TEKS.kanan.isi.map(function (s) { return '<li>' + s + '</li>'; }).join('') +
        '</ul>' +
      '</div>';

    sec.appendChild(latar);
    sec.appendChild(grid);

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        sec.classList.toggle('is-extras-in', e.isIntersecting);
      });
    }, { threshold: 0.25 });
    io.observe(sec);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buat);
  } else {
    buat();
  }
  var n = 0;
  var t = setInterval(function () {
    buat();
    if (document.querySelector('.card-extras') || ++n > 40) clearInterval(t);
  }, 250);
})();