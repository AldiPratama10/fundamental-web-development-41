// https://jsonplaceholder.typicode.com/posts

// Fetch : Berfungsi untuk request call API (Promise based)
// async function getP(): This defines an asynchronous function, meaning it can handle tasks like fetching data without blocking the rest of the program.
// await fetch(): The await keyword pauses the function until the fetch() request is complete, so the data can be used right after it’s retrieved.
// response.ok: Checks if the fetch request was successful by ensuring the response status is in the 200-299 range.
// await response.json(): If the response is successful, it converts the data from the server (usually in JSON format) into a JavaScript object.
// try/catch block: Catches any errors that may happen (like network problems) and logs them, preventing the program from crashing.
// throw new Error(): If the status code indicates an error (e.g., 404 or 500), an error is thrown to handle it.

// async function getAPI() {
//   try {
//     const response = await fetch("https://jsonplaceholder.typicode.com/posts");
//     if (response.ok) {
//       const data = await response.json();
//       console.log(data);
//     } else {
//       throw new Error("Failed to fetch data");
//     }
//   } catch (error) {
//     console.log("Error: ", error);
//   }
// }

// getAPI();

fetch("https://jsonplaceholder.typicode.com/posts")
  .then((res) => {
    if (!res.ok) throw new Error("Error");

    return res.json();
  })
  .then((res) => console.log(res))
  .catch((err) => console.log(err));
