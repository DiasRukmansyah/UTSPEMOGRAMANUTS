//---------------------------------------------------
// Format angka ke rupiah
//---------------------------------------------------
function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR"
    }).format(angka);
}

//---------------------------------------------------
// Tambah baris item baru
//---------------------------------------------------
function tambahItem() {
    const container = document.getElementById("item-container");

    const item = document.createElement("div");
    item.classList.add("item-row");

    item.innerHTML = `
        <input type="text" name="barang[]" class="barang" placeholder="Nama Barang" required>

        <input type="number" name="harga[]" class="harga" placeholder="Harga" required
               oninput="updateTotal(this)">

        <input type="number" name="jumlah[]" class="jumlah" placeholder="Jumlah" required
               oninput="updateTotal(this)">

        <input type="text" class="total" placeholder="Total" readonly>

        <button type="button" class="hapus" onclick="hapusItem(this)">X</button>
    `;

    container.appendChild(item);
}

//---------------------------------------------------
// Hapus item baris
//---------------------------------------------------
function hapusItem(button) {
    button.parentElement.remove();
}

//---------------------------------------------------
// Hitung total otomatis per baris
//---------------------------------------------------
function updateTotal(element) {
    const row = element.parentElement;

    const harga = row.querySelector(".harga").value || 0;
    const jumlah = row.querySelector(".jumlah").value || 0;

    const total = harga * jumlah;

    row.querySelector(".total").value = total > 0 ? formatRupiah(total) : "";
}

//---------------------------------------------------
// Hitung total seluruh transaksi
//---------------------------------------------------
function totalKeseluruhan() {
    let total = 0;

    document.querySelectorAll(".item-row").forEach(row => {
        const harga = parseInt(row.querySelector(".harga").value) || 0;
        const jumlah = parseInt(row.querySelector(".jumlah").value) || 0;

        total += harga * jumlah;
    });

    document.getElementById("grand-total").innerText = formatRupiah(total);
}

//---------------------------------------------------
// Simpan transaksi ke localStorage
//---------------------------------------------------
function simpanTransaksi() {
    const items = [];

    document.querySelectorAll(".item-row").forEach(row => {
        items.push({
            barang: row.querySelector(".barang").value,
            harga: row.querySelector(".harga").value,
            jumlah: row.querySelector(".jumlah").value,
            total: row.querySelector(".harga").value * row.querySelector(".jumlah").value
        });
    });

    let riwayat = JSON.parse(localStorage.getItem("penjualan")) || [];
    riwayat.push({
        tanggal: new Date().toLocaleString(),
        items: items
    });

    localStorage.setItem("penjualan", JSON.stringify(riwayat));
    localStorage.setItem("totalBelanja", total);


    alert("Transaksi berhasil disimpan!");
    tampilkanRiwayat();
}

//---------------------------------------------------
// Tampilkan riwayat transaksi di halaman
//---------------------------------------------------
function tampilkanRiwayat() {
    const area = document.getElementById("riwayat");

    let riwayat = JSON.parse(localStorage.getItem("penjualan")) || [];
    // Ambil data keranjang dari localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Tambahkan produk ke keranjang
function addToCart(nama, harga) {
    // Cek apakah produk sudah ada dalam keranjang
    let index = cart.findIndex(item => item.nama === nama);

    if (index !== -1) {
        // Jika sudah ada, tambah jumlahnya
        cart[index].jumlah += 1;
    } else {
        // Jika belum ada, tambahkan item baru
        cart.push({
            nama: nama,
            harga: harga,
            jumlah: 1
        });
    }

    // Simpan ke localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    alert(nama + " berhasil ditambahkan ke keranjang!");
}


    area.innerHTML = "";

    riwayat.forEach((trx, i) => {
        const box = document.createElement("div");
        box.classList.add("riwayat-box");

        let listBarang = "";
        trx.items.forEach(item => {
            listBarang += `
                <li>${item.barang} — ${item.jumlah} x ${formatRupiah(item.harga)} 
                = <strong>${formatRupiah(item.total)}</strong></li>
            `;
        });

        box.innerHTML = `
            <h4>Transaksi ${i+1} — ${trx.tanggal}</h4>
            <ul>${listBarang}</ul>
        `;

        area.appendChild(box);
    });
}

//---------------------------------------------------
// Load awal
//---------------------------------------------------
window.onload = function () {
    tampilkanRiwayat();
};
