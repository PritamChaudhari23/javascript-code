// 3. Find duplicate items from an array
const original = [21, 3, 4, 56, 4, 16, 21, 43];
function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();
  arr.forEach((num) => (seen.has(num) ? duplicates.add(num) : seen.add(num)));
  return [...duplicates];
}
console.log(findDuplicates(original));

// ---------------------------------------------------------------------------------------------------
// 4. Find minimum and maximum from an array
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
// 5. Flatten a nested array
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
// 12. Find second highest element in array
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
