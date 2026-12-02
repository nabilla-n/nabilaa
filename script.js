// 1. Input Data Transaksi menggunakan prompt()
let inputNama = prompt("Masukkan Nama Pelanggan:");
let inputKelas = prompt("Masukkan Kelas Pelanggan (Contoh: XI TKJ 1):");
let nomorUrut = prompt("Masukkan Nomor Urut Transaksi (Contoh: 001):");
let inputVoucher = prompt("Masukkan Jenis Voucher (Contoh: 1 Hari):");
let hargaVoucher = Number(prompt("Masukkan Harga Voucher (angka saja):"));
let jumlahBeli = Number(prompt("Masukkan Jumlah Voucher:"));
let uangBayar = Number(prompt("Masukkan Uang Pembayaran:"));

// 2. Manipulasi & Penggabungan String
let namaBersih = inputNama.trim();
let namaKapital = namaBersih.toUpperCase();
let panjangNama = namaBersih.length;
let voucherKecil = inputVoucher.toLowerCase();
let kodeTransaksi = "SV-" + nomorUrut.trim();

// 3. Perhitungan Aritmatika
const PERSEN_DISKON = 0.05;
const BIAYA_ADMIN = 1000;

let subtotal = hargaVoucher * jumlahBeli;
let diskon = subtotal * PERSEN_DISKON;
let totalBayar = subtotal - diskon + BIAYA_ADMIN;
let uangKembalian = uangBayar - totalBayar;

// 4. Menampilkan Output ke Elemen HTML
document.getElementById("out-kode").textContent = kodeTransaksi;
document.getElementById("out-nama").textContent = namaKapital;
document.getElementById("out-panjang").textContent = panjangNama;
document.getElementById("out-kelas").textContent = inputKelas.toUpperCase();
document.getElementById("out-voucher").textContent = voucherKecil;
document.getElementById("out-harga").textContent = hargaVoucher;
document.getElementById("out-jumlah").textContent = jumlahBeli;
document.getElementById("out-subtotal").textContent = subtotal;
document.getElementById("out-diskon").textContent = diskon;
document.getElementById("out-admin").textContent = BIAYA_ADMIN;
document.getElementById("out-total").textContent = totalBayar;
document.getElementById("out-bayar").textContent = uangBayar;
document.getElementById("out-kembalian").textContent = uangKembalian;

// 5. Laporan Transaksi & Pengecekan Tipe Data di Console
console.log(`=== STRUK TRANSAKSI SMART VOUCHER ===
Kode Transaksi : ${kodeTransaksi}
Nama Pelanggan : ${namaKapital} (${panjangNama} karakter)
Kelas          : ${inputKelas.toUpperCase()}
Jenis Voucher  : ${voucherKecil}
Harga Satuan   : Rp${hargaVoucher}
Jumlah Beli    : ${jumlahBeli}
Subtotal       : Rp${subtotal}
Diskon 5%      : Rp${diskon}
Biaya Admin    : Rp${BIAYA_ADMIN}
Total Bayar    : Rp${totalBayar}
Uang Bayar     : Rp${uangBayar}
Kembalian      : Rp${uangKembalian}
=====================================`);

console.log("--- Pengecekan Tipe Data (typeof) ---");
console.log("Tipe data hargaVoucher:", typeof hargaVoucher);
console.log("Tipe data jumlahBeli:", typeof jumlahBeli);
console.log("Tipe data namaKapital:", typeof namaKapital);

