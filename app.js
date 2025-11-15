var amount = prompt("Enter purchase amount:");

if (amount >= 5000) {
  console.log("20% discount");
} else if (amount >= 2000) {
  console.log("10% discount");
} else {
  console.log("No discount available");
}