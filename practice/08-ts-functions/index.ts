// Task 8: ts-functions (Easy)
// Give every parameter a type.
//
// - Run: npm install  Then run: npx tsc  Read the errors.
// - Add a type to every parameter: price and count are numbers, text is a string, age is a number.
// - Do not use any.
// - When npx tsc shows nothing, run: node index.js
//
// Expected result:
// 15
// HELLO!
// true

function total(price:number, count:number) {
  return price * count;
}

function shout(text:string) {
  return text.toUpperCase() + "!";
}

function isAdult(age : number) {
  return age >= 18;
}

console.log(total(5, 3));
console.log(shout("hello"));
console.log(isAdult(20));
