<?php
ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);
header('Content-Type: application/json; charset=utf-8');

require_once dirname(__DIR__) . '/config/database.php';
require_once dirname(__DIR__) . '/config/auth.php';

function apiResponse($status, array $data)
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function readJsonInput()
{
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

$method = $_SERVER['REQUEST_METHOD'];
$allowedKondisi = ['Baik', 'Perlu Cek', 'Rusak'];
$allowedKategori = ['Elektronik', 'Mebel', 'Alat Tulis', 'Jaringan'];

try {
    $pdo = db();

    if (in_array($method, ['POST', 'PUT', 'PATCH', 'DELETE'], true)) {
        requireRole(['admin']);
        requireCsrfToken();
    }

    if ($method === 'GET') {
        $id = isset($_GET['id']) ? filter_var($_GET['id'], FILTER_VALIDATE_INT) : null;
        if (isset($_GET['id']) && (!$id || $id < 1)) {
            apiResponse(400, ['success' => false, 'message' => 'ID alat tidak valid.']);
        }

        if ($id !== null) {
            $stmt = $pdo->prepare('SELECT id, nama, kategori, jumlah, kondisi, created_at, updated_at FROM alat WHERE id = :id');
            $stmt->execute([':id' => $id]);
            $item = $stmt->fetch(PDO::FETCH_ASSOC);
            if (!$item) apiResponse(404, ['success' => false, 'message' => 'Data alat tidak ditemukan.']);
            apiResponse(200, ['success' => true, 'data' => $item]);
        }

        $kategori = trim((string) ($_GET['kategori'] ?? ''));
        $search = trim((string) ($_GET['search'] ?? ''));
        $sql = 'SELECT id, nama, kategori, jumlah, kondisi, created_at, updated_at FROM alat WHERE 1=1';
        $params = [];
        if ($kategori !== '' && $kategori !== 'Semua') {
            $sql .= ' AND kategori = :kategori';
            $params[':kategori'] = $kategori;
        }
        if ($search !== '') {
            $sql .= ' AND (nama LIKE :search_nama OR kategori LIKE :search_kategori)';
            $keyword = '%' . $search . '%';
            $params[':search_nama'] = $keyword;
            $params[':search_kategori'] = $keyword;
        }
        $sql .= ' ORDER BY id DESC';
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
        apiResponse(200, ['success' => true, 'total' => count($items), 'data' => $items]);
    }

    if ($method === 'POST') {
        $input = readJsonInput();
        $nama = trim((string) ($input['nama'] ?? ''));
        $kategori = trim((string) ($input['kategori'] ?? ''));
        $jumlah = filter_var($input['jumlah'] ?? null, FILTER_VALIDATE_INT);
        $kondisi = trim((string) ($input['kondisi'] ?? 'Baik'));
        if (strlen($nama) < 3 || strlen($nama) > 120 || !in_array($kategori, $allowedKategori, true) || $jumlah === false || $jumlah === null || $jumlah < 0 || !in_array($kondisi, $allowedKondisi, true)) {
            apiResponse(422, ['success' => false, 'message' => 'Data tidak valid. Periksa nama, kategori, jumlah, dan kondisi.']);
        }
        $stmt = $pdo->prepare('INSERT INTO alat (nama, kategori, jumlah, kondisi) VALUES (:nama, :kategori, :jumlah, :kondisi)');
        $stmt->execute([':nama' => $nama, ':kategori' => $kategori, ':jumlah' => $jumlah, ':kondisi' => $kondisi]);
        apiResponse(201, ['success' => true, 'message' => 'Data alat berhasil ditambahkan.', 'data' => ['id' => (int) $pdo->lastInsertId(), 'nama' => $nama, 'kategori' => $kategori, 'jumlah' => $jumlah, 'kondisi' => $kondisi]]);
    }

    if ($method === 'PUT' || $method === 'PATCH') {
        $input = readJsonInput();
        $id = filter_var($input['id'] ?? ($_GET['id'] ?? null), FILTER_VALIDATE_INT);
        $nama = trim((string) ($input['nama'] ?? ''));
        $kategori = trim((string) ($input['kategori'] ?? ''));
        $jumlah = filter_var($input['jumlah'] ?? null, FILTER_VALIDATE_INT);
        $kondisi = trim((string) ($input['kondisi'] ?? 'Baik'));
        if (!$id || $id < 1) apiResponse(400, ['success' => false, 'message' => 'ID alat tidak valid.']);
        if (strlen($nama) < 3 || strlen($nama) > 120 || !in_array($kategori, $allowedKategori, true) || $jumlah === false || $jumlah === null || $jumlah < 0 || !in_array($kondisi, $allowedKondisi, true)) {
            apiResponse(422, ['success' => false, 'message' => 'Data pembaruan tidak valid.']);
        }
        $stmt = $pdo->prepare('UPDATE alat SET nama = :nama, kategori = :kategori, jumlah = :jumlah, kondisi = :kondisi WHERE id = :id');
        $stmt->execute([':nama' => $nama, ':kategori' => $kategori, ':jumlah' => $jumlah, ':kondisi' => $kondisi, ':id' => $id]);
        if ($stmt->rowCount() === 0) {
            $check = $pdo->prepare('SELECT id FROM alat WHERE id = :id');
            $check->execute([':id' => $id]);
            if (!$check->fetch()) apiResponse(404, ['success' => false, 'message' => 'Data alat tidak ditemukan.']);
        }
        apiResponse(200, ['success' => true, 'message' => 'Data alat berhasil diperbarui.']);
    }

    if ($method === 'DELETE') {
        $input = readJsonInput();
        $id = filter_var($_GET['id'] ?? ($input['id'] ?? null), FILTER_VALIDATE_INT);
        if (!$id || $id < 1) apiResponse(400, ['success' => false, 'message' => 'ID alat tidak valid.']);
        $stmt = $pdo->prepare('DELETE FROM alat WHERE id = :id');
        $stmt->execute([':id' => $id]);
        if ($stmt->rowCount() === 0) apiResponse(404, ['success' => false, 'message' => 'Data alat tidak ditemukan.']);
        apiResponse(200, ['success' => true, 'message' => 'Data alat berhasil dihapus.']);
    }

    header('Allow: GET, POST, PUT, PATCH, DELETE');
    apiResponse(405, ['success' => false, 'message' => 'Metode HTTP tidak diizinkan.']);
} catch (Throwable $exception) {
    error_log('[api/alats.php] ' . $exception->getMessage());
    apiResponse(500, ['success' => false, 'message' => 'Terjadi kesalahan server. Periksa PHP error log.']);
}
