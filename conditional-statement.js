// Conditional Statements : Untuk memberikan keputusan

// If
const age = 20;
if (age >= 17) {
  console.log("You can create identity card!");
}

if (age >= 17) console.log("You can create identity card");

// If else
const totalPrice = 100000;
const paymentCustomer = 50000;

if (paymentCustomer > totalPrice) {
  console.log("Payment success");
} else {
  console.log("Payment failed");
}

// Nested If
const examScore = 80;

if (examScore >= 90) {
  console.log("Grade: A");
} else if (examScore > 80) {
  console.log("Grade: B");
} else if (examScore > 70) {
  console.log("Grade: C");
} else {
  console.log("Grade: D");
}

// Switch Case
const grade = "A";

switch (grade) {
  case "A":
    console.log("Excellent");
    break;
  case "B":
    console.log("Good");
    break;
  case "C":
    console.log("Average");
    break;
  default:
    console.log("Lowest");
}
