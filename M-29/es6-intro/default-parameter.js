// sum function
// ekhane num1 ar num2 er default value 0
// jodi kono value na dei tahole 0 dhora hobe

function sum(num1 = 0, num2 = 0) {
    const total = num1 + num2;  // dui ta number jog kora hocche
    console.log(num1, num2, total);  // num1, num2 ar total print korbe
}

// NaN mane Not a Number
// jodi default value na thakto ar sudhu ekta value ditam
// tahole undefined + number = NaN hoto

// sum(10);      // num1 = 10, num2 = 0 (default use korbe)
// sum(10, 40);  // num1 = 10, num2 = 40



// multiply function
// gun korar khetre safe value holo 1
// tai default value 1 dewa hoyeche

function multiply(num1 = 1, num2 = 1) {
    const result = num1 * num2;  // dui ta number gun kora hocche
    console.log(result);  // result print korbe
}

multiply();  // kono value na dile 1 * 1 = 1



// fullName function
// last er default value empty string ''
// jodi last na dei tahole blank thakbe

function fullName(first, last = '') {
    const name = first + '' + last;  
    // first ar last ekshathe join kora hocche
    console.log(name);  // full name print korbe
}

fullName('kamruzzaman');  
// ekhane sudhu first dewa hoyeche
// last na thakay '' (empty string) use korbe



/*
Thumb rule mone rakhar jonno:

add, subtract --> 0
multiply --> 1
string --> ''
array --> []
object --> {}
*/
