/* Chapter 8 - Q1
var char = prompt("Enter a character");
if (char == "a" || char == "e" || char == "i" || char == "o" || char == "u") {
    alert("It is a Vowel");
} else {
    alert("It is not a Vowel");
}

// Q2
var num1 = prompt("Enter first number");
var num2 = prompt("Enter second number");
if (num1 > num2) {
    alert(num1 + " is larger");
} else if (num2 > num1) {
    alert(num2 + " is larger");
} else {
    alert("Both are equal");
}

// Q3
var num = prompt("Enter a number");
if (num > 0) {
    alert("Number is Positive");
} else if (num < 0) {
    alert("Number is Negative");
} else {
    alert("Number is Zero");
}

// Q4 - Password
var correctPass = "areesha123";
var userPass = prompt("Enter your password");
if (userPass == "") {
    alert("Please enter your password");
} else if (userPass == correctPass) {
    alert("Correct! The password you entered matches the original password");
} else {
    alert("Incorrect password");
}

// Q5 - Time Greeting
var time = prompt("Enter time like 1300");
if (time >= 0 && time < 1200) {
    alert("Good morning!");
} else if (time >= 1200 && time < 1700) {
    alert("Good afternoon!");
} else if (time >= 1700 && time < 2100) {
    alert("Good evening!");
} else {
    alert("Good night!");
}
*/