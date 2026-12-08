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
