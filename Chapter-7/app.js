/* Chapter 7 - Q1
var city = prompt("Enter City Name");
if (city == "Karachi") {
    alert("Welcome To City Of Lights");
}

// Q2
var gender = prompt("Enter Your Gender");
if (gender == "man") {
    alert("Good Morning Sir");
}
if (gender == "female") {
    alert("Good Morning Ma'am");
}

// Q3
var signal = prompt("Enter Traffic Signal Color");
if (signal == "red") {
    alert("Must Stop");
}
if (signal == "yellow") {
    alert("Ready to move");
}
if (signal == "green") {
    alert("Move now");
}

// Q4
var fuel = prompt("Enter Remaining Fuel");
if (fuel < 0.25) {
    alert("Please Refill The Fuel In Your Car");
}

// Q5 - Marksheet
var subject1 = prompt("Enter Subject 1 marks");
var subject2 = prompt("Enter Subject 2 marks");
var subject3 = prompt("Enter Subject 3 marks");
var totalMarks = 300;
var obtained = Number(subject1) + Number(subject2) + Number(subject3);
var percentage = obtained / totalMarks * 100;

document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtained + "<br>");
document.write("Percentage: " + percentage + "% <br>");
if (percentage >= 80) {
    document.write("Grade: A-one <br> Remarks: Marvellous");
}
if (percentage >= 70) {
    document.write("Grade: A <br> Remarks: Bravo");
}
if (percentage >= 60) {
    document.write("Grade: B <br> Remarks: You need to improve");
}
if (percentage < 60) {
    document.write("Grade: Fail <br> Remarks: Sorry");
}
*/