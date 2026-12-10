// Variable

let fullName: string = "Defryan";
let isGraduated: boolean = true;
const score: number = 100;
let str: string | number = "";
str = 1000;

// Function
function Greeting(user: string, address: string): void {
  console.log(user, address);
}

function Hello(): number[] {
  return [100, 1000, 10000];
}

// Interface
interface User {
  name: string;
  address: string;
  isMain: boolean;
  username?: string;
}

const user: User = {
  name: "",
  address: "",
  isMain: false,
};

user.username = "";

// Types
type Student = {
  fullName: string;
  isGraduated: boolean;
};

const student: Student = {
  fullName: "",
  isGraduated: false,
};
