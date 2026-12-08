// Object

const user = {
  username: "defryan",
  email: "defryan@gmail.com",
  password: "abc12345",
};

const profile = new Object();
profile.fullName = "M Defryan";
profile.address = "Bogor";
profile.hobby = "Ngoding";

console.log(user);
console.log(profile);

const student = {
  greeting() {
    console.log("Hello student");
  },
};
student.greeting();

const userProfile = {
  firstName: "Muhammad",
  lastName: "Defryan",
  password: "abc12345",
  "full-address": "...",
};

console.log(userProfile.firstName);
console.log(userProfile.lastName);
console.log(userProfile["password"]);
console.log(userProfile["full-address"]);

// Mutable vs Immutable
// Immutable
let fullName = "M Defryan";
fullName[0] = "S"; // Tidak merubah fullName
fullName = "S Defryan"; // Harus di re-create
console.log(fullName);

// Mutable
const fruits = ["Anggur"];
fruits.push("Nanas");
console.log(fruits);

const vegetables = ["Brokoli", "Sawi"];
const newVegetables = vegetables;
newVegetables.push("Kangkung");
console.log(newVegetables);
console.log(vegetables);

// Spread Operator (untuk menghindari reference data/type)
{
  const vegetables = ["Brokoli", "Sawi"];
  const newVegetables = [...vegetables];
  newVegetables.push("Kangkung");
  console.log(vegetables);
  console.log(newVegetables);

  const user = {
    username: "defryan",
  };
  const newUser = { ...user };
  newUser.password = "abc12345";
  console.log(user);
  console.log(newUser);
}
