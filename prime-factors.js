// Question: Prime Factors of a Number
// Find the prime numbers that multiply together to make n.
// Example: 12 -> [2, 2, 3]  (2 * 2 * 3 = 12)
// Example: 15 -> [3, 5]     (3 * 5 = 15)
// Example: 18 -> [2, 3, 3]  (2 * 3 * 3 = 18)

// Pseudocode:
// 1. Start with a number n, i = 2, and an empty array factors = [].
// 2. If n <= 1, return [].
// 3. Repeat while n > 1:
//    - If n % i === 0:
//        push i into factors
//        divide n by i (n = n / i)
//        (keep the same i so we can divide by it again if needed)
//    - Else:
//        increase i by 1 (i += 1)
// 4. Return factors.

// First version (worked for n = 15):
// let n = 15
// let i = 2
// let fact = []
//
// while (n > 1) {
//   if (n % i === 0) {
//     fact.push(i)
//     n = Math.floor(n / i)
//   } else {
//     i += 1
//   }
// }
// console.log(fact);

// Converted into a reusable function:
function getPrimeFactors(n) {
  if (n <= 1) {
    return [];
  }

  let i = 2;
  let factors = [];

  while (n > 1) {
    if (n % i === 0) {
      factors.push(i);
      n = n / i;
    } else {
      i += 1;
    }
  }

  return factors;
}

console.log(getPrimeFactors(15)); // [3, 5]
console.log(getPrimeFactors(12)); // [2, 2, 3]
console.log(getPrimeFactors(18)); // [2, 3, 3]

// Quick trace for n = 12:
// i = 2: 12 % 2 === 0 -> factors = [2],       n = 6  (keep i = 2)
// i = 2:  6 % 2 === 0 -> factors = [2, 2],    n = 3  (keep i = 2)
// i = 2:  3 % 2 !== 0 -> move i to 3
// i = 3:  3 % 3 === 0 -> factors = [2, 2, 3], n = 1  (loop stops)
