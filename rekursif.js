function pow(x, n) {
  let result = 1;

  // looping
  for (let i = 0; i < n; i++) {
    // looping pertama
    // 0 < 3
    // 1 * 2 = 2

    // looping kedua
    // 1 < 3
    // 2 * 2 = 4

    // looping ketiga
    // 2 < 3
    // 4 * 2 = 8

    // looping keempat
    // 3 < 3 (false) looping berhenti
    result *= x;
  }

  return result;
}

console.log(pow(2, 3)); // 8

let company = {
  sales: [
    { name: "John", salary: 1000 },
    { name: "Alice", salary: 1600 },
  ],
  development: {
    sites: [
      { name: "Peter", salary: 2000 },
      { name: "Alex", salary: 1800 },
    ],
    internals: [{ name: "Jack", salary: 1300 }],
  },
};

function sumSalaries(department) {
  // setelah menjadi array, dia bakal sum dibagian sini
  if (Array.isArray(department)) {
    return department.reduce((sum, employee) => sum + employee.salary, 0);
  } else {
    let sum = 0;
    // konversi object menjadi array
    for (let subdep of Object.values(department)) {
      sum += sumSalaries(subdep);
    }
    return sum;
  }
}

console.log(sumSalaries(company)); // 7700
