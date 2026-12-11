# Dokumentasi REST API Pemweb-OBE

Base URL lokal: `http://localhost/pemweb-obe/api`  
Format respons: JSON UTF-8.  
Otorisasi mutasi: session login dengan role `admin` dan header `X-CSRF-Token` yang diperoleh dari `api/me.php` atau respons login.

| Method | Endpoint | Tujuan | Auth/Role | Request | Status utama |
|---|---|---|---|---|---|
| GET | `/health.php` | Memeriksa API | Publik | Tanpa body | 200 |
| GET | `/alats.php` | Daftar inventaris | Publik | Query opsional `search`, `kategori` | 200 |
| GET | `/alats.php?id=1` | Detail inventaris | Publik | Query `id` | 200, 400, 404 |
| POST | `/login.php` | Login admin | Publik | JSON `email`, `password` | 200, 400, 401, 422 |
| GET | `/me.php` | Memeriksa sesi dan mengambil CSRF token | Session | Tanpa body | 200, 401 |
| POST | `/logout.php` | Mengakhiri sesi | Session + CSRF | Header `X-CSRF-Token` | 200, 401, 403 |
| POST | `/alats.php` | Menambah alat | Admin + CSRF | JSON `nama`, `kategori`, `jumlah`, `kondisi` | 201, 401, 403, 422 |
| PUT/PATCH | `/alats.php` | Memperbarui alat | Admin + CSRF | JSON `id`, `nama`, `kategori`, `jumlah`, `kondisi` | 200, 400, 401, 403, 404, 422 |
| DELETE | `/alats.php?id=1` | Menghapus alat | Admin + CSRF | Query `id` | 200, 400, 401, 403, 404 |

## Contoh login

Request:

```json
{"email":"admin@example.test","password":"password-kuat"}
```

Respons berhasil (contoh struktur):

```json
{
  "success": true,
  "message": "Login berhasil.",
  "csrf_token": "<token-session>",
  "user": {"id": 1, "nama": "Administrator", "email": "admin@example.test", "role": "admin"}
}
```

## Contoh tambah inventaris

Kirim `POST /alats.php` dengan header `Content-Type: application/json` dan `X-CSRF-Token: <token-session>`.

```json
{"nama":"Mouse Wireless","kategori":"Elektronik","jumlah":5,"kondisi":"Baik"}
```

Respons berhasil menggunakan HTTP 201 dan memuat `success`, `message`, serta objek `data`.

## Contoh ubah inventaris

Kirim `PUT /alats.php` dengan header CSRF dan body:

```json
{"id":1,"nama":"Laptop Praktikum","kategori":"Elektronik","jumlah":10,"kondisi":"Baik"}
```

## Contoh hapus inventaris

Kirim `DELETE /alats.php?id=1` dengan header `X-CSRF-Token`.

## Format error

Respons error menggunakan JSON dengan properti `success: false` dan `message` atau `error`. Status umum: 400 input/ID tidak valid, 401 belum login, 403 role/token tidak diizinkan, 404 data tidak ditemukan, 405 method tidak didukung, 422 validasi gagal, dan 500 kesalahan server.
