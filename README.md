# Logic Building Practice (JavaScript)

Daily logic building questions solved step by step to prepare for coding interviews.

## Questions Solved

| # | Question | Category | File |
|---|----------|----------|------|
| 1 | Harshad Number | Digit Math | [harshad-number.js](./harshad-number.js) |
| 2 | Reverse a Number | Digit Math | [reverse-number.js](./reverse-number.js) |
| 3 | Abundant Number | Digit Math | [abundant-number.js](./abundant-number.js) |
| 4 | Prime Factors of a Number | Digit Math | [prime-factors.js](./prime-factors.js) |

## Patterns Learned So Far

- `num % 10` -> get the last digit
- `Math.floor(num / 10)` -> remove the last digit
- `let org_num = num` -> save original number before a `while` loop changes it
- `rev = rev * 10 + digit` -> build a number backwards
- `if (n % i === 0) sum += i` -> loop `i` from `1` to `n - 1` to add up divisors of `n`
- `while (n > 1)` with `i += 1` only in `else` -> keep dividing by the same `i` to get prime factors
- `return true / return false` -> return answers from functions instead of only `console.log`
