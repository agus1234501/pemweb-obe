# Pemetaan Fitur Pemweb-OBE ke Konsep Framework Modern

| Fitur saat ini | Konsep framework | Contoh penerapan | Manfaat | Trade-off |
|---|---|---|---|---|
| Navbar, section, tabel, form | Component | React/Vue component | UI dapat digunakan ulang | Perlu build tooling dan pola state |
| Endpoint `api/alats.php` | Route | Laravel routes | URL dan HTTP method terorganisasi | Perlu migrasi endpoint |
| Logika CRUD inventaris | Controller | Laravel controller | Logika request terpisah dari tampilan | Menambah struktur dan file |
| Tabel `users`, `alat`, `peminjaman` | ORM/Model | Eloquent | Relasi dan query lebih mudah dirawat | Perlu memahami ORM dan migrasi |
| Pemeriksaan sesi/role | Middleware | Laravel middleware | Kontrol akses terpusat | Konfigurasi dan debugging tambahan |

Pemetaan ini merupakan analisis konseptual. Proyek tidak wajib dimigrasikan ke framework.
