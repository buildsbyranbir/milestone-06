// Template String example (ES6)

// Backtick (` `) use kore multi-line string lekha jay
const poem = `Amm pata jora jora
marbo chabuk chorbe ghora
ore babu ghure dara
asche amar pagla ghora`;

console.log(poem);  // pura multi-line string print korbe



// Function example with template string
function sum(num1, num2) {
    const result = num1 + num2;  // dui ta number jog kora hocche
    
    // age evabe lekha hoto (+ diye string join)
    // const output = 'sum of ' + num1 + ' and ' + num2 + ' is equal to ' + result;
    
    // akhon ES6 template string use kore sohoje lekha jay
    const output = `sum of ${num1} and ${num2} is equal to ${result}`;
    
    console.log(output);  // final message print korbe
}

sum(5, 7);  // function call




// Template string diye calculation o kora jay
const price = 50;

// ${} er vitore direct calculation kora possible
const discountedPrice = `Discounted Price of ${price} after 20% discount is ${price * 0.8}`;

console.log(discountedPrice);
