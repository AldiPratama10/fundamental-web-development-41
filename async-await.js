async function getPosts() {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts")

        if(!res.ok) throw new Error('Fetch failed!')

        const data = await res.json()

        console.log(data)
    } catch (error) {
        console.log(error)
    }
}

getPosts()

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

async function Main(){
    try {
        const res = await deleteItem();
        console.log(res)
        const res1 = await deleteItem();
        console.log(res1)
        const res2 = await deleteItem();
        console.log(res2)
        const res33= await deleteItem();
        console.log(res3)
    } catch (error) {
        console.log(">>>>")
        console.log(error)
    }
}

Main()