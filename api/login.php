<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/session.php';
require_once __DIR__ . '/../config/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Gunakan metode POST.']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Format JSON tidak valid.']);
    exit;
}

$email = filter_var(trim((string) ($input['email'] ?? '')), FILTER_VALIDATE_EMAIL);
$password = (string) ($input['password'] ?? '');
if (!$email || $password === '') {
    http_response_code(422);
    echo json_encode(['success' => false, 'error' => 'Email dan password wajib diisi dengan benar.']);
    exit;
}

try {
    $stmt = db()->prepare('SELECT id, nama, email, password_hash, role FROM users WHERE email = :email LIMIT 1');
    $stmt->execute([':email' => $email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user || !password_verify($password, $user['password_hash'])) {
        http_response_code(401);
        echo json_encode(['success' => false, 'error' => 'Email atau password salah.']);
        exit;
    }

    session_regenerate_id(true);
    $_SESSION['user_id'] = (int) $user['id'];
    $_SESSION['nama_user'] = (string) $user['nama'];
    $_SESSION['email'] = (string) $user['email'];
    $_SESSION['role'] = (string) $user['role'];
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));

    echo json_encode([
        'success' => true,
        'message' => 'Login berhasil.',
        'csrf_token' => $_SESSION['csrf_token'],
        'user' => [
            'id' => (int) $user['id'],
            'nama' => (string) $user['nama'],
            'email' => (string) $user['email'],
            'role' => (string) $user['role']
        ]
    ], JSON_UNESCAPED_UNICODE);
} catch (Throwable $exception) {
    error_log('[login.php] ' . $exception->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Terjadi kesalahan pada server.']);
}
