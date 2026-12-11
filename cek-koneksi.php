<?php
echo "<h2>Hasil Pemeriksaan Database</h2>";

echo "PHP Version: " . PHP_VERSION . "<br>";
echo "PDO tersedia: " . (class_exists('PDO') ? 'YA' : 'TIDAK') . "<br>";

echo "Driver MySQL: ";
echo in_array('mysql', PDO::getAvailableDrivers()) ? 'YA' : 'TIDAK';
echo "<br><br>";

try {
    $pdo = new PDO(
        "mysql:host=127.0.0.1;port=3306;dbname=pemweb_obe;charset=utf8mb4",
        "root",
        "",
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    echo "<b>KONEKSI DATABASE BERHASIL</b><br>";

    $tables = $pdo->query("SHOW TABLES")->fetchAll(PDO::FETCH_COLUMN);

    echo "Tabel ditemukan: " . implode(", ", $tables) . "<br>";

    $total = $pdo->query("SELECT COUNT(*) FROM alat")->fetchColumn();

    echo "Jumlah data inventaris: " . $total;

} catch (Throwable $e) {
    echo "<b>ERROR:</b><br>";
    echo htmlspecialchars($e->getMessage());
}
?>
