# Test Report Pemweb-OBE

## Ruang lingkup
Laporan ini membedakan pemeriksaan statis source dengan pengujian runtime yang harus dilakukan mahasiswa di Laragon. Paket ini tidak mengklaim browser test, database integration test, atau deployment publik telah dijalankan dari lingkungan pembuat ZIP.

## Pemeriksaan statis pada paket

| ID | Pemeriksaan | Hasil |
|---|---|---|
| S-01 | Sintaks seluruh file PHP dengan `php -l` | Lulus pada PHP CLI yang tersedia saat penyusunan paket |
| S-02 | Sintaks JavaScript dengan `node --check` | Lulus |
| S-03 | Pemeriksaan struktur endpoint CRUD dan otorisasi | Source tersedia; perlu uji runtime |
| S-04 | Pemeriksaan file `.env` pada paket distribusi | Tidak disertakan |

## Regression test runtime

| ID | Pengujian | Hasil yang diharapkan | Status mahasiswa |
|---|---|---|---|
| T-01 | Homepage | Halaman tampil tanpa error | Belum diuji ulang |
| T-02 | GET `/api/health.php` | HTTP 200 dan JSON `status: ok` | Belum diuji ulang |
| T-03 | GET `/api/alats.php` | Daftar inventaris tampil | Belum diuji ulang |
| T-04 | Pencarian dan filter kategori | Hasil sesuai kata kunci/filter | Belum diuji ulang |
| T-05 | Pagination 5/10/20 | Jumlah baris dan navigasi sesuai | Belum diuji ulang |
| T-06 | Login admin valid | Session terbentuk dan token CSRF diterima | Belum diuji ulang |
| T-07 | Login salah | HTTP 401 dengan JSON | Belum diuji ulang |
| T-08 | Tambah inventaris sebagai admin | HTTP 201 dan data tersimpan | Belum diuji ulang |
| T-09 | Edit inventaris sebagai admin | HTTP 200 dan data berubah | Belum diuji ulang |
| T-10 | Hapus inventaris sebagai admin | HTTP 200 dan data hilang | Belum diuji ulang |
| T-11 | Mutasi tanpa login | HTTP 401 | Belum diuji ulang |
| T-12 | Mutasi tanpa/dengan CSRF salah | HTTP 403 | Belum diuji ulang |
| T-13 | Logout | Session berakhir | Belum diuji ulang |
| T-14 | Fallback API publik saat offline | Data contoh lokal tampil | Belum diuji ulang |
| T-15 | Tampilan mobile | Tidak ada overflow yang mengganggu | Belum diuji ulang |

## Bukti
Simpan screenshot dan hasil uji pada `docs/screenshots/`. Catat tanggal, browser, versi PHP, versi MySQL, hasil aktual, dan tindak lanjut. Jangan mengubah status menjadi lulus tanpa bukti.
