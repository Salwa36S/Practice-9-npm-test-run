// Task 3: lint-and-format (Medium)
// Use ESLint and Prettier together to clean a file with a real bug.
//
// - Run: npm install  (the tools are already listed in package.json).
// - Run: node index.js  The total is wrong.
// - Run: npm run lint  Fix every error. One of them is the bug.
// - Run: npm run format
// - Create .gitignore with the line node_modules.
//
// Expected result:
// npm run lint  ->  no errors
// node index.js  ->  Total: 40

const prices = [10, 25, 5];
let total = 0;
//const tax = 0.05;

for (const price of prices) {
  total = total + price;
}

console.log("Total: " + total);
