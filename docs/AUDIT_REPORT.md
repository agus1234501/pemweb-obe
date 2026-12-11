# Audit Report — Pemweb-OBE

## Ruang lingkup
Audit ini dibatasi pada halaman praktikum, pengelolaan inventaris melalui REST API, autentikasi admin, konfigurasi database, dan dokumentasi.

## Temuan campuran proyek pada paket sumber
Paket sumber awal berisi sejumlah file yang mengacu pada aplikasi lain, termasuk dashboard kreator, studio desain, seller verification, panel super admin, dan konfigurasi database dengan nama database berbeda. File-file tersebut tidak digunakan oleh halaman praktikum Pemweb-OBE dan telah dipisahkan dari paket bersih.

## Tindakan pembersihan
- Mempertahankan `index.html`, `Style.css`, `js/app.js`, dan helper inventaris yang relevan.
- Mempertahankan REST API inventaris dan health check.
- Mempertahankan autentikasi sesi admin yang digunakan untuk operasi mutasi.
- Menghapus modul dashboard kreator, studio desain, seller verification, dan panel super admin.
- Menghapus executable Laragon, direktori runtime Laragon, file telemetri, dan file proyek lain yang tidak diperlukan.
- Menghapus metadata `.git` dari arsip bersih agar riwayat konflik lama tidak ikut terbawa.
- Menghapus kredensial hosting dari konfigurasi database dan menggantinya dengan `.env`.
- Menyatukan skema database pada `database/schema.sql`.

## Batasan
Pembersihan source tidak membuktikan seluruh fitur berjalan. Koneksi MySQL, autentikasi, operasi CRUD, tampilan browser, dan responsive layout harus diuji ulang pada Laragon 5.
