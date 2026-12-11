# Security Checklist Pemweb-OBE

Status `[x]` berarti kontrol ditemukan pada source. Status `[ ]` memerlukan pengujian/konfigurasi aktual.

## Konfigurasi
- [x] Kredensial database dibaca dari `.env`, bukan ditulis di source.
- [x] `.env` dikecualikan dari Git dan tidak disertakan dalam ZIP distribusi.
- [x] `.env.example` hanya memuat placeholder konfigurasi lokal.
- [x] Direktori `config`, `database`, dan `tools` memiliki aturan `.htaccess` untuk mencegah akses langsung.
- [x] Tool pembuatan admin hanya dapat dijalankan melalui CLI.

## Database dan API
- [x] Query inventaris menggunakan PDO prepared statements.
- [x] Mutasi inventaris mensyaratkan login dan role `admin`.
- [x] Mutasi inventaris dan logout memvalidasi token CSRF melalui header `X-CSRF-Token`.
- [x] Password menggunakan `password_hash` dan `password_verify`.
- [x] Error database tidak mengirim detail exception ke browser.
- [x] Data inventaris dirender menggunakan `textContent`, bukan HTML mentah.
- [ ] Uji CSRF tanpa token dan dengan token salah menghasilkan HTTP 403.
- [ ] Uji akses POST/PUT/DELETE tanpa login menghasilkan HTTP 401.
- [ ] Uji role non-admin menghasilkan HTTP 403.
- [ ] Uji validasi input invalid dan SQL injection dasar selesai.

## Deployment
- [ ] PHP 8.4 aktif sesuai standar Modul 15.
- [ ] HTTPS aktif pada hosting publik.
- [ ] `display_errors=Off` dan konfigurasi production aman.
- [ ] Kredensial database production disimpan pada environment server.
- [ ] Backup database dan pemulihan telah diuji.
