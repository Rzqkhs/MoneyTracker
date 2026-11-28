# Mani — Minimalist Finance & Asset Tracker

Pencatat keuangan dan aset yang minimalis. Berjalan 100% di browser, **bisa dipakai offline**,
dan data tersimpan di perangkat Anda (localStorage) — tidak ada server, tidak ada akun.

## Struktur

```
index.html              aplikasi (HTML + CSS + JS)
manifest.webmanifest    pengaturan PWA (nama, ikon, warna)
sw.js                   service worker → cache untuk mode offline
icons/                  logo (SVG) + ikon PNG (192, 512, maskable, apple, favicon)
vendor/                 Tailwind, ikon Lucide, font Inter & JetBrains Mono (semua lokal)
.nojekyll               agar GitHub Pages tidak memproses ulang file
```

## Pasang di GitHub Pages

1. Buat repository baru, upload **seluruh isi folder ini** (bukan zip-nya) ke branch `main`.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch** → pilih `main` / `(root)` → Save.
3. Tunggu ±1 menit, buka `https://USERNAME.github.io/NAMA-REPO/`.
4. Buka sekali saat online. Setelah itu aplikasi jalan tanpa internet.
5. Di HP: menu browser → **Add to Home Screen / Install app**.

Semua path memakai alamat relatif, jadi aman di subfolder repo (`/NAMA-REPO/`).

## Catatan

- Offline hanya aktif lewat `https://` (GitHub Pages) atau `localhost`. Membuka `index.html` langsung dari
  file (`file://`) tetap jalan karena tidak ada lagi file dari internet, hanya saja tanpa fitur install.
- Update dari GitHub otomatis diambil di latar belakang; tampil saat aplikasi dibuka ulang.
  Jika Anda menambah/menghapus file di `vendor/` atau `icons/`, ubah `CACHE_VERSION` di `sw.js`.
- Data ada di browser masing-masing perangkat. Menghapus data situs/browser = data hilang.

Lisensi komponen pihak ketiga: lihat `vendor/THIRD-PARTY-NOTICES.md`.
