// Create a function to convert Excel sheet column title to its corresponding column number.
// ● Example :
// A -> 1
// B -> 2
// C -> 3
// ...
// Z -> 26
// AA -> 27
// AB -> 28
// …
// Example :
// Input : AB
// Output : 28

function excelSheet(column) {
  let sum = 0;

  for (let i = 0; i < column.length; i++) {
    sum = sum * 26 + (column.charCodeAt(i) - "A".charCodeAt(0) + 1);
  }

  return sum;
}

console.log(excelSheet("AA"));

// Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.
// Example 1:
// Input: nums = [2,2,1]
// Output: 1
// Example 2:
// Input: nums = [4,1,2,1,2]
// Output: 4
// Example 3:
// Input: nums = [1]
// Output: 1

function findNotDuplicate(arr) {
  let notDuplicate = 0;

  arr.forEach((value) => {
    if (arr.indexOf(value) === arr.lastIndexOf(value)) notDuplicate = value;
  });

  return notDuplicate;
}

console.log(findNotDuplicate([4, 1, 2, 1, 2]));

// Given two strings s and t, return true if t is an anagram of s, and false otherwise.
// An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using
// all the original letters exactly once.
// Example 1:
// Input: s = "anagram", t = "nagaram"
// Output: true
// Example 2:
// Input: s = "rat", t = "car"
// Output: false

function isAnagram(s, t) {
  // Anagrams must have the exact same length
  if (s.length !== t.length) {
    return false;
  }

  const charCount = {}; // Tracks net character frequency between `s` and `t`

  for (let i = 0; i < s.length; i++) {
    const sChar = s[i];
    const tChar = t[i];

    // Add 1 for each character seen in `s`
    charCount[sChar] = (charCount[sChar] || 0) + 1;

    // Subtract 1 for each character seen in `t`
    charCount[tChar] = (charCount[tChar] || 0) - 1;
  }

  // If `t` is an anagram of `s`, every character's net count must return to 0
  for (const char in charCount) {
    if (charCount[char] !== 0) {
      return false;
    }
  }

  return true;
}

// Example usage:
console.log(isAnagram("anagram", "nagaram")); // true
console.log(isAnagram("rat", "car"));         // false

// You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In
// how many distinct ways can you climb to the top?
// Example 1:
// Input: n = 2
// Output: 2
// Explanation: There are two ways to climb to the top.
// 1. 1 step + 1 step
// 2. 2 steps
// Example 2:
// Input: n = 3
// Output: 3
// Explanation: There are three ways to climb to the top.
// 1. 1 step + 1 step + 1 step
// 2. 1 step + 2 steps
// 3. 2 steps + 1 step

function findPossibleSteps(n) {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  if (n === 2) return 2;

  const ways = new Array(n + 1).fill(0);
  ways[1] = 1;
  ways[2] = 2;

  for (let i = 3; i <= n; i++) {
    ways[i] = ways[i - 1] + ways[i - 2];
    console.log(ways);
  }

  return ways[n];
}

console.log(findPossibleSteps(5))

// Given an array nums of size n, return the majority element. The majority element is the element that appears
// more than ⌊n / 2⌋ times. You may assume that the majority element always exists in the array.
// Example 1:
// Input: nums = [3,2,3]
// Output: 3
// Example 2:
// Input: nums = [2,2,1,1,1,2,2]
// Output: 2

function majorityElement(nums) {
  let candidate = 0; // Stores the current potential majority element
  let count = 0;       // Balance counter between `candidate` and other elements

  for (const num of nums) {
    // If count drops to 0, pick the current number as the new candidate
    if (count === 0) {
      candidate = num;
    }

    // Increment count if the current number matches the candidate; otherwise decrement
    if (num === candidate) {
      count++;
    } else {
      count--;
    }
  }

  // Because a majority element (> n / 2 occurrences) is guaranteed to exist,
  // it will always outnumber all other elements combined and remain as `candidate`.
  return candidate;
}

// Example usage:
console.log(majorityElement([2, 2, 1, 1, 1, 2, 2])); // 2

// Create a function to convert roman numeral to integer.
// Example 1:
// Input: s = "III”
// Output: 3
// Explanation: III = 3.
// Example 2:
// Input: s = "LVIII"
// Output: 58
// Explanation: L = 50, V= 5, III = 3.
// Example 3:
// Input: s = "MCMXCIV"
// Output: 1994
// Explanation: M = 1000, CM = 900, XC = 90 and IV = 4

function romanToInt(s) {
  // Map of single Roman numeral symbols to their integer values
  const romanMap = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let total = 0;

  for (let i = 0; i < s.length; i++) {
    const current = romanMap[s[i]];
    const next = romanMap[s[i + 1]];

    // If the current value is smaller than the next value (e.g., IV = 4, IX = 9),
    // subtract it; otherwise, add it to the running total
    if (next && current < next) {
      total -= current;
    } else {
      total += current;
    }
  }

  return total;
}

// Example usage:
console.log(romanToInt("III"));     // 3
console.log(romanToInt("LVIII"));   // 58  (50 + 5 + 3)
console.log(romanToInt("MCMXCIV")); // 1994 (1000 + 900 + 90 + 4)

// Given an integer numRows, return the first numRows of Pascal's triangle.
// In Pascal's triangle, each number is the sum of the two numbers directly above it as shown →
// Example 1:
// Input: numRows = 5
// Output: [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]
// Example 2:
// Input: numRows = 1
// Output: [[1]]

function generatePascalsTriangle(numRows) {
  // Return an empty array if no rows are requested
  if (numRows <= 0) {
    return [];
  }

  const triangle = []; // Stores all rows of Pascal's triangle

  for (let rowIndex = 0; rowIndex < numRows; rowIndex++) {
    // Initialize the current row with `1`s; length is `rowIndex + 1`
    const row = new Array(rowIndex + 1).fill(1);

    // Fill interior elements (skipping index 0 and the last index, which stay `1`)
    for (let colIndex = 1; colIndex < rowIndex; colIndex++) {
      const prevRow = triangle[rowIndex - 1];
      // Each inner number is the sum of the two numbers directly above it
      row[colIndex] = prevRow[colIndex - 1] + prevRow[colIndex];
    }

    triangle.push(row);
  }

  return triangle;
}

// Example usage:
console.log(generatePascalsTriangle(5));

// You are given an array prices where prices[i] is the price of a given stock on the ith day.
// You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the
// future to sell that stock.
// Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.
// Example 1:
// Input: prices = [7,1,5,3,6,4]
// Output: 5
// Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.
// Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.
// Example 2:
// Input: prices = [7,6,4,3,1]
// Output: 0
// Explanation: In this case, no transactions are done and the max profit = 0

function getMaxProfit(prices){
  let minPrice = Infinity;
  let maxProfit = 0
  for(const price of prices){
    if(price < minPrice){
      minPrice = price;
    }else if(price - minPrice > maxProfit){
      maxProfit = price - minPrice
    }
  }

  return maxProfit
}
