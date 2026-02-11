const employee = {
    name: 'Raja Rani',
    designation: 'QA',
    salary: 20000,
    experience: 1,
    age: 22
};


// ---------------- Object.freeze() ----------------
// freeze korle object completely lock hoye jay
// tarpor kono property add, delete, update kora jabe na

Object.freeze(employee);


// delete korar chesta
delete employee.experience;  
// kaj korbe na (freeze kora object)


// salary update korar chesta
employee.salary = employee.salary + 5000;  
// eta o kaj korbe na


// notun property add korar chesta
employee.location = 'Dhaka';  
// eta o add hobe na


console.log(employee);
