// Q39. Generate a random number between 1 and 100
const getRandomNumber = () => {
  return Math.floor(Math.random() * 100) + 1;
};
console.log("1. Random number between 1 and 100:", getRandomNumber());

// --------------------------------------------------------------------------------
// Q40. Generate a random number between 0 (inclusive) and 1 (exclusive)
const getRandomBetweenZeroAndOne = () => {
  return Math.random();
};
console.log("2. Random number between 0 and 1:", getRandomBetweenZeroAndOne());

// --------------------------------------------------------------------------------
// Q41. Find the maximum and minimum numbers in a list
const findMaxMin = (...numbers) => {
  const max = Math.max(...numbers);
  const min = Math.min(...numbers);
  console.log(`Max: ${max}, Min: ${min}`);
};

// --------------------------------------------------------------------------------
// Q42. Round a number to the nearest integer
const roundToNearestInteger = (number) => {
  return Math.round(number);
};
console.log("4. Round 4.7 to the nearest integer:", roundToNearestInteger(4.7)); // 5

// --------------------------------------------------------------------------------
// Q43. Find the absolute value of a number
const getAbsoluteValue = (number) => {
  return Math.abs(number);
};
console.log("5. Absolute value of -15:", getAbsoluteValue(-15)); // 15

// --------------------------------------------------------------------------------
// Q44. Find the Difference Between Two Dates (in days)
const dateDifference = (date1, date2) => {
  const diffTime = Math.abs(date2 - date1);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // days
};
const today = new Date();
const futureDate = new Date("2025-01-01");
console.log(
  "6. Difference in Days between today and 01/01/2025:",
  dateDifference(today, futureDate),
);

// --------------------------------------------------------------------------------
// Q45. Add Days to a Date
const addDaysToDate = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};
console.log("5. Date 10 days from now:", addDaysToDate(new Date(), 10));

// --------------------------------------------------------------------------------
// Q46. Check if a Date is a Leap Year
const isLeapYear = (year) => {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
};
console.log("8. Is 2024 a Leap Year?", isLeapYear(2024)); // true
console.log("8. Is 2023 a Leap Year?", isLeapYear(2023)); // false

// --------------------------------------------------------------------------------
// Q47. Format a Date to `YYYY-MM-DD` format
const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
console.log("9. Formatted Date (YYYY-MM-DD):", formatDate(new Date()));

// --------------------------------------------------------------------------------
// Q48. Get the Time Left Until a Future Date
const timeRemaining = (futureDate) => {
  const now = new Date();
  const diff = futureDate - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds };
};
const futureDateForTime = new Date("2025-01-01");
console.log(
  "10. Time Remaining until 01/01/2025:",
  timeRemaining(futureDateForTime),
);

// --------------------------------------------------------------------------------
