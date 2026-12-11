# Pemweb-OBE | Release Candidate v1.0.0-rc1

**Mahasiswa:** Muhammad Agus Alamsyah  
**NIM:** 2440304035  
**Program Studi:** Teknik Komputer, Universitas Borneo Tarakan

## 1. Nama dan tujuan aplikasi

Pemweb-OBE merupakan aplikasi praktikum pengelolaan inventaris alat. Aplikasi menghubungkan antarmuka HTML, CSS, dan JavaScript dengan REST API PHP serta basis data MySQL. Administrator dapat mengelola data inventaris, sedangkan pengunjung dapat melihat dan mencari data.

## 2. Masalah dan pengguna sasaran

Aplikasi ditujukan sebagai prototipe pencatatan inventaris alat agar data nama alat, kategori, jumlah, dan kondisi dapat dikelola secara terpusat. Pengguna utama adalah administrator/petugas pengelola inventaris dan pengguna yang melihat daftar alat.

## 3. Fitur utama

- Menampilkan daftar inventaris dari MySQL melalui REST API.
- Pencarian nama/kategori dan filter kategori.
- Pagination 5, 10, atau 20 data per halaman.
- Detail, tambah, ubah, dan hapus data inventaris.
- Login/logout administrator berbasis session.
- Pembatasan operasi mutasi untuk role `admin`.
- Token CSRF pada operasi mutasi berbasis session.
- Health check API.
- Data pengguna dari API publik dengan fallback data lokal.
- Tema tampilan terang/gelap.

## 4. Arsitektur dan stack

- Frontend: HTML5, CSS3, JavaScript ES6 dan DOM API.
- Backend: PHP native dengan REST-style endpoint.
- Database: MySQL/MariaDB melalui PDO dan prepared statements.
- Session: PHP session dengan cookie HttpOnly dan SameSite.
- Version control: Git.

Alur utama: Browser → JavaScript Fetch API → endpoint PHP → PDO → MySQL. Data inventaris dikirim kembali sebagai JSON.

## 5. Persyaratan dan instalasi

Modul Praktikum 15 menetapkan Laragon 5 dan PHP 8.4 sebagai lingkungan standar penilaian. Source ini ditulis dengan sintaks yang kompatibel dengan PHP 7.4+, tetapi pengujian akhir untuk pengumpulan tetap harus dilakukan pada PHP 8.4 sesuai modul.

1. Ekstrak folder `pemweb-obe` ke `C:\laragon\www\pemweb-obe`.
2. Jalankan Apache dan MySQL dari Laragon 5.
3. Buat database `pemweb_obe` dan jalankan `database/schema.sql` hanya jika database belum memiliki tabel. Jangan import ulang ke database aktif tanpa backup.
4. Jika memerlukan data contoh, tinjau `database/seed_demo.sql` terlebih dahulu. Hindari menjalankannya berulang kali karena dapat menggandakan data.
5. Salin `.env.example` menjadi `.env` pada folder utama proyek.
6. Isi konfigurasi database lokal pada `.env`.
7. Pastikan ekstensi `pdo_mysql` aktif.
8. Buka `http://localhost/pemweb-obe/`.
9. Uji `http://localhost/pemweb-obe/api/health.php` dan `http://localhost/pemweb-obe/api/alats.php`.

## 6. Konfigurasi environment

Contoh konfigurasi ada pada `.env.example`. File `.env` lokal tidak disertakan dalam paket dan harus dibuat sendiri. Jangan mengunggah `.env` ke GitHub.

```env
APP_NAME="Pemweb-OBE"
APP_ENV=local
APP_DEBUG=true
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=pemweb_obe
DB_USER=root
DB_PASS=
```

## 7. Skema database

Skema SQL berada pada `database/schema.sql`. Tabel utama:

- `users`: akun dan role pengguna.
- `alat`: data inventaris.
- `peminjaman`: relasi peminjaman alat dengan pengguna dan inventaris.

ERD ringkas tersedia pada `docs/ERD.md`.

## 8. Dokumentasi API

Daftar endpoint, method, otorisasi, header CSRF, request, response, dan status code tersedia pada `docs/API_DOCUMENTATION.md`.

## 9. Akun demo dan role

Buat akun administrator lokal melalui terminal pada direktori proyek:

```bash
php tools/create_admin.php
```

Masukkan nama, email, dan password kuat minimal 12 karakter. Tidak ada password administrator bawaan di repository. Role yang tersedia pada skema adalah `admin`, `petugas`, dan `viewer`. Operasi perubahan inventaris saat ini dibatasi untuk `admin`.

## 10. Testing, security, dan deployment

- Rencana dan status pengujian: `docs/TEST_REPORT.md`, `docs/REGRESSION_TEST.md`.
- Kontrol keamanan: `docs/SECURITY_CHECKLIST.md`.
- Panduan setup/fallback: `docs/DEPLOYMENT_GUIDE.md`.
- Deployment publik belum dikonfigurasi. URL produksi/staging tidak dicantumkan karena belum ada URL terverifikasi. Demo lokal menggunakan URL localhost.

## 11. Kontributor

Muhammad Agus Alamsyah, pemilik proyek individu.

## 12. AI Usage Disclosure

AI digunakan sebagai alat bantu untuk audit struktur, saran perbaikan source, dan penyusunan dokumentasi. Mahasiswa bertanggung jawab memahami, memeriksa, menguji, dan memutuskan penerapan setiap perubahan. Rincian dicatat pada `AI_USAGE_LOG.md`.

## 13. Lisensi dan sumber aset

Aset visual yang digunakan merupakan bagian dari materi proyek. Pastikan izin penggunaan dan atribusi aset dipenuhi sebelum distribusi publik. Lisensi proyek belum ditetapkan.

## Screenshot aplikasi

Simpan screenshot aktual setelah pengujian di `docs/screenshots/`. Minimal dokumentasikan halaman utama, daftar inventaris, login berhasil, tambah/edit/hapus berhasil, dan tampilan mobile. Screenshot error lama tidak digunakan sebagai bukti kelulusan.

## Release candidate

Nama tag yang ditargetkan: `v1.0.0-rc1`. Paket ZIP ini tidak membawa direktori `.git`. Verifikasi tag, remote, commit history, dan issue pada repository GitHub pemilik proyek.
