// Task 4: named-exports (Easy)
// Write a module with named exports.
//
// - main.js is ready. It imports add, multiply and PI from ./math.js. Do not change main.js.
// - In math.js, export two functions add(a, b) and multiply(a, b), and a constant PI with the value 3.14.
// - Use the word export before each one.
// - Run: node main.js
//
// Expected result:
// 5
// 20
// 3.14
export function add(a , b) {
   return a+b
}
export function multiply(a , b){
return a * b
}
export const PI = Math.PI
// your code
