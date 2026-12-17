
let student = {
    id : 101,
    name: "Dhanu",
    age: 18,
    department: "CSE",
    marks: 85
};

let jsonData = JSON.stringify(student);
console.log("JSON Data");
console.log(jsonData);

let studentData = JSON.parse(jsonData);

console.log("Student Details:");
console.log("ID: " + studentData.id);
console.log("Name: " + studentData.name);
console.log("Age: " + studentData.age);
console.log("Department: " + studentData.department);
console.log("Marks: " + studentData.marks);