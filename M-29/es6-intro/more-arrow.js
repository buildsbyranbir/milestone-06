// 20% discount example
// formula: amount * taxRate / 100
// const getTax = (amount, taxRate) => amount * taxRate / 100;


// simple arrow function (2 ta parameter)
const add = (p, q) => p + q;  
// p ar q jog kore return korbe



// ---------------- Single parameter arrow function ----------------
// jodi sudhu 1 ta parameter thake
// tahole () bracket na dileo chole

const getSquare = (x) => x * x;  
// x er square ber korbe

const getHalf = num => num / 2;  
// num ke 2 diye vag korbe

const firstElement = nums => nums[0];  
// array er first element return korbe

const logIt = () => console.log(78);  
// kono parameter nai
// direct 78 print korbe



// ---------------- Function Call ----------------

console.log(getSquare(8));   // 8 * 8 = 64
console.log(getHalf(18));    // 18 / 2 = 9
console.log(firstElement([29, 65, 47]));  // 29
console.log(logIt());  
// ekhane undefined asbe
// karon logIt kichu return kore na
// sudhu console.log kore



// ---------------- Anonymous Function ----------------
// je function er kono naam nai take anonymous function bole

// example (DOM event er khetre use hoy)

// document.getElementById('').addEventListener('click', () => {
//     // click korle ei function run korbe
// })

// document.getElementById('btn-click').addEventListener('click', event => {
//     // event parameter automatically pawa jay
// })


// arrow function er empty structure
// () => {

// }
