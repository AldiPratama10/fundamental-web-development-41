const products = [
  { name: "Indomie", price: 3100 },
  { name: "Pepsodent", price: 19000 },
];

products[0]; // {name: 'Indomie', price: 3100}
products[0].name; // 'Indomie'
products[0]["price"]; // 3100

console.log(" ");
console.log("For Loop");
console.log("===========");

for (let i = 0; i < products.length; i++) {
  console.log(products[i].name);
  console.log(products[i].price);
}

console.log(" ");
console.log("For Of");
console.log("===========");

for (let product of products) {
  console.log(product.name);
  console.log(product.price);
}

console.log(" ");
console.log("For Each");
console.log("===========");

products.forEach((product) => {
  console.log(product.name);
  console.log(product.price);
});
