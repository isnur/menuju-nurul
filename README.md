# 💍 Undangan Pernikahan Digital

Undangan pernikahan statis (HTML/CSS/JS murni, tanpa build tool & tanpa backend)
yang bisa langsung di-hosting gratis di **GitHub Pages**.

Fitur:

- Cover dengan nama tamu personal via URL `?to=Nama+Tamu`
- Countdown menuju hari H + tombol "Simpan Tanggal" (Google Calendar)
- Profil kedua mempelai + link Instagram
- Love story timeline
- Detail acara (akad & resepsi) + tombol Google Maps
- Galeri foto
- Amplop digital (salin nomor rekening sekali klik) + alamat kirim kado
- Buku tamu (Ucapan & RSVP) yang **tersimpan permanen ke Google Sheet** dan
  dilihat semua tamu — lihat [GUESTBOOK.md](GUESTBOOK.md)
- Musik latar dengan tombol play/pause

Undangan untuk: **Nurul & Isnur** — Sabtu, 9 Januari 2027.

## 🚀 Cara deploy ke GitHub Pages

1. Buat repository baru di GitHub, misalnya `undangan`.
2. Upload semua isi folder ini ke repository tersebut:

   ```bash
   cd wedding-invitation
   git init
   git add .
   git commit -m "Undangan pernikahan"
   git branch -M main
   git remote add origin https://github.com/USERNAME/undangan.git
   git push -u origin main
   ```

3. Di GitHub: **Settings → Pages → Source: Deploy from a branch →
   Branch: `main` / folder `/ (root)` → Save**.
4. Tunggu ±1 menit. Undangan tayang di:
   `https://USERNAME.github.io/undangan/`

## ✏️ Cara mengganti data undangan

Semua data ada di **satu file**: [`js/config.js`](js/config.js)

- Nama mempelai, orang tua, Instagram
- Tanggal & jam pernikahan (untuk countdown)
- Detail acara + link Google Maps
- Love story
- Nomor rekening & alamat kado
- Nomor WhatsApp penerima RSVP
- `guestbookUrl` — URL buku tamu Google Sheet (lihat [GUESTBOOK.md](GUESTBOOK.md))

Ganti warna tema di bagian atas [`css/style.css`](css/style.css) (blok `:root`).

## 🖼 Mengganti foto

Foto contoh saat ini memakai placeholder SVG lokal di folder `assets/`
(gradient elegan + monogram), jadi undangan tetap tampak rapi sebelum foto
asli dipasang. Untuk memakai foto sendiri:

1. Letakkan foto di folder `assets/`, misalnya `assets/cover.jpg`,
   `assets/galeri-1.jpg`, dst.
2. Di `js/config.js`, ganti path-nya:

   ```js
   coverPhoto: "assets/cover.jpg",
   gallery: ["assets/galeri-1.jpg", "assets/galeri-2.jpg"],
   groom: { ..., photo: "assets/pria.jpg" },
   bride: { ..., photo: "assets/wanita.jpg" },
   ```

Tips: kompres foto dulu (mis. lewat squoosh.app) supaya undangan cepat dibuka.

## 🎵 Musik latar

Atur di `music` pada `js/config.js`. Dua pilihan:

- **Link YouTube** (dipakai sekarang): `music: "https://youtu.be/xLPGtQoRUbk"`
  — video diputar tersembunyi sebagai audio (butuh internet, sama seperti
  situs undangan pada umumnya).
- **File lokal**: `music: "assets/music.mp3"` (letakkan file-nya di `assets/`).

Kosongkan `""` jika tanpa musik — tombol musik otomatis disembunyikan.
Musik mulai setelah tamu menekan "Buka Undangan"; tombol ♫ untuk pause/play.

## 🌐 Dua bahasa (ID / EN)

Tombol **EN/ID** di pojok kanan atas mengganti bahasa seluruh undangan.
Pilihan tamu tersimpan otomatis. Bisa juga dipaksa lewat URL: `?lang=en`.
Teks konten versi Inggris diatur lewat field berakhiran `En` di
`js/config.js` (mis. `titleEn`, `parentsEn`) — jika dikosongkan, otomatis
memakai versi Indonesia.

## 🎨 Dua tema

Tambahkan `&theme=2` di URL (mis. `?g=xxxx&theme=2`) untuk tampilan
**Biru Jawa** — terang dengan aksen navy, bingkai & foto kapsul, ornamen
gunungan & bunga, slideshow foto di kartu ayat, section *Save The Date*, dan
di desktop panel foto di kiri + kolom undangan 450px di kanan. Tanpa parameter
itu tampilan tetap tema 1.
Data & fitur (hash tamu, buku tamu, mode mempelai, bahasa, musik) sama untuk
kedua tema. File tema 2: `css/theme-2.css`, `js/theme-2.js`,
`assets/theme-2/`. Di `admin.html` ada pilihan tema saat membuat link tamu.

Ornamen tema 2 (bunga, gunungan, "&" bermawar, chip kartu, logo bank) berasal
dari template Veloura **Tema 3D Motion 55 – Jawa Biru** yang sudah dibeli
lisensinya. File berikut **opsional**: bila ada di `assets/theme-2/`, otomatis
dipakai; bila tidak ada, tema memakai versi gradasi/CSS.

| File | Dipakai untuk |
| --- | --- |
| `cover.jpg` | ilustrasi latar cover |
| `motion.mp4` + `fallback.jpg` | video animasi di hero |
| `birds.json` | animasi burung (Lottie) di cover & hero |
| `design.jpg` | motif batik di kartu ayat & kartu acara |
| `bg-card.jpg` | tekstur kartu rekening |

## 👤 Membagikan ke tamu

Tambahkan nama tamu di URL supaya muncul di cover:

```
https://USERNAME.github.io/undangan/?to=Keluarga+Bapak+Agus
https://USERNAME.github.io/undangan/?to=Sahabat+Nurul
```

(Spasi ditulis `+` atau `%20`, tanda `&` ditulis `%26`.)

## 📖 Buku Tamu (Ucapan & RSVP)

Ucapan tersimpan permanen ke Google Sheet milikmu dan tampil untuk semua tamu.
Setup ±5 menit, gratis, tanpa layanan baru. Panduan lengkap:
**[GUESTBOOK.md](GUESTBOOK.md)** (script-nya di [`guestbook/Code.gs`](guestbook/Code.gs)).

Selama `guestbookUrl` di `js/config.js` masih kosong, undangan tetap jalan —
ucapan disimpan di browser tamu masing-masing sebagai cadangan.
