// Looping Statements

// For Loop

// for (let i = 0; i < 10; i++) {
//   console.log("Hello World");
// }

// for (let i = 0; i < 10; i++) {
//   console.log(i);
// }

// for (let i = 10; i > 1; i--) {
//   console.log(i);
// }

// for (let i = 0; i< 10; i+=3){
//     console.log(i)
// }

// While Loop

let i = 1;
while (i < 5) {
  console.log("Hello, JCWD");
  i++;
}

// Do While Loop

let init = 0;
do {
  console.log(init);
  init++;
} while (init <= 5);

{
  let i = 0;
  while (i < 0) {
    console.log(i);
    i++;
  }

  let init = 0;
  do {
    console.log(init);
    init++;
  } while (init < 0);
}
