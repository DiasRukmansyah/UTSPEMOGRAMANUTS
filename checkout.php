<?php
// checkout.php
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Checkout</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<h2>Checkout</h2>

<form action="process_checkout.php" method="POST">
    <label>Nama Pembeli</label>
    <input type="text" name="nama" required>

    <label>Alamat</label>
    <textarea name="alamat" required></textarea>

    <label>Nomor HP</label>
    <input type="text" name="hp" required>

    <h3>Total Pembayaran: <span id="checkoutTotal"></span></h3>

    <input type="hidden" id="totalInput" name="total">

    <button type="submit" class="btn">Bayar</button>
</form>

<script src="script.js"></script>
<script>
// Ambil total dari localStorage
let totalBayar = localStorage.getItem("totalBelanja");

// Jika tidak ada data (user masuk tanpa keranjang)
if (!totalBayar) {
    totalBayar = 0;
}

// Tampilkan ke halaman
document.getElementById("checkoutTotal").innerText = "Rp " + totalBayar;

// Kirim ke form POST
document.getElementById("totalInput").value = totalBayar;
</script>

</body>
</html>
