const cart = ["Kaos", "Celana", "Sepatu"];

function deleteItem() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (cart.length === 0) return reject("Cart already empty");

      cart.pop();
      return resolve("Delete item success");
    }, 2000);
  });
}

function getItem() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (cart.length > 0) return resolve(cart);

      return reject("Cart already empty!");
    }, 1000);
  });
}

deleteItem()
  .then((res) => {
    console.log(".then");
    console.log(res);

    return getItem();
  })
  .then((res) => {
    console.log(".then getItem");
    console.log(res);
  })
  .catch((err) => {
    console.log(".catch");
    console.log(err);
  });
