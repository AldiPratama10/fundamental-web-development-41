// for

// const fruits = ["Anggur", "Jeruk", "Nanas"];
// for (let i = 0; i < fruits.length; i++) {
//   console.log(fruits[i]);
// }

// for ... of
// const drinks = ["Es Teh", "Air Mineral", "Es Teler"];
// for (let item of drinks) {
//   console.log(item);
// }

const numbers = [100, 50, 10];
// .forEach
numbers.forEach((item, idx) => {
  console.log(item);
  console.log(idx);
});

// .map
// const newNumbers = numbers.map((item, index) => {
//   return item * 2;
// });
// console.log(newNumbers);

// .filter
// const alphabets = ["a", "b", "c", "d", "e"];
// const filteredAlphabets = alphabets.filter((item, index) => {
//   if (item === "a") return item;
// });
// console.log(filteredAlphabets);
