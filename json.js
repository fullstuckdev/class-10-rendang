// Object
let student = {
  name: "John",
  age: 30,
  isAdmin: false,
  courses: ["html", "css", "js"],
  spouse: null,
};

console.log(student);

// OUTPUT dari Object
// {
//   name: 'John',
//   age: 30,
//   isAdmin: false,
//   courses: [ 'html', 'css', 'js' ],
//   spouse: null
// }

// convert object to JSON
let json = JSON.stringify(student);
console.log(json);

// OUTPUT dari JSON
// {"name":"John","age":30,"isAdmin":false,"courses":["html","css","js"],"spouse":null}

// nilai object yang tidak bisa di konversi
// 1. method diabaikan
// 2. Symbol diabaikan
// 3. undefined diabaikan

// JSON.stringify hanya menerima properti dalam object yang nilainya valid.
// syaratnya itu harus berbentuk properties:
// "value": "data" dan datanya tidak undefined
// JSON biasanya digunakan buat mengirim data dan menerima data

let user = {
  name: "John", // properti yang nilainya ada, tidak undefined
  age: 30, // properti yang nilainya ada, tidak undefined
  contoh: null, // sudah di deklarasikan tapi datanya kosong (null)
  sayHi() {
    // diabaikan - fungsi bukan nilai yang valid dalam JSON
    console.log("Hello");
  },
  [Symbol("id")]: 123, // diabaikan - Symbol bukan nilai yang valid dalam JSON
  something: undefined, // diabaikan - undefined bukan nilai yang valid dalam JSON
};

console.log(JSON.stringify(user)); // {}

// object 0 (hotel)
let hotel = {
  nama: "Hotel Hebat",
  alamat: "Jalan Raya No. 1",
  bintang: 5,
};

// Object 1 (room)
let room = {
  hotel: hotel, // nested object (object di dalam object)
  number: 23, // properties
};

// { number: 23 } // before
console.log(room);

// Object 2 (meetup)
let meetup = {
  title: "Conference",
  participants: [{ name: "John" }, { name: "Alice" }], // array of objects
  place: room, // nested object (object di dalam object)
};

// fungsinya buat nambahin properties ke object room
// object.property = value; -> syntaxnya seperti ini
room.data = meetup;
room.nama = "taufik";
room.email = "taufik@gmail.com";
room.data.participants[2] = { name: "Taufik" };

// data, nama, email, number

// { number: 23, nama: 'taufik', email: 'taufik@gmail.com' } // after
console.log(room);

// bagian kiri adalah object yang kita ambil
// bagian kanan adalah value dari object yang kita ambil
console.log(meetup.participants);
let jsontoday = JSON.stringify(meetup, [
  "title",
  "participants",
  "place",
  "name",
  "number",
]);
console.log(jsontoday);

let userData = {
  name: "John",
  age: 25,
  roles: {
    isAdmin: false,
    isEditor: true,
  },
};

console.log(JSON.stringify(userData, null, 2));

let room2 = {
  number: 23, // menggunakan this.number untuk mengakses properti number
  nama: "taufik", // menggunakan this.nama untuk mengakses properti nama
  email: "taufik@gmail.com", // menggunakan this.email untuk mengakses properti email
  phone: "08123456789", // menggunakan this.phone untuk mengakses properti phone
  toJSON() {
    return { nama: this.nama, number: this.number };
  },
};

let meetup2 = {
  title: "Conference",
  room2,
};

console.log(JSON.stringify(room2)); // 23
console.log(JSON.stringify(meetup2));

// convert dari json ke object
let json3 =
  '{"name": "John", "age": 35, "isAdmin": false, "friends": [0,1,2,3]}';

console.log(json3);
let convertToObject = JSON.parse(json3);
console.log(convertToObject);
