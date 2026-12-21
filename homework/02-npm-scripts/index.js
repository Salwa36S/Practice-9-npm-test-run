// Task 2: npm-scripts (Medium)
// Install one package for the app and one tool for development. Add scripts.
//
// - Run: npm install dayjs. This package is needed when the app runs: it goes to "dependencies".
// - Run: npm install --save-dev prettier. This tool is only for you while you write code: it goes to "devDependencies".
// - In package.json, add two scripts: "start" runs node index.js, and "format" runs prettier --write .
// - Create .gitignore with the line node_modules.
// - Index.js is ready. Run: npm start. Run npm run format too, it must finish without errors.
//
// Expected result:
// npm start  ->  Ready: 2026

import dayjs from "dayjs";

console.log("Ready: " + dayjs("2026-12-21").format("YYYY"));
