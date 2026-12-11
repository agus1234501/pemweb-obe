# Definition of Done (DoD) — Pemweb-OBE v1.0.0-rc1

Checklist ini adalah kontrol finalisasi. Item yang memerlukan aktivitas eksternal atau pengujian browser tetap belum selesai sampai bukti aktual dilampirkan.

## Integrasi aplikasi
- [x] Frontend HTML/CSS/JavaScript terhubung dengan REST API PHP.
- [x] Endpoint health check tersedia.
- [x] API inventaris menyediakan GET, POST, PUT, PATCH, dan DELETE.
- [x] Konfigurasi database membaca `.env` dan query menggunakan PDO prepared statements.
- [x] Login/logout session dan pemeriksaan role admin tersedia pada source.
- [x] UI menyediakan detail, tambah, edit, hapus, pencarian, filter, dan pagination.
- [ ] Login, CRUD, pencarian, filter, pagination, dan logout lulus uji end-to-end pada browser.
- [ ] Uji desktop dan mobile selesai dengan screenshot aktual.

## Kualitas dan keamanan
- [x] Password disimpan dengan `password_hash` dan diverifikasi dengan `password_verify`.
- [x] Operasi mutasi inventaris dibatasi untuk role admin.
- [x] Token CSRF diterapkan pada operasi mutasi berbasis session.
- [x] Query database menggunakan prepared statements.
- [x] `.env` dikecualikan dari Git dan tidak disertakan pada paket distribusi.
- [ ] Uji negatif CSRF, akses tanpa login, role non-admin, dan input tidak valid selesai.
- [ ] Regression test pada Laragon 5 + PHP 8.4 selesai.

## Dokumentasi
- [x] README, ERD, API docs, user guide, framework mapping, dan deployment guide tersedia.
- [x] Security checklist, test report, release notes, dan AI Usage Log tersedia.
- [ ] Screenshot aktual aplikasi dan bukti pengujian disimpan pada `docs/screenshots/`.
- [ ] URL staging/production ditambahkan setelah deployment sungguhan.

## Proses individual dan release
- [ ] Peer review satu PR/commit range teman sejawat dilakukan dan bukti autentik dilampirkan.
- [ ] Temuan issue prioritas diperbaiki dan commit dihubungkan ke issue/review.
- [ ] Tag `v1.0.0-rc1` diverifikasi pada repository remote.
- [ ] Rehearsal demo individual dilakukan dan checklist diisi.
- [ ] Commit history dan identitas author diverifikasi.

## Kriteria keputusan
Paket source dan dokumentasi telah disiapkan sebagai release candidate untuk diuji. Jangan menyatakan seluruh tugas selesai sebelum seluruh kotak yang belum dicentang memiliki bukti.
