/* Chapter 10 - Q1
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
document.write("Cities list: " + cities + "<br><br>");

// Q2 - Selected Cities
var selectedCities = cities.slice(2, 4);
document.write("Selected cities: " + selectedCities + "<br><br>");

// Q3 - Join
var arr = ["This", "is", "my", "cat"];
document.write(arr.join(" ") + "<br><br>");

// Q4 - FIFO (Queue)
var devices = [];
devices.push("keyboard");
devices.push("mouse");
devices.push("printer");
devices.push("monitor");
document.write("Devices: " + devices + "<br>");
document.write("Out: " + devices.shift() + "<br>");
document.write("Out: " + devices.shift() + "<br>");
document.write("Out: " + devices.shift() + "<br>");
document.write("Out: " + devices.shift() + "<br><br>");

// Q5 - LIFO (Stack)
var devices2 = [];
devices2.push("keyboard");
devices2.push("mouse");
devices2.push("printer");
devices2.push("monitor");
document.write("Devices: " + devices2 + "<br>");
document.write("Out: " + devices2.pop() + "<br>");
document.write("Out: " + devices2.pop() + "<br>");
document.write("Out: " + devices2.pop() + "<br>");
document.write("Out: " + devices2.pop() + "<br>");
*/