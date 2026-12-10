// Q29. Reverse a string without using built in functions.
function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

console.log(reverseString("HELLOWORLD"));

// ---------------------------------------------------------------------------------------------------
// Q30. How to reverse a string with built-in functions.
function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("hello"));

// ---------------------------------------------------------------------------------------------------
// Q31. Check if a string is a palindrome.
function checkPalindrome(str) {
  for (let i = 0; i < str.length / 2; i++) {
    if (str[i] !== str[str.length - 1 - i]) {
      return false;
    }
  }
  return true;
}

console.log(checkPalindrome("RACECAR"));

// ---------------------------------------------------------------------------------------------------
// Q32. Use `.match()` to find all occurrences of a word in a string.
const str12 = "the quick brown fox jumps over the lazy dog";
const matches = str12.match(/the/g);
console.log(matches);

// ---------------------------------------------------------------------------------------------------
// Q33. How would you check if a string contains only digits?
function isOnlyDigits(str) {
  return /^\d+$/.test(str);
}

console.log(isOnlyDigits("12345"));
console.log(isOnlyDigits("123a5"));

// ---------------------------------------------------------------------------------------------------
// Q34. How to count the occurrences of a substring in a string.
function countSubstring(str, substr) {
  let count = 0;
  let position = 0;

  while (position < str.length) {
    position = str.indexOf(substr, position);
    if (position !== -1) {
      count++;
      position += substr.length;
    } else {
      break;
    }
  }
  return count;
}

console.log(countSubstring("hello world hello", "hello"));

// ---------------------------------------------------------------------------------------------------
// Q35. How would you find the second most frequent character in a string?
function secondMostFrequent(str) {
  const freqMap = {};

  for (let char of str) {
    freqMap[char] = (freqMap[char] || 0) + 1;
  }

  const frequencies = Object.values(freqMap).sort((a, b) => b - a);

  if (frequencies.length < 2) {
    return null;
  }

  const secondFreq = frequencies[1];

  for (let char in freqMap) {
    if (freqMap[char] === secondFreq) {
      return char;
    }
  }
  return null;
}

console.log(secondMostFrequent("aabbbcc"));
console.log(secondMostFrequent("aaa"));
console.log(secondMostFrequent("aabb"));

// ---------------------------------------------------------------------------------------------------
// Q36. How to find the frequency of each letter in a string.
function letterFrequency(str) {
  const freqMap = {};
  for (let char of str) {
    freqMap[char] = (freqMap[char] || 0) + 1;
  }
  return freqMap;
}

console.log(letterFrequency("hello world"));

// ---------------------------------------------------------------------------------------------------
// Q37. Write a program to find the longest substring without repeating characters.
function longestSubstring(str) {
  let maxLength = 0;
  let start = 0;
  let seen = {};

  for (let end = 0; end < str.length; end++) {
    if (seen[str[end]] !== undefined) {
      start = Math.max(start, seen[str[end]] + 1);
    }
    seen[str[end]] = end;
    maxLength = Math.max(maxLength, end - start + 1);
  }

  return maxLength;
}

console.log(longestSubstring("abcabcbb"));

// ---------------------------------------------------------------------------------------------------
// Q38. How to reverse words in a string without changing the word order.
function reverseWords(str) {
  return str
    .split(" ")
    .map((word) => word.split("").reverse().join(""))
    .join(" ");
}

console.log(reverseWords("Hello world"));

// ---------------------------------------------------------------------------------------------------
