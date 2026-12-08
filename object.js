// Object

console.log("Object")
console.log("=========")

const user = {
  username: "defryan",
  email: "defryan@gmail.com",
  password: "abc12345",
};

console.log(" ")

const profile = new Object();
profile.fullName = "M Defryan";
profile.address = "Bogor";
profile.hobby = "Ngoding";

console.log(user);
console.log(profile);

console.log(" ")

const student = {
  greeting() {
    console.log("Hello student");
  },
};
student.greeting();

console.log(" ")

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
console.log(" ")

// Mutable vs Immutable
console.log("Mutable vs Immutable")
console.log("=====================")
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
console.log(" ")

// Spread Operator (untuk menghindari reference data/type)
console.log("Spread Operator")
console.log("=================")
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
  console.log(" ")
}

// Destructuring Assignment
console.log("Destrucuring Assignment")
console.log("=========================")
const foods = ['Ayam Goreng', 'Nasi Uduk', 'Nasi Padang']
const [foods1, foods2, foods3] = foods;
console.log(foods1)
console.log(foods2)
console.log(foods3)

{
    const StudentPwd = {
        fullName: 'Immanuel',
        address: 'Bintaro',
        age: 25,
    }

    const {age, address, fullName} = StudentPwd
    console.log(fullName)
    console.log(address)
    console.log(age)
}
