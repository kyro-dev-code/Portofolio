# Kyro Dev — Portofolio

Website portofolio bergaya **Retro 70s x Holografik**, dibuat dengan HTML, CSS, JavaScript, SVG, dan three.js (r128, dari cdnjs).

## Isi

- Splash screen berupa terminal macOS yang sedang loading, dengan logo Kyro Dev sebagai kartu holografik (three.js)
- Hero dengan terminal yang mengetik sendiri terus-menerus
- Bagian Tentang berupa terminal yang berganti-ganti teks
- Proyek latihan, log belajar, skill, dan form kontak
- Mode terang dan gelap otomatis, responsif, dan menghormati pengaturan reduced motion

## Struktur

```
index.html
css/style.css
js/main.js
assets/logo.webp
.nojekyll
```

## Menjalankan di komputer

Buka lewat server lokal, bukan klik dua kali, supaya gambar logo bisa dipakai sebagai tekstur three.js:

```
python3 -m http.server 8000
```

Lalu buka http://localhost:8000. Koneksi internet diperlukan untuk font Google Fonts dan three.js.

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub.
2. Unggah semua isi folder ini ke repository, termasuk folder `css`, `js`, dan `assets`.
3. Buka Settings, lalu Pages. Pilih Deploy from a branch, branch `main`, folder `/ (root)`.
4. Tunggu beberapa menit sampai alamat situsnya muncul.

## Kontak

Diatur di objek `K` pada bagian paling atas `js/main.js`:

- `github`: sudah diisi `kyro-dev-code` (https://github.com/kyro-dev-code). Tautan "Kode" di tiap proyek juga mengarah ke sini.
- `email`: opsional, tapi form kontak baru bisa mengirim pesan setelah ini diisi.
- `linkedin`: opsional. Isi dengan bagian akhir alamat profilmu, misalnya `nama-kamu` untuk linkedin.com/in/nama-kamu. Kalau kosong, tautannya tidak ditampilkan.

## Yang perlu kamu isi

- **Proyek, log belajar, dan skill:** teks di `index.html` masih contoh. Tautan "Demo" masih mengarah ke bagian halaman yang sama.
- **Teks terminal:** daftar `HS` (hero) dan `AB` (Tentang) di `js/main.js` berisi teks contoh, silakan ganti.
- **Gambar preview link:** tambahkan tag `og:image` yang mengarah ke gambar di alamat situsmu setelah di-deploy.
