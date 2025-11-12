function pengurangan() {
  let counter = 0;
  return function () {
    return counter--;
  };
}

function makeCounter() {
  let count = 0;
  let tambah = 5;

  return function () {
    return (count += tambah);
  };
}

const counter = makeCounter();

console.log(counter()); // 5
console.log(counter()); // 10
console.log(counter()); // 15

function f() {
  let value = 123;

  return function () {
    console.log(value);
  };
}

let g = f(); // g menyimpan referensi ke Lexical Environment dari f()

g(); // 123

g = null; // Sekarang Lexical Environment bisa dihapus dari memori

let user = {
  sayHi() {
    console.log("Hi");
  },
  sayBye: function () {
    console.log("Bye");
  },
};

console.log(user.sayHi.name); // sayHi
console.log(user.sayBye.name); // sayBye

function sayHi() {
  console.log("Hi");

  // melacak berapa kali fungsi ini dipanggil
  sayHi.counter++;
}

sayHi.counter = 0; // nilai awal

sayHi(); // Hi
sayHi(); // Hi
sayHi(); // Hi
sayHi(); // Hi
sayHi(); // Hi
sayHi(); // Hi
sayHi(); // Hi
sayHi(); // Hi

console.log(`Called ${sayHi.counter} times`); // Called 2 times

let sayHi2 = function func(who) {
  if (who) {
    console.log(`Hello, ${who}`);
  } else {
    func("Guest"); // menggunakan func untuk memanggil dirinya sendiri
  }
};

sayHi2(); // Hello, Guest