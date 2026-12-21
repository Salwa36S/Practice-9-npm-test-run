// Task 1: fix-imports (Medium)
// Node shows errors when imports are wrong. Read each error and fix it.
//
// - Run: node index.js. Read the error. Fix it. Run again. Repeat until it works.
// - There are three mistakes in index.js: a path without the file extension, a package name instead of a path, and a default export imported as a named one.
// - There is also a mistake in package.json. Add the line "type": "module".
// - Do not change greet.js.
//
// Expected result:
// Hello, Ana!
// DONE!

import  greet  from "./greet.js";
import {shout} from "./greet.js";

console.log(greet("Ana"));
console.log(shout("done"));
