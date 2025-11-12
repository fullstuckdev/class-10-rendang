function sayHi(phrase, who) {
  console.log(phrase + ", " + who);
}

console.log("This message appears first.");

setTimeout(sayHi, 5000, "Hello", "John"); // Hello, John

let timerId = setInterval(() => console.log("tick"), 2000);
