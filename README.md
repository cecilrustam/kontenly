# Kontenly: Smart Planning, Better Posting

Aplikasi web responsif (*mobile-first*) untuk membantu individu dan tim media sosial merencanakan jadwal unggah, menyimpan ide dan caption, melacak status konten, mencatat performa secara manual, dan melihat laporan performa dalam satu tempat.

Seluruh data tersimpan secara lokal di peramban (`localStorage`) tanpa memerlukan server, basis data eksternal, atau kunci API.

## Menjalankan Secara Lokal

1. Pastikan Node.js (versi 18 atau lebih baru) sudah terpasang.
2. Pasang dependensi proyek:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Buka aplikasi di peramban melalui alamat yang ditampilkan (umumnya `http://localhost:3000`).

Untuk mencoba hasil *build* produksi secara lokal:
```bash
npm run build
npm run preview
```

## Deploy ke Vercel

Proyek ini siap di-push ke GitHub dan di-import langsung ke Vercel tanpa variabel environment tambahan:

- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

File `vercel.json` sudah disertakan untuk menangani *routing* SPA agar tidak terjadi 404 saat halaman di-refresh.
