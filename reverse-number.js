// Question: Reverse a Number
// Take a positive number and return it backwards.
// Example: 123 -> 321
// Example: 45 -> 54

// Pseudocode:
// 1. Start with a number, for example n = 123.
// 2. Make a variable rev = 0 to store the reversed number.
// 3. Repeat while n > 0:
//    - Get the last digit using digit = n % 10
//    - Add it to the end of rev using rev = rev * 10 + digit
//    - Remove the last digit using n = Math.floor(n / 10)
// 4. After the loop ends, print (or return) rev.

// First try (gave an array [3, 2, 1]):
// let n = 123
// let arr = []
// while (n > 0) {
//   let digit = n % 10
//   arr.push(digit)
//   n = Math.floor(n / 10)
// }
// console.log(arr);

// Better math way (gives the number 321 without an array):
let n = 123
let rev = 0
while (n > 0) {
  let digit = n % 10
  rev = rev * 10 + digit
  n = Math.floor(n / 10)
}
console.log(rev);

// Quick trace for n = 123:
// Step 1: digit = 3, rev = 0 * 10 + 3 = 3,     n = 12
// Step 2: digit = 2, rev = 3 * 10 + 2 = 32,    n = 1
// Step 3: digit = 1, rev = 32 * 10 + 1 = 321,  n = 0 (loop stops)
