<?php
// index.php
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Daftar Produk</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<h2>Daftar Produk</h2>

<div class="product-container">
    <div class="product">
        <h3>Keyboard Gaming</h3>
        <p>Rp 250000</p>
        <button onclick="addToCart('Keyboard Gaming', 250000)">Tambah ke Keranjang</button>
    </div>

    <div class="product">
        <h3>Mouse Wireless</h3>
        <p>Rp 150000</p>
        <button onclick="addToCart('Mouse Wireless', 150000)">Tambah ke Keranjang</button>
    </div>

    <div class="product">
        <h3>Headset</h3>
        <p>Rp 300000</p>
        <button onclick="addToCart('Headset', 300000)">Tambah ke Keranjang</button>
    </div>
</div>

<br>
<a href="cart.php" class="btn">Lihat Keranjang</a>

<script src="script.js"></script>
</body>
</html>
