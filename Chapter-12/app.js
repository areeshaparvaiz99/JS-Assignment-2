/* Chapter 12 - Q1
var firstName = prompt("Enter first name");
var lastName = prompt("Enter last name");
var fullName = firstName + " " + lastName;
alert("Hello " + fullName);

// Q2
var mobile = prompt("Enter your favourite mobile model");
document.write("My favourite phone is: " + mobile + "<br>");
document.write("Length of string: " + mobile.length + "<br><br>");

// Q3
var word = "Pakistani";
document.write("String: " + word + "<br>");
document.write("Index of 'n': " + word.indexOf("n") + "<br><br>");

// Q4
var word2 = "Hello World";
document.write("String: " + word2 + "<br>");
document.write("Last index of 'l': " + word2.lastIndexOf("l") + "<br><br>");

// Q5
var word3 = "Pakistani";
document.write("String: " + word3 + "<br>");
document.write("Character at index 3: " + word3.charAt(3) + "<br><br>");

// Q6 - Replace
var city = "Hyder";
var newCity = city.replace("Hyder", "Islam");
document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity + "abad <br><br>");

// Q7 - Replace Word
var message = "Ali and Sami are best friends. They play cricket and football together.";
var newMessage = message.replaceAll("and", "&");
document.write(newMessage + "<br><br>");

// Q8 - Upper Case
var userInput = prompt("Enter any word");
document.write("User input: " + userInput + "<br>");
document.write("Upper case: " + userInput.toUpperCase() + "<br>");
*/