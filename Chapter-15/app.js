/* Chapter 15 - Q1
function tellTime() {
    var now = new Date();
    document.write(now + "<br><br>");
}
tellTime();

// Q2 - Greeting
function greet() {
    var firstName = prompt("Enter first name");
    var lastName = prompt("Enter last name");
    alert("Hello " + firstName + " " + lastName);
}
greet();

// Q3 - Add
function add() {
    var num1 = Number(prompt("Enter first number"));
    var num2 = Number(prompt("Enter second number"));
    var result = num1 + num2;
    document.write("Sum is: " + result + "<br><br>");
}
add();

// Q4 - Calculator
function calculator(num1, num2, operator) {
    if (operator == "+") {
        return num1 + num2;
    } else if (operator == "-") {
        return num1 - num2;
    } else if (operator == "*") {
        return num1 * num2;
    } else if (operator == "/") {
        return num1 / num2;
    }
}
var n1 = Number(prompt("Enter number 1 for calculator"));
var n2 = Number(prompt("Enter number 2 for calculator"));
var op = prompt("Enter operator + - * /");
var ans = calculator(n1, n2, op);
document.write("Calculator Answer: " + ans + "<br><br>");

// Q5 - Square
function square(num) {
    return num * num;
}
document.write("Square of 5 is: " + square(5) + "<br>");
*/