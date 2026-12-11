# Ringkasan Security Before-After

Dokumen ini merangkum perubahan source yang dibuat pada paket finalisasi. Ini bukan pengganti bukti uji penetrasi atau pengujian runtime.

| Area | Kondisi pada source sebelum penyempurnaan | Kondisi source setelah penyempurnaan | Bukti runtime |
|---|---|---|---|
| Mutasi inventaris | Pemeriksaan role admin tersedia, tetapi tidak ada pemeriksaan token CSRF | Mutasi memerlukan session admin dan header `X-CSRF-Token` yang valid | Wajib uji token hilang/salah menghasilkan 403 |
| Logout | Logout berbasis session tanpa validasi token CSRF | Logout memerlukan login aktif dan token CSRF | Wajib uji logout dari browser |
| Edit inventaris | Endpoint update tersedia, tombol Edit belum tersedia pada tabel | Tombol Edit mengirim request PUT | Wajib uji data berubah di MySQL |
| Pagination | Pilihan jumlah data tersedia pada HTML, belum membatasi baris tabel | Pagination 5/10/20 dan navigasi halaman aktif di JavaScript | Wajib uji dataset lebih dari 5 baris |
| Respons API | JavaScript langsung memanggil `response.json()` | Pembacaan respons dipusatkan dan memberi pesan bila respons bukan JSON | Wajib uji respons sukses dan error |
| Kredensial lokal | `.env` tersedia pada working copy yang diberikan | `.env` tidak disertakan dalam ZIP; `.env.example` menjadi template | Pastikan `.env` lokal dibuat sendiri dan tidak ter-track Git |

## Pemeriksaan lanjutan
Lakukan pengujian pada PHP 8.4 sesuai Modul 15, MySQL lokal, dan browser. Simpan screenshot serta hasil HTTP pada `docs/screenshots/` dan `docs/TEST_REPORT.md`.
