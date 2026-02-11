// ES6 example

// console.log(name);
// console.log('device value', device)
// var device = 'laptop';

// upor er code ta hoisting er example
// var diye declare korle undefined pawa jay (hoisting er jonno)



// const diye variable declare korle
// variable er value reassign (abar notun value deya) kora jabe na

const name = 'Bangladesh';
const countryName = 'BD ' + name;  // string join kora hocche
console.log(countryName)



// let diye variable declare korle
// variable er value porobortite change kora jabe

let price = 120;
price = 150;   // value update kora hocche
console.log(price)



// const diye primitive value change kora jay na
const charge = 50;
// charge = 45;  // eta dile error dibe (reassign kora jabe na)



// push use kore array te notun element add kora jay
// const holeo array er moddher value change kora jay

const dress = ['shirt', 'pant', 'jacket'];
dress.push('maflar')  // notun element add
console.log(dress)



// const object holeo tar property change kora jay
// kintu pura object reassign kora jabe na

const student = {name: 'jaglul', marks: 50}
student.marks = 60;   // property update
console.log(student)
