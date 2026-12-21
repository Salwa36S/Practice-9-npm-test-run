// Task 3: install-package (Medium)
// Install a package from npm and use it.
//
// - Open the Terminal in this folder. Run: npm install dayjs
// - Look at package.json: "dayjs" is now in "dependencies". A folder node_modules appears.
// - Create a file .gitignore with one line: node_modules. We never commit this folder.
// - In index.js, import dayjs (the package has a default export). Make the date 2026-12-21.
// - Print the date as DD.MM.YYYY. Then print the date after 10 days in the same format. Use .add(10, "day").
//
// Expected result:
// 21.12.2026
// 31.12.2026

// your code
import dayjs from "dayjs";
let data = dayjs('2026-12-21')
console.log(data.format('DD.MM.YYYY'))
console.log(data.add(10 , 'day').format('DD.MM.YYYY'))