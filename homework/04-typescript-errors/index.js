// Task 4: typescript-errors (Easy)
// Read the errors of TypeScript and fix the values.
//
// - Run: npm install  Then run: npx tsc
// - Fix the values, not the types: age is the number 25, isStudent is true.
// - Run npx tsc again, then: node index.js
//
// Expected result:
// node index.js  ->  Ana is 25 and true
const userName = "Ana";
let age = 25;
const isStudent = true;
function describe(name, years) {
    return name + " is " + years;
}
console.log(describe(userName, age));
console.log(isStudent);
export {};
