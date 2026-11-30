# Proposal Sistem Informasi Koperasi FHUP

Buka `index.html` langsung di browser untuk tampilan proposal web modern, dengan identitas Koperasi FHUP, navigasi bagian, ilustrasi konsep sistem, dan isi lengkap. Seluruh aset lokal menggunakan relative path; koneksi internet dan instalasi paket tidak diperlukan untuk membaca proposal.

Tersedia halaman `formal-proposal.html` untuk dokumen cetak dan `Proposal-Koperasi-FH-JDK.pdf` (15 halaman A4). Tombol **Print / Save as PDF** dan daftar isi tersedia pada halaman formal. Saat mencetak dokumen formal, pilih A4, skala 100%, dan matikan header/footer tambahan browser. CSS sudah mengatur ukuran halaman dan menyembunyikan navigasi.

## File dan penyuntingan

- `tools/build.mjs`: sumber isi seluruh halaman. Edit di sini, lalu jalankan `node tools/build.mjs` untuk memperbarui HTML web dan formal.
- `tools/web-template.mjs`: struktur halaman web dan ilustrasi konsep sistem.
- `tools/web-visuals.mjs` dan `assets/visuals.css`: peta ekosistem, kartu modul, ilustrasi komposisi angsuran, alur migrasi, arsitektur, roadmap pengerjaan, dan kartu tenaga ahli.
- `assets/koperasi-digital-hero.png`: ilustrasi khusus koperasi digital yang dibuat menggunakan tool bawaan Imagegen. Prompt lengkap dan informasi aset tercatat pada `artifacts/visual-assets.json`.
- `assets/web.css` dan `assets/web.js`: desain web responsif dan navigasi mobile.
- `assets/manrope-variable.ttf` dan `assets/OFL-Manrope.txt`: font lokal beserta lisensi, disalin dari proyek referensi.
- `assets/logo-koperasi.gif`: lambang Koperasi Indonesia yang digunakan sementara di samping tulisan Koperasi FHUP. Ini bukan klaim logo khusus milik FHUP. Sumber: https://commons.wikimedia.org/wiki/File:Logo_gerakan_koperasi.gif (public domain menurut halaman sumber). Ganti aset ini bila logo khusus koperasi tersedia.
- `assets/proposal.css`: desain formal dari referensi perusahaan.
- `assets/fh.css`: penyesuaian Koperasi FH, tampilan mobile, dan aturan cetak.
- `assets/proposal.js`: tombol cetak.
- `assets/jdk-logo.png`: salinan identik logo asli Jaya Digital Konsultan.
- `artifacts/verification.json`: hasil pemeriksaan browser, link, gambar, ukuran PDF, dan batas konten halaman.
- `artifacts/web-verification.json`: pemeriksaan halaman web pada lebar 390, 768, 1024, dan 1440 piksel, gambar, tautan, serta menu mobile.
- `artifacts/*.png`: hasil tangkapan layar untuk pemeriksaan visual.

Pembuatan HTML tidak memerlukan dependensi. Pemeriksaan dengan `node tools/verify.mjs` dan `node tools/verify-web.mjs` menggunakan Playwright dan pdf-lib yang tersedia secara read-only pada direktori proyek referensi, serta Chrome lokal. Script pertama membuat ulang PDF formal. Ini hanya ketergantungan alat pemeriksaan; HTML dan PDF final dapat dipindahkan dan dibuka secara independen. Bila lingkungan berubah, sesuaikan lokasi dependensi pada script verifikasi.

## Informasi yang masih perlu dikonfirmasi

Skema pembiayaan: jasa dua tenaga ahli, satu frontend dan satu backend, masing-masing Rp2.500.000 per orang per bulan; total Rp5.000.000 per bulan, dapat dinegosiasikan. Pembayaran bulanan oleh Koperasi FHUP selama masa kontrak yang ditetapkan koperasi dan dituangkan dalam kesepakatan kerja. Total nilai kontrak belum ditentukan karena masa kontrak belum tersedia.

Masih perlu dikonfirmasi: identitas resmi dan PIC koperasi; kebijakan dan contoh perhitungan; sumber, volume, kelengkapan histori dan cut-off migrasi; format laporan; pengguna dan infrastruktur; honorarium final hasil negosiasi, pajak, tanggal pembayaran bulanan, masa kontrak, target keluaran, jadwal mulai, serta ketentuan pemeliharaan. Placeholder menggunakan tanda kurung siku dan dapat dicari pada `tools/build.mjs`.

Seluruh fitur dinyatakan sebagai usulan pengembangan. Honorarium dan jumlah tenaga ahli mengikuti arahan pengguna; durasi kontrak, SLA, dan tanggal pembayaran tidak ditetapkan sepihak. Desain, logo JDK, dan kontak perusahaan mengacu pada proyek referensi yang diberikan; proyek tersebut tidak diubah.
