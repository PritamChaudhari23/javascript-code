// Q1. Find duplicate items from an array
const original = [21, 3, 4, 56, 4, 16, 21, 43];
function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();
  arr.forEach((num) => (seen.has(num) ? duplicates.add(num) : seen.add(num)));
  return [...duplicates];
}
console.log(findDuplicates(original));

// ---------------------------------------------------------------------------------------------------
// Q2. Find minimum and maximum from an array
const arr = [3, 5, 1, 8, 2];
function findMinMax(arr) {
  let min = arr[0];
  let max = arr[0];
  arr.forEach((element) => {
    if (element > max) {
      max = element;
    }

    if (element < min) {
      min = element;
    }
  });
  console.log(min);
  console.log(max);
}

// ---------------------------------------------------------------------------------------------------
// Q3. Flatten a nested array
const nestedArray = [1, [2, 3], [4, [5, 6]]];
console.log(nestedArray.flat(2));

function flattenArray(arr) {
  let result = [];
  arr.forEach((item) => {
    if (Array.isArray(item)) {
      result = result.concat(flattenArray(item));
    } else {
      result.push(item);
    }
  });
  return result;
}

// ---------------------------------------------------------------------------------------------------
// Q4. Find second highest element in array
function secondHighest(arr) {
  if (arr.length < 2) {
    return null;
  }

  let highest = arr[0];
  let secondHighest = null;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > highest) {
      secondHighest = highest;
      highest = arr[i];
    } else if (arr[i] < highest) {
      if (secondHighest === null || arr[i] > secondHighest) {
        secondHighest = arr[i];
      }
    }
  }

  return secondHighest;
}

console.log(secondHighest([10, 5, 8, 20, 15]));

// ---------------------------------------------------------------------------------------------------
// Q5. How do you merge two arrays?
const array401 = [12, 87, 92];
const array402 = [68, 43, 32];

const mergedArrayConcat = array401.concat(array402);
console.log(mergedArrayConcat);

const mergedArray = [...array401, ...array402];
console.log(mergedArray);

// ---------------------------------------------------------------------------------------------------
// Q6. Write a function to find the intersection and difference of two arrays.
const array501 = [12, 87, 92, 68, 43];
const array502 = [68, 43, 92, 100];

const commonElements = array502.filter((item) => array501.includes(item));
const differentElements = array504.filter((item) => !array503.includes(item));

console.log(commonElements);
console.log(differentElements);

// ---------------------------------------------------------------------------------------------------
// Q7. How would you find the average of all numbers in an array?
function calculateAverage(arr) {
  if (arr.length === 0) {
    return 0;
  }

  const sum = arr.reduce(
    (accumulator, currentValue) => accumulator + currentValue,
    0,
  );
  return sum / arr.length;
}

const array31 = [10, 20, 30, 40, 50];
const average = calculateAverage(array31);
console.log(average);

// ---------------------------------------------------------------------------------------------------
// Q8. How would you sort an array of objects by a property?
const array37 = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 20 },
];

const sortedUsers = array37.sort((a, b) => a.age - b.age); // Sort by age
console.log(sortedUsers);

// ---------------------------------------------------------------------------------------------------
// Q9. Write a program that sorts an array of numbers.
const array08 = [23, 87, 42, 12, 95];

console.log(array08.sort()); // Ascending
console.log(array08.sort((a, b) => b - a)); // Descending

// ---------------------------------------------------------------------------------------------------
// Q10. Use `.filter()` to return only even numbers from an array.
const array19 = [12, 37, 3, 56, 79, 34, 26];
console.log(array19.filter((ele) => ele % 2 === 0));

// ---------------------------------------------------------------------------------------------------
const users = [
  {
    id: 1,
    name: "Alice",
    age: 30,
    email: "alice@example.com",
    isActive: true,
  },
  {
    id: 2,
    name: "Bob",
    age: 25,
    email: "bob@example.com",
    isActive: false,
  },
  {
    id: 3,
    name: "Charlie",
    age: 35,
    email: "charlie@example.com",
    isActive: true,
  },
  {
    id: 4,
    name: "Diana",
    age: 28,
    email: "diana@example.com",
    isActive: false,
  },
  {
    id: 5,
    name: "Eve",
    age: 22,
    email: "eve@example.com",
    isActive: true,
  },
  {
    id: 6,
    name: "Frank",
    age: 40,
    email: "frank@example.com",
    isActive: true,
  },
  {
    id: 7,
    name: "Grace",
    age: 29,
    email: "grace@example.com",
    isActive: false,
  },
  {
    id: 8,
    name: "Hank",
    age: 33,
    email: "hank@example.com",
    isActive: true,
  },
  {
    id: 9,
    name: "Ivy",
    age: 26,
    email: "ivy@example.com",
    isActive: false,
  },
  {
    id: 10,
    name: "Jack",
    age: 31,
    email: "jack@example.com",
    isActive: true,
  },
];

console.log(users);

// ---------------------------------------------------------------------------------------------------
// Q11. Find the user with the highest age.
const userWithHighestAge = users.reduce(
  (oldest, user) => (user.age > oldest.age ? user : oldest),
  users[0],
);
console.log(userWithHighestAge);

// ---------------------------------------------------------------------------------------------------
// Q12. Get the average age of all users.
const averageAge =
  users.reduce((sum, user) => sum + user.age, 0) / users.length;
console.log(averageAge);
// ---------------------------------------------------------------------------------------------------
// Q13. Sort the users by their name alphabetically.
const sortedByName = [...users].sort((a, b) => a.name.localeCompare(b.name));
console.log(sortedByName);

// ---------------------------------------------------------------------------------------------------
// Q14. Remove a user by their ID (e.g., ID 5).
const removeUserById = (id) => {
  const index = users.findIndex((user) => user.id === id);
  if (index !== -1) users.splice(index, 1);
};
removeUserById(5);
console.log(users);

// ---------------------------------------------------------------------------------------------------
// Q15. Get a list of inactive users' names.
const inactiveUserNames = users
  .filter((user) => !user.isActive)
  .map((user) => user.name);
console.log(inactiveUserNames);

// ---------------------------------------------------------------------------------------------------
// Q16. Find the user with the given email address.
const findUserByEmail = (email) => users.find((user) => user.email === email);
console.log(findUserByEmail("bob@example.com"));

// ---------------------------------------------------------------------------------------------------
// Q17. Check if there are any users above a certain age (e.g., 35).
const hasUsersAbove35 = users.some((user) => user.age > 35);
console.log(hasUsersAbove35);

// ---------------------------------------------------------------------------------------------------
// Q18. Check if all users are active.
const allUsersActive = users.every((user) => user.isActive);
console.log(allUsersActive);

// ---------------------------------------------------------------------------------------------------
