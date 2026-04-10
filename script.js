var name = "Mary Grace Pagon";
var age = 22;
var num1 = 15;
var num2 = 10;
var sum = num1 + num2;
var status = "";

if (age >= 18) {
  status = "Adult";
} else {
  status = "Minor";
}

// Required document.write() usage
document.write("<div style='display:none;'>");
document.write("Name: " + name + "<br>");
document.write("Age: " + age + "<br>");
document.write("Sum: " + sum + "<br>");
document.write("Status: " + status);
document.write("</div>");

// Display output on page
document.getElementById("jsBasics").innerHTML =
  "<p><strong>Name:</strong> " + name + "</p>" +
  "<p><strong>Age:</strong> " + age + "</p>" +
  "<p><strong>Addition:</strong> " + num1 + " + " + num2 + " = " + sum + "</p>" +
  "<p><strong>Condition Result:</strong> " + status + "</p>" +
  "<p><strong>document.write():</strong> Applied in script as required.</p>";

function showWelcome() {
  alert("Hello! Welcome to my Student Profile webpage.");
}

// PART 3: Loops and Functions
function showNumbers() {
  var output = "<p><strong>For Loop (1-10):</strong><br>";
  for (var i = 1; i <= 10; i++) {
    output += i + " ";
  }
  output += "</p>";

  output += "<p><strong>While Loop (1-5):</strong><br>";
  var j = 1;
  while (j <= 5) {
    output += j + " ";
    j++;
  }
  output += "</p>";

  document.getElementById("loopOutput").innerHTML = output;
}

showNumbers();

// PART 4: JavaScript Objects
var student = {
  name: "Mary Grace Pagon",
  age: 22,
  course: "BS Information Technology",
  fullInfo: function () {
    return this.name + " | " + this.age + " years old | " + this.course;
  }
};

document.getElementById("objectOutput").innerHTML =
  "<p><strong>Name:</strong> " + student.name + "</p>" +
  "<p><strong>Age:</strong> " + student.age + "</p>" +
  "<p><strong>Course:</strong> " + student.course + "</p>" +
  "<p><strong>fullInfo():</strong> " + student.fullInfo() + "</p>";

// PART 5: Arrays and DOM
var subjects = [
  "Web Systems and Technologies",
  "Integrative Programming Techonlogies",
  "CSS3",
  "Database Management",
  "Networking 1"
];

var subjectList = "";
for (var k = 0; k < subjects.length; k++) {
  subjectList += "<li>" + subjects[k] + "</li>";
}

document.getElementById("subjectsOutput").innerHTML = subjectList;