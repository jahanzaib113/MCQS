// Question 1: 
// 
// Variable Declarations and Initialization
// Create three variables: productName (string with value "Laptop"), 
// price (number with value 999.99), and inStock (boolean with value true). 
// Console.log all three variables in a single statement.

let productName = "Laptop";
let price = 999.99;
let inStock = true;
console.log(productName, price, inStock);


// Question 2:

// Mathematical Operations
// Calculate and display:

// The remainder when 27 is divided by 4
// The square of 12 (using exponentiation operator **)
// The result of incrementing 8 by 1 using the ++ operator
// The result of decrementing 15 by 2 using the -= operator


let remainder = 27 % 4;
let square = 12 ** 2;
let incrementedValue = 8;
incrementedValue++;
let decrementedValue = 15;
decrementedValue -= 2;
console.log(remainder, square, incrementedValue, decrementedValue);



// Question 3:
// String Concatenation and Case Conversion
// Create two string variables: firstName = "alex" and lastName = "SMITH". Concatenate them with a space, then convert the 
// result to proper case (first letter uppercase, rest lowercase). Also find the total length of the full name.

let firstName = "alex";
let lastName = "SMITH";
let fullName = firstName + " " + lastName;
let properCaseFullName = fullName.charAt(0).toUpperCase() + fullName.slice(1).toLowerCase();
let fullNameLength = properCaseFullName.length;
console.log(properCaseFullName, fullNameLength);


// Question 4:
// if-else Conditional Logic
//Write an if-else statement that checks a temperature variable.
//If temperature is above 30, console.log "Hot day". If between 20 and 30 (inclusive), 
// console.log "Pleasant day". Otherwise, console.log "Cold day". Test with temperature = 25.

let temperature = 25;
if (temperature > 30) {
    console.log("Hot day");
} else if (temperature >= 20 && temperature <= 30) {
    console.log("Pleasant day");
} else {
    console.log("Cold day");
}


// Question 5:
// Comparison Operators
// Create three comparison operations:

// Check if 15 is strictly equal to "15"
// Check if 20 is greater than 15 AND less than 25
// Check if 10 is not equal to 10 OR 5 is greater than 3

let Strictly = 15 === "15";
let greater = 20 > 15 && 20 < 25;
let NotEqual = 10 !== 10 || 5 > 3;
console.log(Strictly, greater, NotEqual);


// Question 6: 
// Array Manipulation - Basics
// Create an array colors with values ["red", "green", "blue"]. Then:

// Add "yellow" to the end
// Remove the first element
// Insert "purple" at index 1
// Console.log the final array and its length


let colors = ["red", "green", "blue"];
colors.push("yellow");
colors.shift();
colors.splice(1, 0, "purple");
console.log(colors, colors.length);


// Question 7:
// Array Manipulation - splice()
// Start with array fruits = ["apple", "banana", "cherry", "date", "elderberry"]. Use splice() to:

// Remove "cherry"
// Replace "date" with "dragonfruit"
// Extract the middle 3 elements into a new array

let fruits = ["apple", "banana", "cherry", "date", "elderberry"];
fruits.splice(2, 1);
fruits.splice(2, 1, "dragonfruit");
let middleFruits = fruits.slice(1, 4);
console.log(fruits, middleFruits);


// Question 8: 
// for Loop - Number Sequence
// Write a for loop that prints numbers from 1 to 10, but skips number 5 using continue, and stops at 8 using break. Also calculate the sum of all printed numbers.


let sum = 0;
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        continue;
    }
    if (i === 8) {
        break;
    }
    console.log(i);
    sum += i;
}
console.log("Sum of printed numbers:", sum);


// Question 9: 
// Nested for Loop - Pattern
// Write nested for loops to create this pattern:

// *
// **
// ***
// ****
// *****


for (let i = 1; i <= 5; i++) {
    let pattern = "";
    for (let j = 1; j <= i; j++) {
        pattern += "*";
    }
    console.log(pattern);
}


// Question 10: String Methods - Search and Extract
// Given text = "The quick brown fox jumps over the lazy dog":

// Find the position of "fox"
// Extract "brown fox" using substring/slice
// Check if the text contains "dog"
// Get the character at position 10


let text = "The quick brown fox jumps over the lazy dog";
let positionOfFox = text.indexOf("fox");
let extractedText = text.substring(10, 19);
let containsDog = text.includes("dog");
let charAtPosition10 = text.charAt(10);

console.log(positionOfFox, extractedText, containsDog, charAtPosition10);


// Question 11: 
// String Replacement
// Given sentence = "I love JavaScript and JavaScript is awesome":

// Replace the first "JavaScript" with "coding"
// Replace ALL "JavaScript" with "JS"
// Replace "awesome" with uppercase "AWESOME"


let sentence = "I love JavaScript and JavaScript is awesome";
let replaceFirst = sentence.replace("JavaScript", "coding");
let replaceAll = sentence.replace(/JavaScript/g, "JS");
let replaceAwesome = sentence.replace("awesome", "AWESOME");

console.log(replaceFirst, replaceAll, replaceAwesome);



// Question 12: 
// Number Rounding and Formatting
// Given num = 123.456789:

// Round to 2 decimal places
// Round to nearest integer
// Get the floor value
// Get the ceiling value
// Format to show exactly 4 decimal places


let num = 123.456789;
let roundedTo2Decimals = num.toFixed(2);
let roundedToNearestInteger = Math.round(num);
let floorValue = Math.floor(num);
let ceilingValue = Math.ceil(num);
let formattedTo4Decimals = num.toFixed(4);

console.log(roundedTo2Decimals, roundedToNearestInteger, floorValue, ceilingValue, formattedTo4Decimals);


// Question 13: 
// Random Number Generation
// Generate:

// A random integer between 1 and 100 (inclusive)
// A random decimal between 0 and 1 with 3 decimal places
// A random number between 50 and 75 (inclusive)


let randomInteger = Math.floor(Math.random() * 100) + 1;
let randomDecimal = Math.random().toFixed(3);
let randomBetween50And75 = Math.floor(Math.random() * (75 - 50 + 1)) + 50;

console.log(randomInteger, randomDecimal, randomBetween50And75);


// Question 14: 
// Type Conversion
// Perform these conversions:

// Convert string "123" to number
// Convert string "45.67" to decimal (float)
// Convert number 789 to string
// Check the type of "true" after converting to boolean

let num1 = Number("123");
let num2 = parseFloat("45.67");
let str = String(789);
let bool = Boolean("true");

console.log(num1, num2, str, bool);


// Question 15: 
// Date and Time Operations
// Create a Date object for the current time and:

// Extract the year, month (0-11), and day
// Get the hours in 24-hour format
// Format it as "YYYY-MM-DD"
// Create a specific date for December 25, 2024


let currentDate = new Date();
let year = currentDate.getFullYear();
let month = currentDate.getMonth();
let day = currentDate.getDate();
let hours = currentDate.getHours();
let formattedDate = `${year}-${month + 1}-${day}`;
let specificDate = new Date(2024, 11, 25); // December is month 11 (0-indexed)  
console.log(currentDate, year, month, day, hours, formattedDate, specificDate);


// Question 16: 
// Function - Basic Calculator
// Write a function calculate that takes two numbers and an operator (+, -, *, /) as parameters and returns the result. Handle division by zero by returning "Error: Division by zero".



function calculate(num1, num2, operator) {
    switch (operator) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            if (num2 === 0) {
                return "Error: Division by zero";
            }
            return num1 / num2;
        default:
            return "Error: Invalid operator";
    }
}

console.log(calculate(10, 5, '+')); // 15
console.log(calculate(10, 5, '-')); // 5
console.log(calculate(10, 5, '*')); // 50
console.log(calculate(10, 5, '/')); // 2
console.log(calculate(10, 0, '/')); // Error: Division by zero
console.log(calculate(10, 5, '%')); // Error: Invalid operator


// Question 17: Function - Local vs Global Variables
// Create a global variable globalCounter = 0. Write a function incrementCounter that declares a local variable with the same name and increments it, while also incrementing the global variable. Show the difference after calling the function twice.

let globalCounter = 0;

function incrementCounter() {
    let globalCounter = 0; // Local variable
    globalCounter++;
    globalCounter++; // Increment local variable
    return globalCounter;
}

console.log(incrementCounter()); // 2
console.log(globalCounter); // 0


// Question 18: 
//switch Statement - Day of Week
//Write a switch statement that takes a number (0-6) and returns the corresponding day 
//name (0=Sunday, 1=Monday, etc.). Include a default case for invalid numbers.



function getDayName(dayNumber) {
    switch (dayNumber) {    
        case 0:
            return "Sunday";
                    case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";
        default:
            return "Invalid day number";
    }
}
console.log(getDayName(0)); // Sunday



// Question 19: 
// while Loop - Countdown
// Write a while loop that starts at 10 and counts down to 1, 
//printing each number. Then print "Blast off!". Also calculate 
//the factorial of 5 using a while loop.

let count = 10;
while (count >= 1) {
    console.log(count);
    count--;
}
console.log("Blast off!");

let factorial = 1;
let i = 5;
while (i >= 1) {
    factorial *= i;
    i--;
}
console.log(factorial); // 120


// Question 20: 
//do...while Loop - User Input Simulation
//Create a do...while loop that simulates asking for a password. 
//Start with enteredPassword = "" and keep "asking" (incrementing a counter) 
//until enteredPassword === "secret123" or 5 attempts are made.


let enteredPassword = "";
let attempts = 0;       

do {
    attempts++; 

    // Simulate user input (for demonstration purposes, we'll just assign a value)
    if (attempts === 3) {
        enteredPassword = "secret123"; // Simulate correct password on the 3rd attempt
    }                                           

} while (enteredPassword !== "secret123" && attempts < 5);

if (enteredPassword === "secret123") {
    console.log("Access granted");
} else {
    console.log("Access denied");
}



// Question 21: Array Methods with for Loop
// Given numbers = [12, 45, 78, 23, 56, 89, 34]:

// Use a for loop to find the maximum value
// Use a for loop to calculate the average
// Create a new array with only numbers greater than 50
// Reverse the array without using reverse() method


let numbers = [12, 45, 78, 23, 56, 89, 34];

// Find maximum value
let max = numbers[0];
for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
    }
}
console.log(max); // 89



// Question 22: 
// Event Handling Simulation
// Create a function handleClick that:

// Gets a value from an input field with id "username"
// Checks if it's empty and shows an alert if so
// Otherwise, displays "Welcome, [username]!" in a paragraph with id "greeting"
// Resets the input field after greeting

function handleClick() {
    let username = document.getElementById("username").value;
    if (username === "") {
        alert("Please enter a username.");
    } else {
        document.getElementById("greeting").innerText = `Welcome, ${username}!`;
        document.getElementById("username").value = "";
    }
}


// Question 23: Form Validation Function
// Write a function validateForm that:

// Takes email and password as parameters
// Returns true if email contains "@" and password length ≥ 8
// Otherwise returns false with specific error messages
// Test with multiple test cases



function validateForm(email, password) {
    if (!email.includes("@")) {
        console.log("Error: Invalid email address.");
        return false;
    }
    if (password.length < 8) {
        console.log("Error: Password must be at least 8 characters long.");
        return false;
    }
    return true;
}

// Test cases
console.log(validateForm("user@example.com", "password123")); // true
console.log(validateForm("userexample.com", "password123")); // false (invalid email)
console.log(validateForm("user@example.com", "pass")); // false (password too short)



// Question 24: Temperature Converter
// Create a function convertTemperature that:

// Takes a temperature and a unit ("C" or "F") as parameters
// Converts Celsius to Fahrenheit: (C × 9/5) + 32
// Converts Fahrenheit to Celsius: (F - 32) × 5/9
// Returns the converted value with 1 decimal place
function convertTemperature(temperature, unit) {
    if (unit === "C") {
        return ((temperature * 9/5) + 32).toFixed(1);
    }
    else if (unit === "F") {
        return ((temperature - 32) * 5/9).toFixed(1);
    }
    else {
        return "Error: Invalid unit. Use 'C' or 'F'.";
    }
}

// Test cases
console.log(convertTemperature(0, "C")); // 32.0
console.log(convertTemperature(32, "F")); // 0.0
console.log(convertTemperature(100, "C")); // 212.0
console.log(convertTemperature(212, "F")); // 100.0
console.log(convertTemperature(50, "X")); // Error: Invalid unit. Use 'C' or 'F'.





// Question 25: Shopping Cart Array Operations
// Create an array cart = [] and write these functions:

// addItem(name, price): Adds item object to cart
// removeItem(name): Removes item by name
// calculateTotal(): Returns sum of all item prices
// applyDiscount(percent): Applies discount to total
// listItems(): Returns array of just item names


let cart = [];

function addItem(name, price) {
    cart.push({ name, price });
}   

function removeItem(name) {
    cart = cart.filter(item => item.name !== name);
}   



