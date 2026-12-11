# ERD Proyek Pemweb-OBE

Database: `pemweb_obe`

## Entitas dan atribut

### users
- `id` (PK)
- `nama`
- `email` (unik)
- `password_hash`
- `role` (`admin`, `petugas`, `viewer`)
- `created_at`

### alat
- `id` (PK)
- `nama`
- `kategori`
- `jumlah`
- `kondisi` (`Baik`, `Perlu Cek`, `Rusak`)
- `created_at`
- `updated_at`

### peminjaman
- `id` (PK)
- `user_id` (FK ke `users.id`)
- `alat_id` (FK ke `alat.id`)
- `jumlah`
- `tanggal_pinjam`
- `tanggal_kembali`
- `status` (`Diajukan`, `Dipinjam`, `Selesai`, `Ditolak`)
- `created_at`

## Relasi
- Satu pengguna dapat memiliki banyak catatan peminjaman. Relasi `users` 1:N `peminjaman`.
- Satu alat dapat muncul pada banyak catatan peminjaman. Relasi `alat` 1:N `peminjaman`.
- Setiap catatan peminjaman terhubung ke satu pengguna dan satu alat.

Skema SQL yang menjadi acuan terdapat pada `database/schema.sql`.
