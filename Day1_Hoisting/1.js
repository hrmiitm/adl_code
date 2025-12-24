let a = 5;
// let a = 10; let/const Cannot be redeclare

console.log("var b before", b)
var b = 5;
var b = 50; // cannbe redeclare


// ------------------

const f = function () {console.log("Function f called")}
console.log(typeof f) // special object named as function

const n = "10a"*10;
console.log(n, typeof n) // not a number, but NUMBER typed

const x = [] + {}
console.log(x, typeof x)



const a1 = {};
const b1 = {};

a1[b1] = 10;
a1["[object Object]"] = 20;

console.log(a1[b1]);