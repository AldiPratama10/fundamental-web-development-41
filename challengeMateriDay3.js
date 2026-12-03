// Write a code to check whether the number is odd or even
// Example: 25 -> Odd number. 2 -> Even number

// {
//   const i = 25;
//   if (i % 2 === 1) {
//     console.log("Odd Number");
//   } else {
//     console.log("Even Number");
//   }
// }

// Write a code to check whether the number is prime number or not
// Example: 7 -> 7 is a prime number
// Example: 6 -> 6 is not a prime number

// {
//   const n = 6;
//   for (let i = 2; i < n; i++) {
//     if (n % i === 0) {
//       console.log("Prime Number");
//       break;
//     } else {
//       console.log("Not a Prime Number");
//       break;
//     }
//   }
// }

// let n = 6;
// let isPrime = true;

// if (n <= 1) {
//     isPrime = false;
// } else {
//     for (let i = 2; i < n; i++) {
//         if (n % i === 0) {
//             isPrime = false;
//             break;
//         }
//     }
// }

// if(isPrime == false){
//     console.log("Not a Prime Number");
// }else{
//     console.log("Prime Nubmer")
// }

// Write a code to find the sum of the numbers 1 to N
// Example: 5 -> 1+2+3+4+5 = 15
// Example: 3 -> 1+2+3 = 6

// {
//   const N = 5;
//   let sum = 0;
//   for (let i = 1; i <= N; i++) {
//     sum += i;
//   }
//   console.log(sum);
// }

// Write a code to find factorial of a number
// Example: 4! → 4 x 3 x 2 x 1 = 24
// Example: 6! → 6 x 5 x 4 x 3 x 2 x 1 = 720

// {
//   let N = 6;
//   let factorial = 1;
//   for (let i = N; i > 1; i--) {
//     factorial *= i;
//   }
//   console.log(factorial);
// }

// Write a code to print the first N fibonacci numbers
// Example: 15 → 610

{
  const N = 15;
  let a = 0;
  let b = 1;
  let fibonacci = 0;
  while (a <= N) {
    fibonacci += a;
    let next = a + b;
    a = b;
    b = next;
  }
  console.log(fibonacci);
}
