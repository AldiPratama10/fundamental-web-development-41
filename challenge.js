// Create a function that can create a triangle pattern according to the height we provide like the following :
// 01
// 02 03
// 04 05 06
// 07 08 09 10
// Parameters : height → triangle height

function triangle(height) {
  let current = 1;

  for (let i = 1; i <= height; i++) {
    let arr = [];
    for (let j = 1; j <= i; j++) {
      arr.push(current);
      current++;
    }
    console.log(arr);
  }
}

triangle(4);

// Create a function that can loop the number of times according to the input we provide, and will replace
// multiples of 3 with "Fizz", multiples of 5 with "Buzz", multiples of 3 and 5 with "FizzBuzz".
// Parameters : n → total looping
// Example: n = 6 →1, 2, Fizz, 4, Buzz, Fizz
// Example: n = 15 → 1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 12, 13, 14, FizzBuzz

function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}

fizzBuzz(15);

// Create a function to calculate Body Mass Index (BMI)
// Formula : BMI = weight (kg) / (height (meter))²
// Parameters : weight & height
// Return values :
// < 18.5 return “less weight”
// 18.5 - 24.9 return “ideal”
// 25.0 - 29.9 return “overweight”
// 30.0 - 39.9 return “very overweight”
// > 39.9 return “obesity”

function BMI(weight, height) {
  const formula = weight / (height * height);
  const formatted = Number(formula.toFixed(1));
  if (formatted < 18.5) {
    return "Less Weight";
  } else if (formatted >= 18.5 && formatted < 25) {
    return "Ideal";
  } else if (formatted >= 25 && formatted < 30) {
    return "Overweight";
  } else if (formatted >= 30 && formatted < 40) {
    return "Very Overweight";
  } else {
    return "Obesity";
  }
}

console.log(BMI(123, 1.75));

// Write a function to remove all odd numbers in an array and return a new array that contains even numbers only
// Example : [1,2,3,4,5,6,7,8,9,10] → [2,4,6,8,10]

// function removeOdd(n) {
//   let arr = [];

//   for (let i = 1; i <= n; i++) {
//     if (i % 2 === 0) {
//       arr.push(i);
//     }
//   }

//   return arr;
// }

// console.log(removeOdd(10));

function removeOdd() {
  let arr = [9,3,5,7,3,2,1,4,6,7,10,8];
  // let arr2 = [];

  for (let i = arr.length-1; i >= 0; i--) {
    if (arr[i] % 2 !== 0) {
      arr.splice(i,1);
    }
  }

  return arr;
}

console.log(removeOdd());

// Write a function to split a string and convert it into an array of words
// Example : “Hello World” → [“Hello”, “World”]

function splitStr(Str) {
  console.log(Str.split(" "));
}

splitStr("Hello World");
