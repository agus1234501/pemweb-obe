# Deployment dan Fallback Checklist

| Item | Status | Bukti/catatan |
|---|---|---|
| Laragon 5 tersedia | Perlu verifikasi | Catat versi Laragon |
| PHP 8.4 aktif sesuai Modul 15 | Perlu verifikasi | Catat `php -v` dari terminal Laragon dan PHP Apache |
| Apache dan MySQL aktif | Perlu verifikasi | Screenshot Laragon |
| Database development diekspor dengan aman | Perlu dikerjakan | Jangan sertakan akun/password pribadi atau `.env` |
| `.env` dibuat dari `.env.example` | Perlu verifikasi | Jangan commit `.env` |
| Health check API HTTP 200 | Perlu verifikasi | Screenshot JSON |
| Inventaris GET berhasil | Perlu verifikasi | Screenshot tabel dan jumlah data |
| Login, CRUD, logout berhasil | Perlu verifikasi | Screenshot tanpa password/token |
| Demo API publik memiliki fallback lokal | Source tersedia, perlu diuji | Putuskan internet saat rehearsal |
| URL deployment publik | Belum tersedia | Isi setelah hosting benar-benar aktif |
| Prosedur fallback lokal diuji | Perlu dikerjakan | Catat durasi dan kendala rehearsal |
