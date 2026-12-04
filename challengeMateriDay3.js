// Write a code to check whether the number is odd or even
// Example: 25 -> Odd number. 2 -> Even number

{
  const i = 25;
  if (i % 2 === 1) {
    console.log("Odd Number");
  } else {
    console.log("Even Number");
  }
}

// Write a code to check whether the number is prime number or not
// Example: 7 -> 7 is a prime number
// Example: 6 -> 6 is not a prime number

function checkPrimeNubmer(n){
  let isPrime = true;

  if (number <= 0) return;
  
  for(let i = 2; i<n; i++){
    if(n % i === 0){
      isPrime = false;
      break;
    }
  }

  if(isPrime === false){
    console.log(${n} is not Prime)
  }else{
    console.log(${n} is Prime)
  }
}

// Write a code to find the sum of the numbers 1 to N
// Example: 5 -> 1+2+3+4+5 = 15
// Example: 3 -> 1+2+3 = 6

{
  const N = 3;
  let sum = 0;
  for (let i = 1; i <= N; i++) {
    sum += i;
  }
  console.log(sum);
}

// Write a code to find factorial of a number
// Example: 4! → 4 x 3 x 2 x 1 = 24
// Example: 6! → 6 x 5 x 4 x 3 x 2 x 1 = 720

{
  const N = 4;
  let factorial = 1;
  for (let i = N; i > 1; i--) {
    factorial *= i;
  }
  console.log(factorial);
}

// Write a code to print the first N fibonacci numbers
// Example: 15 → 610

function fibonacciNum(num){
  let firstNum = 1;
  let secondNum = 1;

  for(let i = 3; i <= num; i++){
    let now = firstNum + secondNum;
    firstNum = secondNum;
    secondNum = now;
  }

  return secondNum;
}

console.log(fibonacciNum(15));

