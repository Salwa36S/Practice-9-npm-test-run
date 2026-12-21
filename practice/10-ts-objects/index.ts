// Task 10: ts-objects (Medium)
// Describe the fields of an object once.
//
// - Run: npm install  Then run: npx tsc  Read the errors.
// - Write the type User above the data. It has name (string), age (number) and nickname (string). nickname may be missing.
// - After you add the type, TypeScript finds a typo in the loop. Fix it.
// - When npx tsc shows nothing, run: node index.js
//
// Expected result:
// Ana (25)
// Max (17)

// Write the type User here.

type User = {
  name: string;
  age: number;
  nickname?: string;
};

const users: User[] = [
  { name: "Ana", age: 25, nickname: "An" },
  { name: "Max", age: 17 },
];

for (const user of users) {
  console.log(user.name + " (" + user.age + ")");
}
