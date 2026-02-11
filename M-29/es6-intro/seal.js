const employee = {
    name: 'Raja Rani',
    designation: 'QA',
    salary: 20000,
    experience: 1,
    age: 22
};


// ---------------- Object.seal() ----------------
// seal korle notun property add kora jabe na
// delete kora jabe na
// kintu existing property update kora jabe

Object.seal(employee);


// delete korar chesta
delete employee.experience;  
// kaj korbe na (delete hobe na)


// salary update korchi
employee.salary = employee.salary + 5000;  
// eta kaj korbe (update allowed)


// notun property add korar chesta
employee.location = 'Dhaka';  
// eta add hobe na

console.log(employee);
