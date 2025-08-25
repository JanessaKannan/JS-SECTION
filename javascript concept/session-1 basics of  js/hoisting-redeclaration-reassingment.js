/**
 * why use or avoid var?
 * var is considered as less safe than let or const due
 * to its function scope and re-declaration  ability.
 * 
 * 
 */

//Redeclaration and RE-assinging
var data; //declaration
data= "Info1"; //assinging
var data; //redeclaration
data= "info2"; //reassinging
console.log(data);

let a;//declaration
//let a; //redeclaration
a = 12;//assinging
b = 98;//reassinging
console.log(a);

const PI =3.14;
// const PI= 3.14;

//hoisting
console.log(name1);
var name1;
console.log(name1);


let name2="alan";
console.log(name2);

const PT1 = 3.14;

//function scope and block space
/**
 * function scope:
 * syntax:
 * function function function_name(){
 * statement;
 * }
 * function_name();-->function call
 * 
 * block scope:
 * syntax:
 * function function_name(){
 *         if(condition){
 *                  statement;--->block scope
 *          }
 * }
 */

//hoisting with function
greet();
function greet(){
    console.log("hello");
}

//hoisting with function expressions
var sayHello = function(){
    console.log("function expression");
}
sayHello();

//real-time example
function processData(){
    if(true){
        console.log(data);
        var data="data loaded";
        console.log(data);
    }
}

processData();

//redeclaration with function scope
function test(){
    var data1 = 25;
    var data1 = 35; //allowed
    console.log(data1); //35
}
test();

//re-declaration in differnt scope
let num1 = 10;
{
    let num1 = 20;
    console.log(num1);//20
}
console.log(num1);//10

//Reassigning inarray using const
const arr =[1,2,3];
arr[0] = 10;
console.log(arr);//[10,2,3]

//reassinging properties in const objects
const obj ={name:"adam",age:23}
obj.age = 30;
console.log(obj);

//reassinging in loops
let sum = 0;
for(i = 1;i<=5; i++){
    sum+=i; //reassign sum in each iteration
}
console.log(sum); //15




















