# Laporan Pembersihan Paket Pemweb-OBE

Paket ini disusun ulang dari arsip `pemweb-obe.zip` yang diberikan.

## File inti yang dipertahankan
- `index.html`, `Style.css`, `AKU.png`, `gambar.webp`, `CE UBT.png`
- `js/app.js` dan `js/utils.js`
- `api/alats.php`, `api/health.php`, `api/login.php`, `api/logout.php`, `api/me.php`
- `config/auth.php`, `config/session.php`, `config/database.php`
- `database/schema.sql` dan `database/seed_demo.sql`
- README, test plan, AI usage log, dan dokumentasi praktikum

## File yang dihapus karena berasal dari proyek lain atau tidak diperlukan
- Modul studio kreatif, dashboard kreator, katalog desain, dan aset marketplace.
- Modul seller verification dan panel super admin.
- File konfigurasi database lama yang menunjuk ke database proyek lain.
- File telemetri Python dan skrip uji sementara yang tidak digunakan oleh aplikasi.
- `laragon.exe` dan direktori runtime Laragon (`bin/`, `usr/`).
- File SQL duplikat/tidak konsisten dari paket campuran.
- Direktori `.git` dari arsip sumber. Metadata tersebut tidak disalin karena riwayat lokal mengandung perubahan yang bertabrakan dan identitas proyek yang tercampur. Repository GitHub tetap dapat digunakan dengan melakukan clone bersih dan menyalin source bersih ke clone tersebut.

## Perbaikan utama
- Konfigurasi database membaca `.env`, bukan kredensial hosting yang ditulis langsung.
- `.env` ditambahkan ke `.gitignore`.
- Skema database inventaris disatukan pada `database/schema.sql`.
- Data contoh disediakan di `database/seed_demo.sql`.
- Pembuatan akun admin dilakukan melalui skrip CLI tanpa password hard-coded.
- Integrasi JavaScript disesuaikan dengan field database (`jumlah` dan `kondisi`).
- Identitas proyek diseragamkan menjadi Pemweb-OBE.

## Verifikasi paket
- PHP lint: seluruh 9 file PHP lolos pemeriksaan sintaks.
- JavaScript syntax: `js/app.js` dan `js/utils.js` lolos `node --check`.
- Scan teks: tidak ditemukan referensi proyek lain, penanda konflik Git, atau fragmen respons assistant.

## Batasan
Pemeriksaan sintaks tidak membuktikan koneksi MySQL atau seluruh fitur berjalan. Jalankan pengujian Laragon 5, PHP, MySQL, login, CRUD, dan tampilan browser sebelum presentasi.
