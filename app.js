// Chapter 9-11

// 1.
// var city = prompt("Enter city name:");
// if (city === "Karachi") {
//     alert("Welcome to city of lights");
// }

// 2.
// var gender = prompt("Enter your gender (male/female):");
// if (gender === "male") {
//     alert("Good Morning Sir.");
// }
// if (gender === "female") {
//     alert("Good Morning Ma’am.");
// }

// 3.
// var signalColor = prompt("Enter traffic signal color (Red/Yellow/Green):");
// if (signalColor === "Red") {
//     alert("Must Stop");
// }
// if (signalColor === "Yellow") {
//     alert("Ready to move");
// }
// if (signalColor === "Green") {
//     alert("Move now");
// }

// 4.
// var fuel = +prompt("Enter remaining fuel in litres:");
// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
// }

// 5.
// var a = 4;
// if (++a === 5) {
//     alert("given condition for variable a is true");
// }

// var b = 82;
// if (b++ === 83) {
//     alert("given condition for variable b is true");
// }

// var c = 12;
// if (c++ === 13) {
//     alert("condition 1 is true");
// }
// if (c === 13) {
//     alert("condition 2 is true");
// }
// if (++c < 14) {
//     alert("condition 3 is true");
// }
// if (c === 14) {
//     alert("condition 4 is true");
// }

// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost) {
//     alert("The cost equals");
// }

// if (true) {
//     alert("True");
// }
// if (false) {
//     alert("False");
// }

// if ("car" < "cat") {
//     alert("car is smaller than cat");
// }

// 6.
// var sub1 = +prompt("Enter marks obtained in subject 1:");
// var sub2 = +prompt("Enter marks obtained in subject 2:");
// var sub3 = +prompt("Enter marks obtained in subject 3:");
// var totalMarks = +prompt("Enter total marks:");

// var obtainedMarks = sub1 + sub2 + sub3;
// var percentage = (obtainedMarks / totalMarks) * 100;

// var grade = "";
// var remarks = "";

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// }
// if (percentage >= 70 && percentage < 80) {
//     grade = "A";
//     remarks = "Good";
// }
// if (percentage >= 60 && percentage < 70) {
//     grade = "B";
//     remarks = "You need to improve";
// }
// if (percentage < 60) {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.write("<h2>Marks Sheet</h2>");
// document.write("Total Marks: " + totalMarks + "<br>");
// document.write("Marks Obtained: " + obtainedMarks + "<br>");
// document.write("Percentage: " + percentage + "%<br>");
// document.write("Grade: " + grade + "<br>");
// document.write("Remarks: " + remarks + "<br>");

// 7.
// var secretNumber = 7;  
// var guess = +prompt("Guess the secret number (1 to 10):");
// if (guess === secretNumber) {
//     alert("Bingo! Correct answer");
// }
// if (guess + 1 === secretNumber) {
//     alert("Close enough to the correct answer");
// }

// 8.
// var num = +prompt("Enter a number:");
// if (num % 3 === 0) {
//     alert("The number is divisible by 3");
// }

// 9.
// var number = +prompt("Enter a number:");
// if (number % 2 === 0) {
//     alert("The number is even");
// }
// if (number % 2 !== 0) {
//     alert("The number is odd");
// }

// 10.
// var T = +prompt("Enter temperature:");
// if (T > 40) {
//     alert("It is too hot outside.");
// }
// if (T > 30 && T <= 40) {
//     alert("The Weather today is Normal.");
// }
// if (T > 20 && T <= 30) {
//     alert("Today’s Weather is cool.");
// }
// if (T > 10 && T <= 20) {
//     alert("OMG! Today’s weather is so Cool.");
// }

// 11.
// var firstNumber = +prompt("Enter first number:");
// var secondNumber = +prompt("Enter second number:");
// var operation = prompt("Enter operation (+, -, *, /, %):");
// var result;

// if (operation === "+") {
//     result = firstNumber + secondNumber;
// }
// if (operation === "-") {
//     result = firstNumber - secondNumber;
// }
// if (operation === "*") {
//     result = firstNumber * secondNumber;
// }
// if (operation === "/") {
//     result = firstNumber / secondNumber;
// }
// if (operation === "%") {
//     result = firstNumber % secondNumber;
// }

// alert("Result: " + result);

// Chapter 12-13

// 2.
// var num1 = +prompt("Enter first integer:");
// var num2 = +prompt("Enter second integer:");

// if (num1 > num2) {
//     alert("The larger number is: " + num1);
// } else if (num2 > num1) {
//     alert("The larger number is: " + num2);
// } else {
//     alert("Both numbers are equal: " + num1);
// }

// 3.
// var number = +prompt("Enter a number:");

// if (number > 0) {
//     alert("The number is positive");
// } else if (number < 0) {
//     alert("The number is negative");
// } else {
//     alert("The number is zero");
// }

// 4.
// var character = prompt("Enter a single character:").toLowerCase();

// if (character === "a" || character === "e" || character === "i" || character === "o" || character === "u") {
//     alert(true);
// } else {
//     alert(false);
// }

// 5.
// var correctPassword = "abc123";
// var userPassword = prompt("Enter your password:");

// if (!userPassword) {
//     alert("Please enter your password");
// } else if (userPassword === correctPassword) {
//     alert("Correct! The password you entered matches the original password");
// } else {
//     alert("Incorrect password");
// }

// 6.
// var greeting;
// var hour = 13;
// if (hour < 18) {
//     greeting = "Good day";
// } else {
//     greeting = "Good evening";
// }
// alert(greeting);

// 7.
// var time = +prompt("Enter time in 24-hour format (e.g., 1900):");

// if (time >= 0 && time < 1200) {
//     alert("Good Morning!");
// } else if (time >= 1200 && time < 1700) {
//     alert("Good Afternoon!");
// } else if (time >= 1700 && time < 2100) {
//     alert("Good Evening!");
// } else if (time >= 2100 && time <= 2359) {
//     alert("Good Night!");
// } else {
//     alert("Invalid time format");
// }
