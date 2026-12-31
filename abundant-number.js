// Question: Abundant Number
// Check if the sum of all numbers smaller than n that divide n evenly (remainder 0)
// is bigger than n itself.
// Example: 12 -> 1 + 2 + 3 + 4 + 6 = 16 -> 16 > 12 -> true
// Example: 8  -> 1 + 2 + 4 = 7 -> 7 > 8 -> false

// Pseudocode:
// 1. Start with a number n, for example n = 12.
// 2. If n <= 0, return false.
// 3. Make a variable sum = 0 to add up the divisors.
// 4. Run a for loop from i = 1 while i < n (do not include n itself):
//    - If n % i === 0, add i to sum.
// 5. After the loop ends, check if sum > n (return true or false).

// First version (worked for n = 12):
// let n = 12
// let sum = 0
// for (let i = 1; i < n; i++) {
//   if (n % i === 0) {
//     sum += i
//   }
// }
// let help = sum > n ? "yes" : "No"
// console.log(help);

// Converted into a reusable function:
function isAbundantNumber(n) {
  if (n <= 0) {
    return false;
  }

  let sum = 0;
  for (let i = 1; i < n; i++) {
    if (n % i === 0) {
      sum += i;
    }
  }

  return sum > n;
}

console.log(isAbundantNumber(12)); // true
console.log(isAbundantNumber(8));  // false

// Quick trace for n = 12:
// i = 1: 12 % 1 === 0 -> sum = 1
// i = 2: 12 % 2 === 0 -> sum = 3
// i = 3: 12 % 3 === 0 -> sum = 6
// i = 4: 12 % 4 === 0 -> sum = 10
// i = 5: 12 % 5 === 2 -> skip
// i = 6: 12 % 6 === 0 -> sum = 16
// i = 7..11: remainder is not 0 -> skip
// Final check: 16 > 12 -> true
