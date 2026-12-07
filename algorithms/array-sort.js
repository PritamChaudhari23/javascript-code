const arr = [16, 24, 8, 60, 35, 44, 51];
const n = arr.length;

const swap = (arr, a, b) => {
  const temp = arr[a];
  arr[a] = arr[b];
  arr[b] = temp;
};

// 1. Bubble sort
const bubble = (arr, n) => {
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        swap(arr, j, j + 1);
      }
    }
  }
};
bubble(arr, n);
console.log("Bubble:", arr);

// 2. Insertion sort
const insertion = (arr, n) => {
  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j = j - 1;
    }
    arr[j + 1] = key;
  }
};
insertion(arr, n);
console.log("Insertion:", arr);

// 3. Selection sort
const selection = (arr, n) => {
  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    swap(arr, minIndex, i);
  }
};
selection(arr, n);
console.log("Selection:", arr);

// 4. Merge sort
const merge = (arr, low, mid, high) => {
  const nL = mid - low + 1;
  const nR = high - mid;
  const left = new Array(nL);
  const right = new Array(nR);

  for (let i = 0; i < nL; i++) {
    left[i] = arr[low + i];
  }
  for (let j = 0; j < nR; j++) {
    right[j] = arr[mid + 1 + j];
  }

  let i = 0;
  let j = 0;
  let k = low;

  while (i < nL && j < nR) {
    if (left[i] <= right[j]) {
      arr[k] = left[i];
      i++;
    } else {
      arr[k] = right[j];
      j++;
    }
    k++;
  }

  while (i < nL) {
    arr[k] = left[i];
    i++;
    k++;
  }

  while (j < nR) {
    arr[k] = right[j];
    j++;
    k++;
  }
};

const mergeSort = (arr, low, high) => {
  if (low < high) {
    const mid = Math.floor((low + high) / 2);
    mergeSort(arr, low, mid);
    mergeSort(arr, mid + 1, high);
    merge(arr, low, mid, high);
  }
};
mergeSort(arr, 0, n - 1);
console.log("Merge:", arr);

// 5. Quick sort
const partition = (arr, first, last) => {
  const pivot = arr[last];
  let j = first;

  for (let i = first; i < last; i++) {
    if (arr[i] <= pivot) {
      swap(arr, i, j);
      j++;
    }
  }

  swap(arr, j, last);
  return j;
};

const quickSort = (arr, first, last) => {
  if (first < last) {
    const pIndex = partition(arr, first, last);
    quickSort(arr, first, pIndex - 1);
    quickSort(arr, pIndex + 1, last);
  }
};
quickSort(arr, 0, n - 1);
console.log("Quick:", arr);
