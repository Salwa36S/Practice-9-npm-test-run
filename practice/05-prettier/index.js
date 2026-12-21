// Task 5: prettier (Easy)
// Install Prettier and let it format an ugly file.
//
// - Open the Terminal in this folder. Run: npm install --save-dev prettier
// - Run: npx prettier --write index.js  Then open index.js and see what changed.
// - In package.json, add the script "format" with the value "prettier --write .". Run: npm run format
// - Create .gitignore with the line node_modules.
//
// Expected result:
// The file is tidy
// node index.js  ->  Ana is an adult

const users = [
  { name: "Ana", age: 25 },
  { name: "Max", age: 17 },
];
function adults(list) {
  return list.filter((u) => u.age >= 18);
}
for (const user of adults(users)) {
  console.log(user.name + " is an adult");
}
