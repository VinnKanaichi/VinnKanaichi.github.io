# Cara publish ulang ke GitHub Pages · t.me/kepental

Repo : github.com/VinnKanaichi/VinnKanaichi.github.io  (branch master)
Link : https://vinnkanaichi.github.io/

## kalau habis ganti file, jalankan:
```
cd ~/work/klon-alfari
git add -A
git commit -m "update - t.me/kepental"
git push origin HEAD:master
```
Tunggu 1-2 menit, GitHub otomatis build ulang.

## catatan
- File sementara (CATATAN.md, _test/, serve.sh, refresh-github.py) sudah masuk .gitignore, tidak ikut keupload.
- `.nojekyll` wajib ada supaya GitHub Pages tidak memproses pakai Jekyll.
- Isi repo lama disimpan di branch `arsip-slick-portfolio` (commit 1a21a302).
