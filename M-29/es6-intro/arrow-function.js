// ---------------- Function Declaration ----------------
// normal vabe function declare kora hocche
// eta hoisted hoy (age theke call kora jay)

function add(num1, num2) {
    return num1 + num2;   // dui ta number jog kore return korche
}



// ---------------- Function Expression ----------------
// ekta variable er moddhe function store kora hocche
// eta hoisted hoy na

const addition = function (num1, num2) {
    return num1 + num2;   // dui ta number jog korche
};



// ---------------- Arrow Function (ES6) ----------------
// short syntax e function lekha jay
// jodi ek line hoy tahole return likhte hoy na

const add2 = (num1, num2) => num1 + num2;   // implicit return

const multiply = (a, b) => a * b;   // gun korche

const sumAll = (a, b, c, d, e, f) => 
    a + b + c + d + e + f;   // 6 ta value jog korche

const isFirstBig = (x, y) => x > y;  
// x jodi y theke boro hoy tahole true, nahole false return korbe



// ---------------- Multi-line Arrow Function ----------------
// jodi multiple line hoy tahole { } use korte hobe
// ar explicitly return dite hobe

const doMath = (x, y) => {
    const makeDouble = x * 2;     // x ke 2 diye gun
    const againDouble = y * 2;    // y ke 2 diye gun
    const result = makeDouble + againDouble;  // duita jog
    return result;   // final result return
};



// ---------------- Function Call ----------------

const result = add2(17, 13);  // 17 + 13
console.log(result);

const mult = multiply(5, 7);  // 5 * 7
console.log(mult);

const isBig = isFirstBig(5, 12);  // 5 > 12 ?
console.log(isBig);  // false





/*
Important Difference (Short Note)

Function Declaration → hoisted hoy(Hoisted mane kono jinis ke upore tola.)

Function Expression → hoisted hoy na

Arrow Function → short syntax, this behavior alada
*/