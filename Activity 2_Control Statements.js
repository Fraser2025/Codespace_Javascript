// Activity 2 - Vanilla JS Basics Control Statements

// User inputs numbers 
const number_a = prompt("Enter a number: ");
const number_b = prompt("Enter a number: ");
const number_c = prompt("Enter a number: ");

// Convert string inputs to numbers for proper comparison
const numA = parseFloat(number_a);
const numB = parseFloat(number_b);
const numC = parseFloat(number_c);

// Checks if all three numbers are equal
if (numA > numB > numC) {
    console.log("Numbers in decreasing order");
} 
// Checks if any two numbers are equal (but not all three)
else if (numA < numB < numC) {
    console.log("Numbers in incresing order");
}
// Checks if no numbers are equal
else {
    console.log("Numbers neither in a descresing or increasing order");