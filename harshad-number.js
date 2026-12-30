//write a program for harshad number in javascript
// A Harshad number is an integer that is divisible by the sum of its digits.


// approach 1

// function isHarshadNumber(number) {

//   if (number <= 0) {
//     return false
//   }

//     let numberToString = number.toString()
//     let splitToString = numberToString.split('')

//     let sum = 0
//     for (const i of splitToString) {
//       sum += Number(i)
//     }

//     if (number % sum === 0) {
//       // return ('its harshad number');
//       return true;
//     }
//     else {

//       // return ('its not harshad number');
//       return false;
//     }




// }

// let result = isHarshadNumber(21)
// console.log(result);


//approach 2 (recommended)
function isHarshadNumber(num) {

  if (num <= 0) {
    return false
  }
  let sum = 0
  let org_num = num
  while (num > 0) {
    let digit = num % 10
    sum += digit
    num = Math.floor(num / 10)
  }

   if (org_num % sum === 0) {
      // return ('its harshad number');
      return true;
    }
    else {

      // return ('its not harshad number');
      return false;
    }

}

console.log(isHarshadNumber(18));
