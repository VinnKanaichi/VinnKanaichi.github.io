/* GitHub Activity section · t.me/kepental */
(function () {
  var USER = 'VinnKanaichi';
  var SNAP = 'assets/github-data.json';
  var WARNA = {
    JavaScript: '#f1e05a', TypeScript: '#3178c6', HTML: '#e34c26', CSS: '#563d7c',
    Python: '#3572A5', Go: '#00ADD8', Astro: '#ff5a03', PHP: '#4F5D95',
    Java: '#b07219', Shell: '#89e051', Vue: '#41b883', Dart: '#00B4AB'
  };

  function el(t, c, h) {
    var e = document.createElement(t);
    if (c) e.className = c;
    if (h != null) e.innerHTML = h;
    return e;
  }

  function aman(s) {
    return String(s == null ? '' : s).replace(/[<>&"]/g, function (m) {
      return { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[m];
    });
  }

  function tgl(iso, pakaiTahun) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    return d.toLocaleDateString('id-ID', pakaiTahun
      ? { day: 'numeric', month: 'short', year: 'numeric' }
      : { day: 'numeric', month: 'short' });
  }

  function kerangka() {
    var sec = el('section', 'gh-section');
    sec.id = 'gh-activity';
    sec.setAttribute('aria-labelledby', 'gh-title');
    sec.innerHTML =
      '<div class="gh-wrap">' +
        '<div class="gh-head">' +
          '<span class="gh-eyebrow">GitHub</span>' +
          '<h2 class="gh-title" id="gh-title">Aktivitas Koding</h2>' +
          '<a class="gh-link" href="https://github.com/' + USER + '" target="_blank" rel="noopener noreferrer">@' + USER + '<i></i></a>' +
        '</div>' +
        '<div class="gh-grid">' +
          '<aside class="gh-profile">' +
            '<div class="gh-avatar-wrap"><img class="gh-avatar" alt="Avatar GitHub" loading="lazy" decoding="async"></div>' +
            '<h3 class="gh-name"></h3>' +
            '<p class="gh-user">@' + USER + '</p>' +
            '<p class="gh-bio"></p>' +
            '<div class="gh-stats">' +
              '<div class="gh-stat"><strong data-k="repo">-</strong><span>Repo publik</span></div>' +
              '<div class="gh-stat"><strong data-k="kontrib">-</strong><span>Kontribusi</span></div>' +
              '<div class="gh-stat"><strong data-k="aktif">-</strong><span>Hari aktif</span></div>' +
              '<div class="gh-stat"><strong data-k="sejak">-</strong><span>Sejak</span></div>' +
            '</div>' +
            '<div class="gh-langs"><span class="gh-langs__label">Bahasa yang dipakai</span><div class="gh-langs__list"></div></div>' +
          '</aside>' +
          '<div class="gh-main">' +
            '<div class="gh-panel gh-heat-panel">' +
              '<div class="gh-panel-head"><span>Kontribusi setahun</span><em class="gh-heat-total"></em></div>' +
              '<div class="gh-heat-scroll"><div class="gh-months"></div><div class="gh-heat"></div></div>' +
              '<div class="gh-legend"><span>Sedikit</span><i data-l="0"></i><i data-l="1"></i><i data-l="2"></i><i data-l="3"></i><i data-l="4"></i><span>Banyak</span></div>' +
            '</div>' +
            '<div class="gh-duo">' +
              '<div class="gh-panel gh-feed-panel">' +
                '<div class="gh-panel-head"><span>Commit terbaru</span></div>' +
                '<ul class="gh-feed"></ul>' +
              '</div>' +
              '<div class="gh-panel gh-repo-panel">' +
                '<div class="gh-panel-head"><span>Repo terbaru</span></div>' +
                '<ul class="gh-repos"></ul>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<p class="gh-note"></p>' +
      '</div>';
    return sec;
  }

  function isiProfil(sec, p, repos) {
    if (!p) return;
    var img = sec.querySelector('.gh-avatar');
    if (p.avatar) {
      img.onerror = function () { this.onerror = null; if (p.avatarRemote) this.src = p.avatarRemote; };
      img.src = p.avatar;
    } else if (p.avatarRemote) {
      img.onerror = function () { this.onerror = null; this.src = p.avatarRemote; };
    }
    sec.querySelector('.gh-name').textContent = p.nama || p.login || USER;
    if (p.bio) sec.querySelector('.gh-bio').textContent = p.bio.replace(/\s+/g, ' ').trim();
    sec.querySelector('[data-k="repo"]').textContent = p.repo != null ? p.repo : '-';
    sec.querySelector('[data-k="sejak"]').textContent = p.sejak || '-';

    if (repos && repos.length) {
      var hitung = {};
      repos.forEach(function (r) {
        if (r.bahasa && !r.fork) hitung[r.bahasa] = (hitung[r.bahasa] || 0) + 1;
      });
      var urut = Object.keys(hitung).sort(function (a, b) { return hitung[b] - hitung[a]; }).slice(0, 6);
      var total = urut.reduce(function (a, k) { return a + hitung[k]; }, 0) || 1;
      sec.querySelector('.gh-langs__list').innerHTML = urut.map(function (k) {
        var persen = Math.round((hitung[k] / total) * 100);
        return '<span class="gh-lang"><i style="background:' + (WARNA[k] || '#8b94ab') + '"></i>' +
          aman(k) + '<b>' + persen + '%</b></span>';
      }).join('');
      sec.querySelector('.gh-langs').style.display = urut.length ? '' : 'none';
    }
  }

  function isiKontrib(sec, hari, total) {
    if (!hari || !hari.length) return;
    var heat = sec.querySelector('.gh-heat');
    var bulan = sec.querySelector('.gh-months');
    heat.innerHTML = '';
    bulan.innerHTML = '';

    var aktif = hari.filter(function (d) { return d.count > 0; }).length;
    var jumlah = (total && total.lastYear) || hari.reduce(function (a, d) { return a + d.count; }, 0);
    sec.querySelector('.gh-heat-total').textContent = jumlah + ' kontribusi · ' + aktif + ' hari aktif';
    sec.querySelector('[data-k="kontrib"]').textContent = jumlah;
    sec.querySelector('[data-k="aktif"]').textContent = aktif;

    var geser = new Date(hari[0].date).getDay();
    var sel = [];
    for (var i = 0; i < geser; i++) sel.push(null);
    hari.forEach(function (d) { sel.push(d); });

    var bulanLalu = -1;
    for (var c = 0; c < sel.length; c += 7) {
      var kolom = el('div', 'gh-col');
      for (var j = 0; j < 7; j++) {
        var d = sel[c + j];
        var kotak = el('span', 'gh-cell');
        if (d) {
          kotak.setAttribute('data-l', d.level);
          kotak.title = d.count + ' kontribusi · ' + tgl(d.date, true);
        } else {
          kotak.className = 'gh-cell is-empty';
        }
        kolom.appendChild(kotak);
      }
      heat.appendChild(kolom);

      var label = el('span', 'gh-month');
      for (var k = 0; k < 7; k++) {
        var dd = sel[c + k];
        if (!dd) continue;
        var bln = new Date(dd.date).getMonth();
        if (bln !== bulanLalu) {
          bulanLalu = bln;
          if (new Date(dd.date).getDate() <= 7) {
            label.textContent = new Date(dd.date).toLocaleDateString('id-ID', { month: 'short' });
          }
          break;
        }
      }
      bulan.appendChild(label);
    }
  }

  function namaJenis(t) {
    if (t === 'PushEvent') return 'Push';
    if (t === 'CreateEvent') return 'Buat';
    if (t === 'WatchEvent') return 'Star';
    if (t === 'ForkEvent') return 'Fork';
    if (t === 'PullRequestEvent') return 'PR';
    if (t === 'IssuesEvent') return 'Issue';
    return (t || '').replace('Event', '') || 'Aksi';
  }

  function isiFeed(sec, ev) {
    var ul = sec.querySelector('.gh-feed');
    if (!ev || !ev.length) {
      ul.innerHTML = '<li class="gh-feed-empty">Belum ada aktivitas publik dalam 90 hari terakhir.</li>';
      return;
    }
    ul.innerHTML = ev.slice(0, 6).map(function (e) {
      var repo = (e.repo || '').split('/')[1] || e.repo || '';
      return '<li class="gh-feed-item">' +
        '<span class="gh-feed-badge">' + aman(namaJenis(e.jenis)) + '</span>' +
        '<div class="gh-feed-copy"><strong>' + aman(repo) + '</strong>' +
        (e.pesan ? '<p>' + aman(e.pesan) + '</p>' : '') + '</div>' +
        '<time>' + aman(tgl(e.waktu, true)) + '</time>' +
      '</li>';
    }).join('');
  }

  function isiRepo(sec, repos) {
    var ul = sec.querySelector('.gh-repos');
    var urut = (repos || []).filter(function (r) { return !r.fork; }).slice(0, 7);
    if (!urut.length) {
      ul.innerHTML = '<li class="gh-feed-empty">Belum ada repo publik.</li>';
      return;
    }
    ul.innerHTML = urut.map(function (r) {
      return '<li class="gh-repo">' +
        '<a class="gh-repo-name" href="' + aman(r.url) + '" target="_blank" rel="noopener noreferrer">' + aman(r.nama) + '</a>' +
        '<span class="gh-repo-meta">' +
          (r.bahasa ? '<i style="background:' + (WARNA[r.bahasa] || '#8b94ab') + '"></i>' + aman(r.bahasa) + ' · ' : '') +
          'update ' + aman(tgl(r.push, true)) +
          (r.star ? ' · ★ ' + r.star : '') +
        '</span>' +
      '</li>';
    }).join('');
  }

  function snapCatatan(sec, iso) {
    var n = sec.querySelector('.gh-note');
    n.textContent = iso ? 'Data diambil ' + tgl(iso, true) + ' dari api.github.com' : '';
  }

  function render(sec, d) {
    if (!d) return;
    var pr = d.profil || {};
    isiProfil(sec, {
      nama: pr.nama, bio: pr.bio, repo: pr.repo, sejak: pr.sejak,
      avatar: pr.avatarLokal || pr.avatar, avatarRemote: pr.avatar
    }, d.repos);
    isiKontrib(sec, d.kontribusi, d.total);
    isiFeed(sec, d.events);
    isiRepo(sec, d.repos);
    snapCatatan(sec, d.diperbarui);
  }

  function segarkan(sec) {
    var head = { Accept: 'application/vnd.github+json' };
    fetch('https://api.github.com/users/' + USER, { headers: head })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(0); })
      .then(function (p) {
        isiProfil(sec, {
          nama: p.name || p.login, bio: p.bio || '', avatar: null, avatarRemote: p.avatar_url,
          repo: p.public_repos, sejak: (p.created_at || '').slice(0, 4)
        }, null);
        var img = sec.querySelector('.gh-avatar');
        if (img && p.avatar_url) {
          img.onerror = function () { this.onerror = null; this.src = p.avatar_url; };
        }
      })
      .catch(function () { });

    fetch('https://github-contributions-api.jogruber.de/v4/' + USER + '?y=last')
      .then(function (r) { return r.ok ? r.json() : Promise.reject(0); })
      .then(function (k) { isiKontrib(sec, k.contributions || [], k.total || {}); })
      .catch(function () { });
  }

  function titikSisip() {
    var ref = document.querySelector('.contact-root-section');
    if (ref && ref.parentNode) return ref;
    ref = document.getElementById('Contact');
    if (ref && ref.parentNode) return ref;
    var f = document.querySelector('.footer-root') || document.querySelector('footer');
    if (f && f.parentNode) return f;
    return null;
  }

  function pasang() {
    if (document.getElementById('gh-activity')) return true;
    var ref = titikSisip();
    if (!ref) return false;
    var sec = kerangka();
    ref.parentNode.insertBefore(sec, ref);
    fetch(SNAP, { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(0); })
      .then(function (d) { render(sec, d); segarkan(sec); })
      .catch(function () { segarkan(sec); });
    return true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang);
  else pasang();

  var cepat = 0;
  var t = setInterval(function () {
    pasang();
    if (++cepat > 120) {
      clearInterval(t);
      setInterval(pasang, 1500);
    }
  }, 250);
})();
