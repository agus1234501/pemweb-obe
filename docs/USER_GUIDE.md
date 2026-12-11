# Panduan Pengguna Pemweb-OBE

## Menjalankan aplikasi
1. Pasang Laragon 5 dan aktifkan Apache serta MySQL.
2. Salin folder proyek ke `C:\laragon\www\pemweb-obe`.
3. Buat database `pemweb_obe` di phpMyAdmin.
4. Import `database/schema.sql`.
5. Opsional, import `database/seed_demo.sql` untuk data inventaris contoh.
6. Salin `.env.example` menjadi `.env`, lalu sesuaikan host, port, nama database, user, dan password.
7. Buka `http://localhost/pemweb-obe/`.

## Melihat inventaris
Bagian Inventaris menampilkan data dari REST API. Gunakan pencarian dan filter kategori untuk menyaring data.

## Login admin
1. Buat akun admin melalui terminal Laragon: `php tools/create_admin.php`.
2. Masukkan nama, email, dan password kuat.
3. Gunakan formulir Akses Administrator pada halaman utama untuk login.
4. Setelah login, admin dapat menambah dan menghapus data inventaris melalui formulir/tombol yang tersedia.
5. Klik Logout setelah selesai.

## Daftar pengguna API
Bagian Pengguna (API) mengambil data dari JSONPlaceholder. Jika internet tidak tersedia, halaman menampilkan data contoh lokal.

## Kontak
Form kontak pada versi ini hanya memvalidasi input di sisi browser. Pengiriman ke server belum diaktifkan.
