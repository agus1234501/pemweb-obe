<?php

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit("Script hanya boleh dijalankan melalui CLI.\n");
}

require_once __DIR__ . '/../config/database.php';

function ask(string $label): string
{
    echo $label;
    return trim((string) fgets(STDIN));
}

$name = ask('Nama admin: ');
$email = ask('Email admin: ');
$password = ask('Password admin (minimal 12 karakter): ');

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 12) {
    fwrite(STDERR, "Input tidak valid. Nama, email valid, dan password minimal 12 karakter diperlukan.\n");
    exit(1);
}

$pdo = db();
$check = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
$check->execute([$email]);

if ($check->fetch()) {
    fwrite(STDERR, "Email sudah terdaftar.\n");
    exit(1);
}

$insert = $pdo->prepare(
    'INSERT INTO users (nama, email, password_hash, role) VALUES (?, ?, ?, ?)'
);
$insert->execute([$name, $email, password_hash($password, PASSWORD_DEFAULT), 'admin']);

echo "Akun admin berhasil dibuat.\n";
