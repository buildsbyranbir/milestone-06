// ---------------- Spread Operator Example ----------------

const numbers = [87, 118, 5, 91];

console.log(numbers);     
// pura array ekshathe print korbe → [87, 118, 5, 91]

console.log(...numbers);  
// spread kore alada alada value print korbe → 87 118 5 91



// Math.max normally alada alada value ney
// tai spread use kore array ke venge dewa hoy

const max = Math.max(...numbers);
// numbers array er sob value alada kore pathano hocche
console.log(max);   // max value ber korbe (118)



// ---------------- Copy Problem (Reference Issue) ----------------

// const first = [1, 2, 3, 4, 5];
// const second = first   // eta same reference
// second.push(6);
// console.log(first)  // first o change hoye jeto



// ---------------- Proper Copy using Spread ----------------

const first = [1, 2, 3, 4, 5];

const second = [...first];  
// spread diye copy banano holo (notun array)

const third = [0, ...first, 97, 45, 12];  
// notun array banano holo
// first er age 0 add
// first er pore 97, 45, 12 add

second.push(6);  
// sudhu second change hobe

// console.log(first);   // change hobe na
// console.log(third);



// ---------------- Array Merge ----------------

const ages = [45, 45, 1];
const prices = [98, 65, 45];

const all = [...ages, 5555, ...prices];
// ages er sob value + 5555 + prices er sob value
console.log(all);



// ---------------- Object Spread ----------------

// const person = { name: 'Parmisan', age: 25 };

// const employee = { designation: 'dev', ...person };
// person er sob property copy kore employee e add kora hocche

// console.log(employee);



// ---------------- Spread in Function ----------------

// const total = (a, b, c) => a + b + c;

// const result = total(45, 65, 21);

// const digits = [78, 55, 66];

// total(...digits);
// digits array ke venge 3 ta argument hisebe pathano hocche
