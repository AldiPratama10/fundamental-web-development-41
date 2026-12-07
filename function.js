// Function : Wadah menampung code

// Function Declaration
function greeting() {
  console.log("Hello, World!");
}

// Function Expression
const welcome = function () {
  console.log("Welcome!");
};

// Function Arrow
const printOut = () => {
  console.log("Hello!!!");
};

greeting();
welcome();
printOut();

// Function with params
function Greeting(name, program) {
  console.log(`Hello, ${name} Program: ${program}`);
}

Greeting("Hifni", "JCWD");
Greeting("Darrel", "JCWD");
Greeting("Ihwan", "JCWD");

const printUser = (username, email) => {
  console.log(`Hello ${username}. Email ${email}`);
};

printUser("a", "a");

// Function Scope (Function with Return)
function PrintData() {
  const fullName = "Defryan";
  const address = "BSD";

  return [fullName, address];
}

const newFullName = PrintData();
console.log(newFullName[0]);
console.log(newFullName[1]);

// Destructuring Array
const [x, z] = PrintData();
console.log(x);
console.log(z);
