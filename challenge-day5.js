// 1. Write a function to get the lowest, highest and average value in the array (with and without sort function).
// Example : arr = [12, 5, 23, 18, 4, 45, 32] → {lowest : 4, highest: 45, average: 19.8xxx}

function lowHighAvg(arr) {
  let max = arr[0];
  let min = arr[0];
  let sum = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    } else if (arr[i] < min) {
      min = arr[i];
    }
    sum += arr[i];
  }

  let avg = sum / arr.length;

  console.log(`lowest: ${min}, highest: ${max}, average: ${avg.toFixed(3)}`);
}

function lowHighAvg2(arr) {
  let sorted = arr.sort((a, b) => a - b);
  let average = arr.reduce(
    (prevValue, currentValue) => prevValue + currentValue,
    0,
  );

  let lowest = sorted[0];
  let highest = sorted[arr.length - 1];
  let avg = average / arr.length;

  return `lowest: ${lowest}, highest: ${highest}, average: ${avg.toFixed(3)}`;
}

lowHighAvg([12, 5, 23, 18, 4, 45, 32]);
console.log(lowHighAvg2([12, 5, 23, 18, 4, 45, 32]));

// 2. Write a function that takes an array of words and returns a string by concatenating the words in the array, separated
// by commas and - the last word - by an 'and'.
// Example : arr = ["apple", "banana", "cherry", "date"] → “apple,banana,cherry, and date”

function returnStr(arrStr) {
  let result = "";

  arrStr.forEach((item, index) => {
    if (index === arrStr.length - 1) {
      result += `and ${item}`;
    } else {
      result += `${item}, `;
    }
  });

  return result;
}

function joinMethod(arrStr) {
  let lastStr = arrStr.pop();
  return `${arrStr.join(", ")}, and ${lastStr}`;
}

console.log(returnStr(["apple", "banana", "cherry", "date"]));
console.log(joinMethod(["apple", "banana", "cherry", "date"]));

// 3. Write a function from a given array of numbers and return the second smallest number
// Example : numbers = [5, 3, 1, 7, 2, 6] → 2

function secondLowest(arr) {
  arr.sort((a, b) => a - b);
  return arr[1];
}

console.log(secondLowest([5, 3, 1, 7, 2, 6]));

// 4. Write a function to calculate each element in the same position from two arrays of integer. Assume both arrays are of
// the same length.
// Example : [1, 2, 3] + [3, 2, 1] → [4, 4, 4]

function sumTwoArray(arr1, arr2) {
  const sumArr = [];

  for (let i = 0; i < arr1.length; i++) {
    sumArr.push(arr1[i] + arr2[i]);
  }

  return sumArr;
}

console.log(sumTwoArray([1, 2, 3], [3, 2, 1]));

// 5. Write a function that adds an element to the end of an array. However, the element should only be added if it is not
// already in the array.
// Example : arr = [1, 2, 3, 4], newElement = 4 → [1, 2, 3, 4]
// Example : arr = [1, 2, 3, 4], newElement = 7 → [1, 2, 3, 4, 7]

function addElement(arr, n) {
  if (!arr.includes(n)) {
    arr.push(n);
  }

  return arr;
}

console.log(addElement([1, 2, 3, 4], 7));

// 6. Write a function from a given array of mixed data types and return the sum of all the number
// a. Example : mixedArray = ["3", 1, "string", null, false, undefined, 2] → 3

function sumMixedArr(mixedArray) {
  let sum = 0;

  mixedArray.forEach((value) => {
    if (typeof value === "number") sum += value;
  });

  return sum;
}
console.log(sumMixedArr(["3", 1, "string", null, false, undefined, 2]));

// 7. Write a function to insert multiple given integer (not an array) to an array and have a maximum size input. The
// array can only have a maximum size from a given input. (if the maximum size of the given input is 5 than the array
// can only contain 5 elements).
// a. Example : maxSize = 5, given integers is 5, 10, 24, 3, 6, 7, 8
// The function will return [5, 10, 24, 3, 6]

function maxArray(n, ...numbers) {
  let emptyArr = [];

  for (let num of numbers) {
    if(emptyArr.length >= n){
      break;
    }
    emptyArr.push(num)
  }

  return emptyArr;
}

console.log(maxArray(5, 5, 10, 24, 3, 6, 7, 8))

// 8. Write a function that will combine 2 given array into one array
// a. Example : arr1 = [1, 2, 3], arr2 = [4, 5, 6] → [1, 2, 3, 4, 5, 6]

function merge(arr1, arr2) {
  return arr1.concat(arr2);
}

console.log(merge([1, 2, 3], [4, 5, 6]));

// 9. Write a function to find duplicate values in an array
// a. Example : arr = [1, 2, 2, 2, 3, 3, 4, 5, 5] → [2, 3, 5]

function findDuplicate(arr) {
  const duplicate = [];

  arr.forEach((value) => {
    if (
      arr.indexOf(value) !== arr.lastIndexOf(value) &&
      !duplicate.includes(value)
    )
      duplicate.push(value);
  });

  return duplicate;
}

console.log(findDuplicate([1, 2, 2, 2, 3, 3, 4, 5, 5]));

// 10. Write a function to find the difference in 2 given array
// a. Example : arr1 = [1, 2, 3, 4, 5], arr2 = [3, 4, 5, 6, 7] → [1, 2, 6, 7]

function diff(arr1, arr2) {
  console.log(
    arr1
      .filter((item) => !arr2.includes(item))
      .concat(arr2.filter((item) => !arr1.includes(item))),
  );
}

diff([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);

// 11. Based on the array below write a function that will return primitive data types only.
// let arr = [1, [], undefined, {}, "string", {}, []];
// The function will return [1, undefined, “string”]

function getPrimitivesOnly(arr) {
  return arr.filter((item) => {
    // In JavaScript, primitives are `null`, `undefined`, booleans, numbers,
    // bigints, strings, and symbols. Objects (including arrays and `null`)
    // have typeof === "object", except functions which have typeof === "function".
    return (
      item === null ||
      (typeof item !== "object" && typeof item !== "function")
    );
  });
}

// Example usage:
let arr = [1, [], undefined, {}, "string", {}, []];
console.log(getPrimitivesOnly(arr)); // [1, undefined, "string"]

// 12. Write a function from the below array of number that will return sum of duplicate values.
// let arr = [10, 20, 40, 10, 50, 30, 10, 60, 10];
// The function will return 40

function sumDuplicates(nums) {
  const counts = {}; // Tracks how many times each number appears
  let duplicateSum = 0;

  // First pass: count occurrences of each number
  for (const num of nums) {
    counts[num] = (counts[num] || 0) + 1;
  }

  // Second pass: add values that appear more than once
  for (const key in counts) {
    const count = counts[key];
    if (count > 1) {
      const value = Number(key);
      // Use `value * count` to sum EVERY occurrence of a duplicated number,
      // or `value` alone if you only want to add each duplicated number once.
      duplicateSum += value * count;
    }
  }

  return duplicateSum;
}

// Example usage:
console.log(sumDuplicates([1, 2, 3, 2, 4, 3, 5])); // 10 -> (2 + 2) + (3 + 3)

// 13. Write a game of rock, paper, scissor function that will return 'Win' or 'Lose'. The function will randomly pick
// between rock, paper, or scissor.
// Example: if you throw a rock as an argument and the function pick a scissor then it will return 'Win'

function playRockPaperScissor(playerChoice) {
  const choices = ["rock", "paper", "scissor"];
  // Normalize input so "Rock", "ROCK", or "rock" all work
  const normalizedChoice = playerChoice.toLowerCase();

  // Validate input
  if (!choices.includes(normalizedChoice)) {
    throw new Error("Invalid choice. Pick 'rock', 'paper', or 'scissor'.");
  }

  // Randomly pick one of the three options for the computer/function
  const randomIndex = Math.floor(Math.random() * choices.length);
  const computerChoice = choices[randomIndex];

  // Winning pairs for the player: [playerChoice, computerChoice]
  const winningMoves = {
    rock: "scissor",
    paper: "rock",
    scissor: "paper",
  };

  // Return 'Win' if the player's choice beats the random pick, otherwise 'Lose'
  return winningMoves[normalizedChoice] === computerChoice ? "Win" : "Lose";
}

// Example usage:
console.log(playRockPaperScissor("rock")); // 'Win' if computer picks 'scissor', else 'Lose'