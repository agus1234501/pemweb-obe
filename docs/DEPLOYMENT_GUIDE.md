# Deployment dan Setup Lokal

## Lingkungan standar Modul 15
- Laragon 5.
- PHP 8.4 (standar modul untuk pengujian akhir).
- Apache.
- MySQL/MariaDB.
- Ekstensi `pdo_mysql` aktif.
- Browser modern.

Source menggunakan sintaks yang kompatibel dengan PHP 7.4+, tetapi verifikasi final tugas harus dilakukan dengan PHP 8.4 sesuai instruksi Modul 15. Versi PHP yang digunakan wajib dicatat pada test report.

## Instalasi lokal
1. Ekstrak proyek ke `C:\laragon\www\pemweb-obe`.
2. Jalankan Laragon dan klik Start All.
3. Buat database `pemweb_obe` dan jalankan `database/schema.sql` hanya bila tabel belum tersedia. Backup database sebelum perubahan skema.
4. Import `database/seed_demo.sql` hanya jika membutuhkan data contoh dan setelah memastikan data belum ada. Jangan import berulang kali.
5. Salin `.env.example` menjadi `.env` pada folder utama proyek.
6. Isi `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, dan `DB_PASS` sesuai MySQL lokal.
7. Pastikan ekstensi `pdo_mysql` aktif.
8. Buat akun admin melalui `php tools/create_admin.php`.
9. Buka `http://localhost/pemweb-obe/`.
10. Periksa `http://localhost/pemweb-obe/api/health.php` dan `http://localhost/pemweb-obe/api/alats.php`.

## Fallback demo
`database/schema.sql` merupakan skema database. `database/seed_demo.sql` berisi data contoh inventaris. Siapkan export database development yang aman secara terpisah sebelum presentasi. Jangan menyertakan akun/password pribadi atau file `.env` pada export/paket distribusi. Bagian API pengguna menyediakan fallback lokal jika JSONPlaceholder tidak dapat diakses. API inventaris tetap memerlukan MySQL lokal.

## Deployment publik
Belum ada URL staging/production terverifikasi pada paket ini. Isi URL hanya setelah hosting benar-benar dikonfigurasi dan diuji. Jangan menuliskan URL localhost sebagai deployment publik.
