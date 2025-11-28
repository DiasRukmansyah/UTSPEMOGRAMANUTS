<?php
// Ambil data dari checkout
$nama   = $_POST['nama'];
$alamat = $_POST['alamat'];
$hp     = $_POST['hp'];
$total  = $_POST['total']; // dikirim dari JS

// --- Perhitungan ulang untuk keamanan (jika ingin dicek ulang) ---
// Misal harga dan jumlah item dikirim dari keranjang dalam bentuk array
// Contoh:
// $_POST['harga'] = [10000, 15000];
// $_POST['jumlah'] = [2, 1];

if (isset($_POST['harga']) && isset($_POST['jumlah'])) {
    $hargaList  = $_POST['harga'];
    $jumlahList = $_POST['jumlah'];

    $totalServer = 0;

    for ($i = 0; $i < count($hargaList); $i++) {
        $totalServer += $hargaList[$i] * $jumlahList[$i];
    }

    // Override total dari user agar tidak bisa dimanipulasi
    $total = $totalServer;
}


// --- OUTPUT STRUK PEMBAYARAN ---
echo "<h2>Pembayaran Berhasil!</h2>";
echo "<p><strong>Nama:</strong> $nama</p>";
echo "<p><strong>Alamat:</strong> $alamat</p>";
echo "<p><strong>No HP:</strong> $hp</p>";
echo "<p><strong>Total Pembayaran:</strong> Rp " . number_format($total, 0, ',', '.') . "</p>";

echo "<br><a href='index.php'>Kembali ke Produk</a>";
?>
