# Release Notes — Pemweb-OBE

## v1.0.0-rc1
- Memisahkan source Pemweb-OBE dari file proyek lain yang sempat tercampur.
- Mempertahankan halaman utama praktikum dan modul inventaris.
- Merapikan integrasi JavaScript dengan REST API inventaris.
- Menambahkan formulir login admin pada halaman utama.
- Menggunakan konfigurasi database dari `.env`.
- Menyediakan skema database dan data demo.
- Menyediakan tool CLI untuk membuat akun admin.
- Melengkapi dokumentasi praktikum dan framework mapping.

## Catatan sebelum rilis
- Jalankan ulang pengujian database dan CRUD pada Laragon 5.
- Periksa login, logout, dan role admin.
- Uji tampilan desktop/mobile.
- Lengkapi peer review dan rehearsal demo.
- Buat tag Git pada repository bersih setelah pengujian.

## Penyempurnaan source untuk finalisasi Modul 15
- Menambahkan aksi Edit pada tabel inventaris dan menghubungkannya ke endpoint PUT.
- Mengaktifkan pagination sisi browser untuk 5, 10, dan 20 data per halaman.
- Menambahkan token CSRF untuk operasi POST, PUT/PATCH, DELETE, dan logout.
- Menyeragamkan pembacaan respons API di JavaScript agar respons HTML/kosong menghasilkan pesan diagnostik yang lebih jelas.
- Menambahkan validasi kategori, jumlah, nama, dan kondisi pada API.
- Memperbarui dokumentasi API, DoD, security checklist, test report, dan panduan demo.
- Menghapus `.env` lokal dari paket distribusi; `.env.example` tetap disertakan.
