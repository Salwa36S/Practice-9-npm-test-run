// Task 7: first-typescript (Medium)
// Install TypeScript, read its errors and fix them.
//
// - Run: npm install --save-dev typescript
// - Run: npx tsc  It checks index.ts (the settings are in tsconfig.json). Read the two errors.
// - Fix index.ts: give name a type, and send a number to double.
// - Run npx tsc again. It makes the file index.js. Run: node index.js
// - Open index.js and compare it with index.ts. Where are the types?
//
// Expected result:
// npx tsc  ->  no output
// node index.js  ->  42 and Hello, Ana

function double(value: number): number {
  return value * 2;
}

function greet(name:string) {
  return "Hello, " + name;
}

console.log(double(21));
console.log(greet("Ana"));
