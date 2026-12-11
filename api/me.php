<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/../config/session.php';
require_once __DIR__ . '/../config/auth.php';

if (empty($_SESSION['user_id']) || empty($_SESSION['role'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'Autentikasi diperlukan.']);
    exit;
}

echo json_encode([
    'success' => true,
    'csrf_token' => getCsrfToken(),
    'user' => [
        'id' => (int) $_SESSION['user_id'],
        'name' => (string) ($_SESSION['nama_user'] ?? ''),
        'email' => (string) ($_SESSION['email'] ?? ''),
        'role' => (string) $_SESSION['role']
    ]
], JSON_UNESCAPED_UNICODE);
