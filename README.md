# Hook & Caption Generator

Alat bantu perencanaan konten video pendek untuk membuat judul, kalimat pembuka (*hook*), caption otomatis untuk **YouTube Shorts**, **Instagram Reels**, **TikTok**, serta **Prompt AI** untuk mencari ide hook. Antarmuka berjalan di sisi client (HTML/CSS/JS statis) dan terhubung ke backend Cloudflare Worker untuk proses generate AI, lengkap dengan *fallback* template otomatis jika koneksi atau AI sedang gangguan.

## Fitur

- Pilihan **7 kategori / niche konten**: `Edukasi / Motivasi`, `Podcast / Klip`, `Tutorial / Tips`, `Vlog / Lifestyle`, `Review / Jualan`, `Hiburan / Komedi`, dan `Gaming`
- Pilihan **3 gaya bahasa (tone)**: `Santai & Akrab`, `Profesional & Informatif`, dan `Singkat & To The Point`
- Input wajib cukup **Topik / Inti Video** saja — kolom **Judul Video**, **Hook 3 Detik Pertama**, **Link YouTube**, dan **Timestamp** bersifat opsional
- Tombol **Acak Judul** dan **Acak Hook** otomatis dengan jeda anti-spam (*cooldown*) 3 detik
- Generate 4 hasil sekaligus melalui backend AI: **YouTube Shorts**, **Instagram Reels**, **TikTok**, dan **Prompt AI (Cari Ide Hook)**
- **Template cadangan otomatis** — jika API/AI sedang tidak bisa diakses, sistem tetap menghasilkan caption dan prompt dari template bawaan
- Tombol **Salin** ke clipboard pada setiap kotak hasil (dengan fallback `document.execCommand('copy')` untuk akses lewat `file://`) dan notifikasi toast
- Riwayat konten tersimpan otomatis di browser menggunakan `localStorage`
- **Filter status produksi** (`Semua`, `Ide`, `Editing`, `Siap Upload`, `Tayang`) serta aksi **Muat Caption** dan **Hapus**
- Panel **Panduan Penggunaan** buka-tutup (5 langkah mudah)
- Tombol **Kembali ke Atas** otomatis muncul setelah halaman di-scroll
- Desain gelap (*Cool Tech Slate*) dan responsif (grid 2 kolom di desktop, 1 kolom di layar HP)

## Struktur File

```
caption-agent/
├── index.html   # Struktur halaman, panduan, form input, hasil caption, daftar konten & footer
├── style.css    # Styling tema Cool Tech Slate, layout responsif, toast & tombol kembali ke atas
└── script.js    # Logic utama: integrasi Worker AI, fallback template, clipboard, localStorage & filter
```

## Cara Pakai

1. Buka `index.html` langsung di browser, atau deploy ke layanan static hosting apa pun (tidak memerlukan proses build).
2. Pilih **Kategori / Niche Konten** dan **Gaya Bahasa (Tone)**.
3. Isi **Topik / Inti Video** (wajib). Kolom opsional lainnya bisa diatur sesuai kebutuhan:
   - **Judul Video** dan **Hook 3 Detik Pertama** boleh dikosongkan agar dibuatkan otomatis oleh AI, atau klik **Acak Judul** / **Acak Hook** setelah topik diisi.
   - **Link YouTube** dan **Timestamp** boleh dikosongkan jika merekam video sendiri.
4. Pilih **Status Produksi**, lalu klik **Simpan & Buat Caption**.
5. Klik **Salin** pada teks yang diinginkan untuk ditempel ke aplikasi upload. Semua konten yang dibuat akan tersimpan di bagian **Daftar Konten Kamu** dan dapat difilter, dimuat ulang, atau dihapus kapan saja.

## Teknologi

- HTML5, CSS3, & Vanilla JavaScript (tanpa framework atau build tool)
- **Cloudflare Workers** — endpoint backend API untuk generate caption AI
- **Web Storage (`localStorage`)** — penyimpanan riwayat konten lokal di browser (`hook_caption_items_v1`)
- **Clipboard API** — menyalin teks hasil ke clipboard
- [Lucide Icons](https://lucide.dev/) — ikon antarmuka (via CDN)
- Google Fonts ([Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) & [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono))

## Catatan Keamanan & Penyimpanan

- Tidak ada API key yang disimpan di sisi frontend (`script.js`). Permintaan generate AI diteruskan melalui endpoint Cloudflare Worker (`WORKER_URL`).
- Daftar konten tersimpan secara lokal di `localStorage` browser masing-masing (`hook_caption_items_v1`). Data tidak disinkronkan antar perangkat dan akan terhapus jika data/cache situs di browser dibersihkan.

## Kredit

Dibuat oleh **Muhamad Adji Atmajaya** — © 2026 Muhamad Adji Atmajaya | Graphic Design & Tech Enthusiast
