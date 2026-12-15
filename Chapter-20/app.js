/* Chapter 20 - Final
function checkResult() {
    var name = document.getElementById("name").value;
    var marks = Number(document.getElementById("marks").value);

    if (marks >= 50) {
        document.getElementById("show").innerHTML = "Congrats " + name + "! Tum Pass Ho. Marks: " + marks;
    } else {
        document.getElementById("show").innerHTML = "Sorry " + name + "! Tum Fail Ho. Marks: " + marks;
    }
}
*/