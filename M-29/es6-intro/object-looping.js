// ---------------- for...of (array er jonno) ----------------

const numbers = [1, 2, 54, 1, 4, 9];

// for...of directly array er value dibe
for (const num of numbers) {
    // console.log(num);
    // protita element ekta kore num e ashbe
}



// ---------------- for...in (object er jonno) ----------------

const employee = {
    name: 'Raja Rani',
    designation: 'QA',
    salary: 20000,
    experience: 1,
    age: 22
};

// for...in object er key gulo dibe
for (const key in employee) {
    const value = employee[key];  
    // bracket notation diye value access kora hocche
    
    console.log(key, value);
    // key ar tar value print korbe
}



// ---------------- Object.keys() + for...of ----------------

// Object.keys() object er sob key array hisebe dibe
const keys = Object.keys(employee);

console.log(keys);  
// ['name', 'designation', 'salary', 'experience', 'age']


// ekhon keys array er upor for...of use kora hocche
for (const key of keys) {
    const value = employee[key];  
    // key diye value access
    
    console.log(key, value);
}
