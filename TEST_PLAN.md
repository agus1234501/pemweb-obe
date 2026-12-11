# Test Plan — Pemweb-OBE

Lingkungan target: Laragon 5, PHP 8.x, MySQL/MariaDB, browser modern.

| ID | Skenario | Langkah | Hasil yang diharapkan | Status |
|---|---|---|---|---|
| TC-01 | Homepage | Buka `/` | Halaman utama tampil | Belum diuji ulang |
| TC-02 | Health API | GET `/api/health.php` | HTTP 200, JSON status ok | Belum diuji ulang |
| TC-03 | Daftar alat | GET `/api/alats.php` | JSON data inventaris | Belum diuji ulang |
| TC-04 | Filter alat | GET `?kategori=Elektronik` | Hanya kategori terpilih | Belum diuji ulang |
| TC-05 | Cari alat | GET `?search=laptop` | Data sesuai kata kunci | Belum diuji ulang |
| TC-06 | Login admin | POST `/api/login.php` dengan akun valid | Sesi terbentuk | Belum diuji ulang |
| TC-07 | Login salah | POST kredensial salah | HTTP 401 | Belum diuji ulang |
| TC-08 | Tambah alat tanpa login | POST `/api/alats.php` | HTTP 401 | Belum diuji ulang |
| TC-09 | Tambah alat sebagai admin | POST data valid | HTTP 201 | Belum diuji ulang |
| TC-10 | Update alat sebagai admin | PUT data valid | HTTP 200 | Belum diuji ulang |
| TC-11 | Hapus alat sebagai admin | DELETE ID valid | HTTP 200 | Belum diuji ulang |
| TC-12 | Logout | POST `/api/logout.php` | Sesi diakhiri | Belum diuji ulang |
| TC-13 | Fallback API publik | Matikan internet lalu muat bagian Pengguna | Data fallback tampil | Belum diuji ulang |
| TC-14 | Responsive | Uji viewport 320px dan 768px | Tidak ada overflow horizontal | Belum diuji ulang |

Catat actual result dan lampirkan screenshot setelah setiap pengujian benar-benar dilakukan.
