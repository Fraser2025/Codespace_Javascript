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
if (numA === numB && numB === numC) {
    console.log("All numbers are equal");
} 
// Checks if any two numbers are equal (but not all three)
else if (numA === numB || numB === numC || numC === numA) {
    console.log("Two numbers are equal");
}
// Checks if no numbers are equal
else {
    console.log("No numbers are equal");