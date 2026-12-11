<?php

/**
 * Konfigurasi koneksi database Pemweb-OBE
 * Kompatibel dengan PHP 7.4+
 */

// ========================================
// 1. MEMBACA FILE ENVIRONMENT
// ========================================

$envPath = dirname(__DIR__) . '/.env';

if (file_exists($envPath) && is_readable($envPath)) {

    $lines = file(
        $envPath,
        FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES
    );

    foreach ($lines as $line) {

        $line = trim($line);

        // Lewati baris kosong dan komentar
        if (
            $line === '' ||
            strpos($line, '#') === 0 ||
            strpos($line, '=') === false
        ) {
            continue;
        }

        // Pisahkan nama variabel dan nilainya
        $parts = explode('=', $line, 2);

        $key = trim($parts[0]);
        $value = trim($parts[1]);

        // Hilangkan tanda kutip
        $value = trim($value, "\"'");

        // Masukkan konfigurasi ke environment
        if ($key !== '' && !isset($_ENV[$key])) {
            $_ENV[$key] = $value;
        }
    }

} else {

    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');

    echo json_encode([
        'success' => false,
        'message' => 'File .env tidak ditemukan.'
    ]);

    exit;
}

// ========================================
// 2. MENGAMBIL KONFIGURASI DATABASE
// ========================================

$host = $_ENV['DB_HOST'] ?? '127.0.0.1';
$port = $_ENV['DB_PORT'] ?? '3306';
$dbName = $_ENV['DB_NAME'] ?? '';
$dbUser = $_ENV['DB_USER'] ?? '';
$dbPass = $_ENV['DB_PASS'] ?? '';

// Validasi konfigurasi
if ($dbName === '' || $dbUser === '') {

    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');

    echo json_encode([
        'success' => false,
        'message' => 'Konfigurasi database belum lengkap.'
    ]);

    exit;
}

// ========================================
// 3. MEMERIKSA DRIVER PDO MYSQL
// ========================================

if (
    !extension_loaded('pdo') ||
    !in_array('mysql', PDO::getAvailableDrivers(), true)
) {

    error_log('PDO MySQL extension tidak tersedia.');

    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');

    echo json_encode([
        'success' => false,
        'message' => 'Driver PDO MySQL tidak tersedia.'
    ]);

    exit;
}

// ========================================
// 4. MEMBUAT KONEKSI DATABASE
// ========================================

$dsn = "mysql:host={$host};port={$port};dbname={$dbName};charset=utf8mb4";

try {

    $pdo = new PDO(
        $dsn,
        $dbUser,
        $dbPass,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false
        ]
    );

} catch (PDOException $exception) {

    // Simpan detail error pada log server
    error_log(
        'Database connection failed: ' .
        $exception->getMessage()
    );

    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');

    echo json_encode([
        'success' => false,
        'message' => 'Koneksi database gagal. Periksa konfigurasi MySQL.'
    ]);

    exit;
}

// ========================================
// 5. FUNGSI KONEKSI DATABASE
// ========================================

function db(): PDO
{
    global $pdo;

    return $pdo;
}
