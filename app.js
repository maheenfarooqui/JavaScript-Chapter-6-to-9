// Q1 Write program to take a number in a variable, do the required arithmetic to display the following result in your browser:
var a = 10;
document.write("Result; <br>");
document.write("The value of a is: " + a + "<br><br>");
document.write("............................................<br><br>");
document.write("the value of ++a is :" + ++a + "<br><br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("the value of a++ is :" + a++ + "<br><br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("the value of --a is :" + --a + "<br><br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("the value of a-- is :" + a-- + "<br><br>");
document.write("Now the value of a is: " + a + "<br><br>");

// Q2 What will be the output in variables a, b & result after execution of the following script:
// var a = 2, b = 1;
// var result = --a - --b + ++b + b--;
// Explain the output at each stage:
var a = 2,
  b = 1;
var result = --a - --b + ++b + b--;
document.write("--a;" + " " + a);
document.write("<br>--a - --b;" + " " + (--a - --b));
document.write("<br>--a - --b + ++b;" + " " + (--a - --b + ++b));
document.write("<br>--a - --b + ++b + b--;" + " " + result);
document.write("<br><br> The final result is: " + result + "<br><br>");

// Q3 Write a program that takes input a name from user & greet the user.
var userName = prompt("Enter your name:");
alert("Hello " + userName + "! Welcome to our website.");
document.write("Hello " + userName + "! Welcome to our website. <br><br>");

// Q4 Write a program to take input a number from user & display it’s multiplication table on your browser. If user does not enter a new number, multiplication table of 5 should be displayed by default.
var num = prompt("Enter a number to show its multiplication table", "5");
document.write("Table of " + num + "<br>");
totalNumber = num * 1;
document.write(num + " x 1 = " + totalNumber + "<br>");
totalNumber = num * 2;
document.write(num + " x 2 = " + totalNumber + "<br>");
totalNumber = num * 3;
document.write(num + " x 3 = " + totalNumber + "<br>");
totalNumber = num * 4;
document.write(num + " x 4 = " + totalNumber + "<br>");
totalNumber = num * 5;
document.write(num + " x 5 = " + totalNumber + "<br>");
totalNumber = num * 6;
document.write(num + " x 6 = " + totalNumber + "<br>");
totalNumber = num * 7;
document.write(num + " x 7 = " + totalNumber + "<br>");
totalNumber = num * 8;
document.write(num + " x 8 = " + totalNumber + "<br>");
totalNumber = num * 9;
document.write(num + " x 9 = " + totalNumber + "<br>");
totalNumber = num * 10;
document.write(num + " x 10 = " + totalNumber + "<br><br>");

// Q5 Take a subject name from user & total marks & marks obtained by user. Compute & show the percentage in your browser.
// a. Take three subjects name from user & store them in 3 different variables.
// b. Total marks for each subject is 100, store it in another variable.
// c. Take obtained marks for first subject from user & stored it in different variable.
// d. Take obtained marks for remaining 2 subjects from user & store them in variables.
// e. Now compute total marks & percentage & show the result in browser like this.(Hint: user table)

var subject1 = prompt("Enter your subject name");
var subject2 = prompt("Enter your second subject name");
var subject3 = prompt("Enter your third subject name");
var subject1Marks = Number(prompt("enter your first subject marks"));
var subject2Marks = Number(prompt("enter your second subject marks"));
var subject3Marks = Number(prompt("enter your third subject marks"));
var totalMarks = 300;
var subject1Percentage = (subject1Marks / 100) * 100;
var subject2Percentage = (subject2Marks / 100) * 100;
var subject3Percentage = (subject3Marks / 100) * 100;
var totalObMarks = subject1Marks + subject2Marks + subject3Marks;
var totalPercentage = (totalObMarks / totalMarks) * 100;
document.write(
  "<table>" +
    "<tr>" +
    "<th>" +
    "Subject" +
    "</th>" +
    "<th>" +
    "Total Marks" +
    "</th>" +
    "<th>" +
    "Obtained Marks" +
    "</th>" +
    "<th>" +
    "Percentage" +
    "</th>" +
    "</tr>" +
    "<tr>" +
    "<td class='sub'>" +
    subject1 +
    "</td>" +
    "<td>" +
    100 +
    "</td>" +
    "<td>" +
    subject1Marks +
    "</td>" +
    "<td>" +
    subject1Percentage +
    "%" +
    "</td>" +
    "</tr>" +
    "<tr>" +
    "<td class='sub'>" +
    subject2 +
    "</td>" +
    "<td>" +
    100 +
    "</td>" +
    "<td>" +
    subject2Marks +
    "</td>" +
    "<td>" +
    subject2Percentage +
    "%" +
    "</td>" +
    "</tr>" +
    "<tr>" +
    "<td class='sub'>" +
    subject3 +
    "</td>" +
    "<td>" +
    100 +
    "</td>" +
    "<td>" +
    subject3Marks +
    "</td>" +
    "<td>" +
    subject3Percentage +
    "%" +
    "</td>" +
    "</tr>" +
    "<tfoot>" +
    "<td>" +
    "</td>" +
    "<td>" +
    300 +
    "</td>" +
    "<td>" +
    totalObMarks +
    "</td>" +
    "<td>" +
    totalPercentage +
    "%" +
    "</td>" +
    "</tfoot>" +
    "</table>"
);
