// Task 9: ts-arrays (Easy)
// An array holds values of one type.
//
// - Run: npm install  Then run: npx tsc  Read the errors.
// - Fix the two arrays: the score is the number 20, the third name is "Lee".
// - Give the parameter list the type number[].
// - When npx tsc shows nothing, run: node index.js
//
// Expected result:
// 20
// Ana, Max, Lee

const scores: number[] = [10, 20, 30];
const names: string[] = ["Ana", "Max", "Lee"];

function average(list:number[]) {
  let sum = 0;

  for (const value of list) {
    sum += value;
  }

  return sum / list.length;
}

console.log(average(scores));
console.log(names.join(", "));
