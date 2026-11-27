// 1. Membuat array berisi angka acak
const angkaAcak = [42, 15, 8, 91, 24, 67, 10, 33];
console.log("Array Awal:", angkaAcak);

// 2. Mengurutkan nilai dari terbesar ke terkecil (Descending)
// Gunakan [...angkaAcak] agar array asli tidak ikut berubah urutannya
const terbesarKeTerkecil = [...angkaAcak].sort((a, b) => b - a);
console.log("Terbesar ke Terkecil:", terbesarKeTerkecil);

// 3. Mengurutkan nilai dari terkecil ke terbesar (Ascending)
const terkecilKeTerbesar = [...angkaAcak].sort((a, b) => a - b);
console.log("Terkecil ke Terbesar:", terkecilKeTerbesar);

// 4. Menjumlahkan semua nilai di dalam array
const totalNilai = angkaAcak.reduce((total, angka) => total + angka, 0);
console.log("Total Penjumlahan:", totalNilai);

// 5. Menampilkan angka genap saja (bilangan ganjil tidak ditampilkan)
const hanyaGenap = angkaAcak.filter(angka => angka % 2 === 0);
console.log("Hanya Bilangan Genap:", hanyaGenap);