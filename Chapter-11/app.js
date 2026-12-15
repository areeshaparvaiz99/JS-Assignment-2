/* Chapter 11 - Q1
for (var i = 1; i <= 10; i++) {
    document.write(i + "<br>");
}
document.write("<br>");

// Q2 - Table
var table = prompt("Enter table number");
var length = prompt("Enter table length");
for (var i = 1; i <= length; i++) {
    document.write(table + " x " + i + " = " + (table * i) + "<br>");
}
document.write("<br>");

// Q3 - Fruits
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (var i = 0; i < fruits.length; i++) {
    document.write(fruits[i] + "<br>");
}
document.write("<br>");
for (var i = 0; i < fruits.length; i++) {
    document.write("Element at index " + i + " is " + fruits[i] + "<br>");
}
document.write("<br>");

// Q4 - Counting
document.write("Counting: <br>");
for (var i = 1; i <= 15; i++) {
    document.write(i + ", ");
}
document.write("<br><br>");

// Q5 - Reverse Counting
document.write("Reverse Counting: <br>");
for (var i = 10; i >= 1; i--) {
    document.write(i + ", ");
}
document.write("<br><br>");

// Q6 - Even Numbers
document.write("Even: <br>");
for (var i = 0; i <= 20; i = i + 2) {
    document.write(i + ", ");
}
document.write("<br><br>");

// Q7 - Odd Numbers
document.write("Odd: <br>");
for (var i = 1; i <= 19; i = i + 2) {
    document.write(i + ", ");
}
*/