console.log("This is console method on JS");
console.log("This is an error");
console.log("Warining message");
console.log("Information message");
console.log("Debugging details....");

//object-->JSON format
const students=[
    {sname:"arun",grade:"A"},
    {sname:"riya",grade:"B"},
];
console.table(students);

console.group("group logs");
console.logs("message-1");
console.logs("message-2");
console.groupEnd();

console.groupCollapsed("collapsed group");
console.log("Message inside collapsed group");
console.groupEnd();

let isAdult=false;
console.assert(isAdult,"This person is not adult!...");