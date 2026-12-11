<?php
require_once __DIR__ . '/session.php';

function authJsonError($status, $message)
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'success' => false,
        'error' => $status === 401 ? 'Unauthorized' : ($status === 403 ? 'Forbidden' : 'Request error'),
        'message' => $message
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

function requireLogin()
{
    if (empty($_SESSION['user_id']) || empty($_SESSION['role'])) {
        authJsonError(401, 'Silakan login terlebih dahulu.');
    }

    return [
        'user_id' => (int) $_SESSION['user_id'],
        'role' => (string) $_SESSION['role']
    ];
}

function requireRole(array $allowedRoles)
{
    $user = requireLogin();
    if (!in_array($user['role'], $allowedRoles, true)) {
        authJsonError(403, 'Anda tidak memiliki izin untuk melakukan tindakan ini.');
    }
}

function getCsrfToken()
{
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function requireCsrfToken()
{
    $provided = isset($_SERVER['HTTP_X_CSRF_TOKEN']) ? $_SERVER['HTTP_X_CSRF_TOKEN'] : '';
    $expected = isset($_SESSION['csrf_token']) ? $_SESSION['csrf_token'] : '';

    if ($provided === '' || $expected === '' || !hash_equals($expected, $provided)) {
        authJsonError(403, 'Token keamanan tidak valid. Muat ulang halaman dan coba kembali.');
    }
}
