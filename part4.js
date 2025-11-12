// case 1
let sekarang = new Date();
console.log(sekarang); // Menampilkan tanggal/waktu saat ini

// case 2
let Jan02_1970 = new Date(24 * 60 * 60 * 1000); // 1 Januari 1970 + 24 jam
// 1970-01-02T00:00:00.000Z
console.log(Jan02_1970);

// case 3
let case3 = Date(); // mengikuti waktu geolokasi saat ini
console.log(case3);

// case 4
let tanggal = new Date("2017-01-26"); // convert string to date
console.log(tanggal);

// case 5
let case5 = new Date(2025, 4, 2); // 1 Mei 2025, 00:00:00
console.log(case5);

// case 6
let case6 = new Date(2011, 0, 1, 2, 3, 4, 567);
console.log(case6)
console.log(case6.getFullYear()); // 2011 - casenya ketika ingin mengambil tahunnya saja
console.log(case6.getMonth()); // 0 (Januari) - casenya ketika ingin mengambil bulannya saja
console.log(case6.getDate()); // 1 - casenya ketika ingin mengambil tanggalnya saja
console.log(case6.getHours()); // 2 - casenya ketika ingin mengambil jamnya saja
console.log(case6.getMinutes()); // 3 - casenya ketika ingin mengambil menitnya saja
console.log(case6.getSeconds()); // 4 - casenya ketika ingin mengambil detiknya saja
console.log(case6.getMilliseconds()); // 567 - casenya ketika ingin mengambil milidetiknya saja

// case 7 - mengatur componen tanggal
let today = new Date();

console.log(today); // 2025-11-12T12:33:14.358Z
today.setHours(0, 0, 0, 0); // Mengatur waktu ke 00:00:00
today.setDate(today.getDate() + 5); // Menambahkan 5 hari ke tanggal saat ini
today.setMonth(today.getMonth() + 1); // Menambahkan 1 bulan ke bulan saat ini
today.setFullYear(today.getFullYear() + 1); // Menambahkan 1 tahun ke tahun saat ini
console.log(today); // 2026-12-16T17:00:00.000Z

// case 8 - feature koreksi otomatis
let koreksi = new Date(2013, 0, 33); // 33 Januari 2013 ?!?
console.log(koreksi); // ... menjadi 1 Februari 2013!

// case 9 - mengukur waktu dari proses
let mulai = new Date(); // Mulai mengukur waktu

// Lakukan sesuatu
for (let i = 0; i < 100000; i++) {
  let doSomething = i * i * i;
}

for (let i = 0; i < 2000; i++) {
  let doSomething = i * i * i;
}

let selesai = new Date(); // Selesai mengukur waktu

console.log(`Looping memakan waktu ${selesai - mulai} ms`);

// case 10 - Date.now()
let start = Date.now();

// Lakukan sesuatu
for (let i = 0; i < 100000; i++) {
  let doSomething = i * i * i;
}

let end = Date.now();
console.log(`Looping memakan waktu ${end - start} ms`);

// case 11 - Menggunakan Date.parse()
let ms = Date.parse('2012-01-26T13:51:50.417-07:00');
console.log(ms); // 1327611110417 (timestamp)