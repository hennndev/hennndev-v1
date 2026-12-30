# Hendra Adriyanto Permana Putra

Portofolio pribadi berbasis React, TypeScript, dan Vite. Teks tersedia dalam bahasa Inggris dan Indonesia. Pilihan bahasa disimpan di browser. Jam menampilkan WIB.

Tema mengikuti pengaturan perangkat sampai pengunjung memilih mode gelap atau terang lewat tombol bulan atau matahari di header. Pilihan tersimpan di browser dan diterapkan sebelum intro muncul.

## Menjalankan situs

Proyek diuji dengan Node.js 22.14 dan npm 11.6.

```sh
npm ci
npm run dev
```

Jalankan `npm test` untuk memeriksa pilihan proyek, tautan, isi kedua bahasa, dan perilaku intro. Gunakan `npm run build` untuk memeriksa tipe dan membuat situs statis di `dist/`, lalu `npm run preview` untuk mencoba hasilnya. Konfigurasi awal menggunakan root domain.

## Ruang lingkup portofolio

Delapan proyek dipilih secara manual. Situs tidak mengambil daftar proyek dari layanan eksternal. Semua repositori proyek bersifat privat. Tautan publik hanya menuju situs produk, studi kasus, perusahaan, dan kontak Hendra.

- Komerce mencakup [Komplace](https://komplace.id/), Komed (Komerce Media), dan Komstore (Komerce Store). Tautan Komed serta Komstore menuju [Komerce](https://komerce.id/).
- [Linggatech](https://linggatech.com/) mencakup WMS, 126 POS, ApprovalHub, Accurate Migration, dan [Shanza Florist](https://shanza-florist.com/) beserta [studi kasusnya](https://linggatech.com/portofolio/shanza-florist-toko-karangan-bunga-papan-jabodetabek).

## Memperbarui situs

- [src/content.ts](src/content.ts) menyimpan profil, kontak, dan teks navigasi. [src/projects.ts](src/projects.ts) menyimpan studi kasus dalam dua bahasa. Filter dan jumlah proyek mengikuti nilai `company`.
- [src/Work.tsx](src/Work.tsx) menampilkan pilihan proyek dan detailnya. Tombol proyek berikutnya mengikuti filter aktif.
- [src/Experience.tsx](src/Experience.tsx) menyimpan riwayat peran dan periode berdasarkan CV. Magang dan mentoring ditampilkan dalam satu bagian yang dapat dibuka. CV asli tidak disertakan dalam situs.
- [src/Sections.tsx](src/Sections.tsx) berisi alur integrasi Accurate Online, contoh pemakaian teknologi, dan proses pengembangan katalog Shanza Florist di `#process`. Empat alur di `#systems` mengarah ke simulasi terkait di `#lab`.
- [src/Lab.tsx](src/Lab.tsx) menjalankan simulasi penerimaan stok, kasir, persetujuan pembelian, dan migrasi faktur di browser. Semuanya memakai data contoh tanpa koneksi ke akun atau API Accurate Online.
- [src/Spacewalk.tsx](src/Spacewalk.tsx) menghubungkan posisi astronaut dan kabel. Tarik astronaut atau tekan Enter saat fokus berada di ilustrasi.
- [src/ThemeToggle.tsx](src/ThemeToggle.tsx) mengatur pilihan tema. Pada browser yang mendukung View Transitions, lingkaran dari ikon tema menyapu halaman. Jika pengurangan gerak aktif, warna langsung berubah.
- [src/Brand.tsx](src/Brand.tsx) menggerakkan monogram dari [public/mark.svg](public/mark.svg). [src/flight.ts](src/flight.ts) mengukur ruang antarbagian dan antarbaris untuk menentukan lintasan dari kiri ke kanan dan sebaliknya. Kemiringan logo dan jejak bintang mengikuti kecepatan serta arah gerak. Klik ikon saat berhenti untuk kembali ke beranda. Saat pengurangan gerak aktif, logo tetap di header.
- [src/FlightTail.tsx](src/FlightTail.tsx) menggambar ekor oranye dari posisi logo selama 420 milidetik terakhir. Panjangnya dibatasi hingga 48% lebar layar atau 440 piksel, mana yang lebih pendek.
- [src/Scroll.tsx](src/Scroll.tsx) mengatur Lenis, navigasi internal, indikator gulir, dan efek Motion. Gerakan astronaut, ilustrasi proyek, dan empat tahapan integrasi mengikuti posisi gulir. Saat dialog terbuka, guliran di luar dialog berhenti. Perangkat sentuh tetap memakai guliran sentuh bawaan.
- [src/scroll.css](src/scroll.css) dan [src/sections.css](src/sections.css) mengatur paralaks dan tata letak. Adegan integrasi tetap di layar ketika lebar minimal 960 piksel dan tinggi minimal 700 piksel. Preferensi pengurangan gerak menonaktifkan Lenis, paralaks, dan adegan yang menetap di layar.
- [src/Splash.tsx](src/Splash.tsx) dan [src/splash.css](src/splash.css) mengatur intro gerhana selama 2,55 detik. Intro muncul saat membuka beranda dan setiap kali halaman dimuat ulang. Tautan langsung ke bagian tertentu melewati intro pada kunjungan pertama. Saat pengurangan gerak aktif, intro tampil statis selama 1,8 detik. Tekan Escape untuk melewati intro.
- [index.html](index.html) berisi judul dan metadata yang dipakai saat tautan dibagikan.

Logo, orbit, kabel, dan pola proyek digambar dengan SVG. Font Geist, Caveat, dan IBM Plex Mono disajikan dari paket lokal Fontsource. [Catatan ilustrasi](docs/artwork.md) memuat prompt untuk setiap aset WebP.
