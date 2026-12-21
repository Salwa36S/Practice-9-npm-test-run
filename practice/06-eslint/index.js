// Task 6: eslint (Medium)
// Add ESLint to a project and fix what it finds.
//
// - Run: npm install --save-dev eslint @eslint/js globals
// - Create the file eslint.config.js in this folder. Copy the content from the lesson, section ESLint.
// - Run: npx eslint index.js  Read every error.
// - Fix index.js until ESLint prints nothing.
//
// Expected result:
// npx eslint index.js  ->  no output
// node index.js  ->  Hello, Ana

const userName = "Ana";


function greet(name) {
  return "Hello, " + name;
}

console.log(greet(userName));
