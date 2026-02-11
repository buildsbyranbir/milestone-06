// ekta object declare kora holo

const employee = {
    name: 'Raja Rani',
    designation: 'QA',
    salary: '20000',
    experience: 1
};


// ---------------- Object.keys() ----------------
// sudhu property name (key) gulo array hisebe dibe

const keys = Object.keys(employee);
// output: ['name', 'designation', 'salary', 'experience']


// ---------------- Object.values() ----------------
// sudhu property er value gulo array hisebe dibe

const values = Object.values(employee);
// output: ['Raja Rani', 'QA', '20000', 1]


// ---------------- Object.entries() ----------------
// key + value pair array er moddhe array hisebe dibe

const entries = Object.entries(employee);
// output: [
//   ['name', 'Raja Rani'],
//   ['designation', 'QA'],
//   ['salary', '20000'],
//   ['experience', 1]
// ]


// ---------------- Console Output ----------------

console.log(keys);
console.log(values);
console.log(entries);
