// ---------------- Object Destructuring ----------------

// ekhane ekta object theke direct property ber kora hocche
// tax = 7 default value (jodi object e tax na thake)

const { price, quantity, tax = 7 } = { 
    name: 'shirt', 
    price: 500, 
    quantity: 7 
};

// console.log(price, quantity, tax);
// output: 500 7 7
// karon object e tax nai, tai default 7 use korbe



// ---------------- Calculation ----------------

// ekhane amra destructured price use korchi

const discount = price * 20 / 100;   // 20% discount
const yourPay = price - discount;    // discount bad diye ja thake
const vatAmount = price * 7 / 100;   // 7% VAT
const totalAmount = yourPay + vatAmount;  // final amount

// console.log(totalAmount);



// ---------------- Object Destructuring (another example) ----------------

const device = { 
    name: 'phone', 
    brand: 'samsung', 
    price: 17000 
};

const { brand } = device;  
// device object theke sudhu brand property ber kora hocche

// console.log(brand);



// --------------------------------------------------- //


// ---------------- Array Destructuring ----------------

const numbers = [25, 88, 89, 101];

const [first, second] = numbers;  
// first = 25
// second = 88

const [math, physics] = [90, 99];  
// math = 90
// physics = 99

console.log(physics);  // 99
