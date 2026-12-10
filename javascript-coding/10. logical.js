// Q64: Check if a number is prime
function checkPrime(number) {
  if (number <= 1) {
    return false;
  }

  for (let i = 2; i < number; i++) {
    if (number % i === 0) {
      return false;
    }
  }

  return true;
}
// ---------------------------------------------------------------------------------------------------
// Q65: Add all the digits of a given number
function sumOfDigits(num) {
  let sum = 0;
  while (num) {
    sum += num % 10;
    num = parseInt(num / 10);
  }
  return sum;
}
// ---------------------------------------------------------------------------------------------------
// Q66: Fibonacci upto N terms
function fibonacciUpTo(limit) {
  let a = 0,
    b = 1;
  while (a <= limit) {
    console.log(a);
    let next = a + b;
    a = b;
    b = next;
  }
}
// ---------------------------------------------------------------------------------------------------
// Q67: Sum of all even digits in a number
function addEven(num) {
  let evenSum = 0;
  while (num > 0) {
    let digit = num % 10;
    if (digit % 2 === 0) {
      evenSum += digit;
    }
    num = Math.floor(num / 10);
  }
  console.log(Math.floor(evenSum));
}
// Use % 10 to get the face value and / 10 to get place value. For example, 123 % 10 gives 3 and 123 / 10 gives 12.3 (which can be floored to 12).
// ---------------------------------------------------------------------------------------------------
