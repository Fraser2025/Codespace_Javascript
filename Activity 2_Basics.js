// Activity 2 - Vanilla JS Basics
// Simple division calculator using browser prompts

// Get user input for first number
let num1 = parseFloat(prompt("Input the first number:"));

// Get user input for second number
let num2 = parseFloat(prompt("Input the second number:"));

// Perform division and display result
if (num2 === 0) {
    console.log("Error: Cannot divide by zero!");
} else {
    let result = num1 / num2;
    console.log(`Input the first number: ${num1}`);
    console.log(`Input the second number: ${num2}`);
    console.log(`The division of the first number and the second number is: ${result}`);
}