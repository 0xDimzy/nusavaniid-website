# Prime Sport — Website Statis (Edisi Editorial)

Situs profil kontraktor lapangan olahraga PRIME SPORT. HTML, CSS, dan JavaScript murni, tanpa build step. Arah visual: kertas hangat, tinta hitam, aksi oranye, tipografi serif editorial.

## Isi paket

```
.
├── index.html                  # Beranda
├── portfolio/index.html        # Katalog fasilitas + filter ?type=
├── 404.html                    # Halaman tidak ditemukan
├── css/style.css               # Seluruh tampilan
├── js/config.js                # Nomor WA, email, alamat, statistik
├── js/data.js                  # Layanan, fasilitas, FAQ
├── js/app.js                   # Carousel, modal, filter, form WA
├── assets/mark.svg             # Logo
├── assets/prime-sport-logo.svg # Logo versi lama
├── assets/photos/              # 14 foto lapangan (lokal, tidak hotlink)
├── favicon.svg
├── favicon.png
├── apple-touch-icon.png
├── assets/apple-touch-icon.png
└── robots.txt
```

## Cara upload

Upload **semua file dan folder** di atas ke root hosting (public_html / htdocs / folder deploy). Pertahankan struktur foldernya—`css/`, `js/`, `assets/`, dan `portfolio/` harus tetap bersebelahan dengan `index.html`.

Tidak perlu `npm install`, build, atau server Node. Hosting statis (cPanel, Netlify, Vercel, GitHub Pages, Cloudflare Pages) langsung bisa.

## Sebelum tayang — WAJIB diganti

Buka `js/config.js` dan ganti data placeholder bawaan:

- `+62 812-3456-789` → nomor WhatsApp asli (format angka saja untuk tautan `wa.me`)
- `halo@primesport.example` → email asli
- Angka `15+` tahun dan `200+` proyek → sesuai data sebenarnya
- Alamat dan tautan Maps → periksa kembali

Form kontak mengirim pesan ke nomor di `config.js`. Jika masih placeholder, pesan akan terkirim ke nomor yang salah.

## Catatan

- Foto adalah referensi visual stok, bukan dokumentasi proyek PRIME SPORT. Ada disklaimer di halaman. Ganti file di `assets/photos/` dengan foto proyek asli jika tersedia.
- Font Inter, Space Grotesk, dan IBM Plex Mono dimuat dari Google Fonts; tanpa internet situs memakai font sistem.
- `robots.txt` sudah tidak menunjuk domain lama. `sitemap.xml` belum dibuat—tambahkan setelah domain final diketahui.
- Filter portfolio memakai query string (`?type=tenis`, `?type=indoor`), jadi bisa di-bookmark dan tetap bekerja setelah refresh.
- File `.gitignore` hanya untuk kerja lokal; tidak perlu di-upload ke hosting.
