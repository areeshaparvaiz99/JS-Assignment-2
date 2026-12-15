/* Chapter 14 - Q1
var now = new Date();
document.write(now + "<br><br>");

// Q2
var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var currentMonth = now.getMonth();
document.write("Current month: " + months[currentMonth] + "<br><br>");

// Q3
var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var currentDay = now.getDay();
document.write("Today is " + days[currentDay] + "<br><br>");

// Q4
if (currentDay == 0 || currentDay == 6) {
    document.write("It's Fun day <br><br>");
} else {
    document.write("It's Working day <br><br>");
}

// Q5
var date = now.getDate();
if (date < 16) {
    document.write("First fifteen days of the month <br><br>");
} else {
    document.write("Last days of the month <br><br>");
}

// Q6 - Age Calculator
var dob = prompt("Enter your date of birth like Jan 1, 2008");
var dobDate = new Date(dob);
var age = now.getFullYear() - dobDate.getFullYear();
document.write("Your age is: " + age + "<br><br>");

// Q7 - Greeting by Hours
var hours = now.getHours();
if (hours < 12) {
    alert("Good Morning");
} else if (hours < 17) {
    alert("Good Afternoon");
} else {
    alert("Good Evening");
}
*/