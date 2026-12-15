/* Chapter 16 - Q1
function counting(start, end) {
    for (var i = start; i <= end; i++) {
        document.write(i + "<br>");
    }
    document.write("<br>");
}
var s = Number(prompt("Enter starting number"));
var e = Number(prompt("Enter ending number"));
counting(s, e);

// Q2 - Factorial
function factorial(num) {
    var fact = 1;
    for (var i = 1; i <= num; i++) {
        fact = fact * i;
    }
    return fact;
}
var fNum = Number(prompt("Enter number for factorial"));
document.write("Factorial of " + fNum + " is " + factorial(fNum) + "<br><br>");

// Q3 - Hypotenuse
function square(n) {
    return n * n;
}
function hypotenuse(base, perp) {
    var hyp = square(base) + square(perp);
    return Math.sqrt(hyp);
}
document.write("Hypotenuse is: " + hypotenuse(3, 4) + "<br><br>");

// Q4 - Palindrome
function palindrome(word) {
    var reverse = word.split("").reverse().join("");
    if (word == reverse) {
        return "It is Palindrome";
    } else {
        return "It is not Palindrome";
    }
}
var w = prompt("Enter word for palindrome");
document.write(w + " : " + palindrome(w) + "<br><br>");

// Q5 - Longest Word
function longestWord(sentence) {
    var words = sentence.split(" ");
    var longest = words[0];
    for (var i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }
    return longest;
}
document.write("Longest word is: " + longestWord("Web Development Tutorial") + "<br>");
*/