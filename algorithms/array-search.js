const arr = [16, 24, 8, 60, 35, 44, 51];
const n = arr.length;

// 1. Linear Search: Iterative
const linear = (arr, n, number) => {
  for (let i = 0; i < n; i++) {
    if (arr[i] === number) {
      return i;
    }
  }
  return -1;
};

console.log("Linear iterative:", linear(arr, n, 35));

// 2. Linear Search: Recursive
const linearRecursive = (arr, index, number) => {
  if (index < 0) {
    return -1;
  }
  if (arr[index] === number) {
    return index;
  }
  return linearRecursive(arr, index - 1, number);
};

console.log("Linear recursive:", linearRecursive(arr, n - 1, 35));

// Note: Binary search algorithm works on sorted arrays only
const sortedArr = [8, 15, 28, 36, 45, 54, 61];
const sortedN = sortedArr.length;

// 3. Binary Search: Iterative
const binary = (arr, n, number) => {
  let first = 0;
  let last = n - 1;
  let mid;

  while (first <= last) {
    mid = Math.floor((first + last) / 2);

    if (number < arr[mid]) {
      last = mid - 1;
    } else if (number > arr[mid]) {
      first = mid + 1;
    } else {
      return mid;
    }
  }
  return -1;
};

console.log("Binary iterative:", binary(sortedArr, sortedN, 45));

// 4. Binary Search: Recursive
const binaryRecursive = (arr, first, last, number) => {
  if (first > last) {
    return -1;
  }

  const mid = Math.floor((first + last) / 2);

  if (number === arr[mid]) {
    return mid;
  } else if (number < arr[mid]) {
    return binaryRecursive(arr, first, mid - 1, number);
  } else {
    return binaryRecursive(arr, mid + 1, last, number);
  }
};

console.log(
  "Binary recursive:",
  binaryRecursive(sortedArr, 0, sortedN - 1, 45),
);
