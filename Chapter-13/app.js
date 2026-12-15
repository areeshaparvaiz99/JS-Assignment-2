/* Chapter 13 - Q1
var num = prompt("Enter a positive number");
document.write("Number: " + num + "<br>");
document.write("Round off: " + Math.round(num) + "<br>");
document.write("Floor: " + Math.floor(num) + "<br>");
document.write("Ceil: " + Math.ceil(num) + "<br><br>");

// Q2
var num2 = prompt("Enter a negative number");
document.write("Number: " + num2 + "<br>");
document.write("Round off: " + Math.round(num2) + "<br>");
document.write("Floor: " + Math.floor(num2) + "<br>");
document.write("Ceil: " + Math.ceil(num2) + "<br><br>");

// Q3
var value = prompt("Enter a number");
document.write("The absolute value of " + value + " is " + Math.abs(value) + "<br><br>");

// Q4 - Dice
var dice = Math.floor(Math.random() * 6) + 1;
document.write("Random dice value: " + dice + "<br><br>");

// Q5 - Coin
var coin = Math.floor(Math.random() * 2) + 1;
if (coin == 1) {
    document.write("Random coin value: Heads <br><br>");
} else {
    document.write("Random coin value: Tails <br><br>");
}

// Q6 - Random 1 to 100
var randomNum = Math.floor(Math.random() * 100) + 1;
document.write("Random number between 1 and 100: " + randomNum + "<br><br>");

// Q7 - Weight
var weight = prompt("Enter your weight");
document.write("The weight of user is " + weight + " kilograms <br>");
*/