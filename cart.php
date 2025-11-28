<?php
// cart.php
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Keranjang Belanja</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<h2>Keranjang Belanja</h2>

<table id="cartTable">
    <thead>
        <tr>
            <th>Produk</th>
            <th>Harga</th>
            <th>Jumlah</th>
            <th>Total</th>
            <th>Aksi</th>
        </tr>
    </thead>
    <tbody></tbody>
</table>

<br>
<a href="checkout.php" class="btn">Checkout</a>
<a href="index.php" class="btn-secondary">Kembali Belanja</a>

<script src="script.js"></script>
</body>
</html>
