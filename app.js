                                    // chapter no 35 to 38

        //   question no 01

// function showDateTime() 
// {
// var now = new Date();
// document.write("Current Date & Time: " +"<br>" + now);
// }
// showDateTime();

        //   question no 02

// function greetUser(firstName, lastName) 
// {
// var fullName = firstName + " " + lastName;
// document.write("Hello, " + fullName + "!");
// }
// greetUser("Rabia" , "jaffar");

        //   question no 03

// function addNumbers() 
// {
// var num1 = +prompt("Enter first number:");
// var num2 = +prompt("Enter second number:");
// var sum = num1 + num2;
// document.write("The sum of " + num1 + " and " + num2 + " is: " + sum);
// }
// addNumbers();

        //   question no 04

// function calculator(num1, num2, operator) 
// {
// var result;
// if (operator === "+") 
//     {
// result = num1 + num2;
// }
//  else if (operator === "-") 
//     {
// result = num1 - num2;
// }
//  else if (operator === "*") 
//     {
// result = num1 * num2;
// }
//  else if (operator === "/")
//      {
// result = num1 / num2;
// }
// else 
//     {
// result = "Invalid Operator";
// }
// document.write("Result: " + result + "<br>");
// return result;
// }

// calculator(
// +prompt("Enter first number"),
// +prompt("Enter second number"),
// +prompt("Enter operation")
// );

        //   question no 05

// function square(num)
//  {
// var result = num * num;
// document.write("Square of " + num + " is: " + result + "<br>");
// return result;
// }
// square(+prompt("Enter A Number For Squaring"));

        //   question no 06

// function factorial(n) 
// {
// var result = 1;
// for (var i = 1; i <= n; i++) {
// result *= i;
// }
// document.write("Factorial of " + n + " is: " + result + "<br>");
// return result;
// }
//  factorial(+prompt("Enter Factorial Number"));

        //    question no 07

// function counting(start, end)
//  {
//   document.write("Counting from " + start + " to " + end + ": <br>");
//   for (var i = start; i <= end; i++) 
//     {
//     document.write(i + " ");
//   }
//   document.write("<br>");
// }

// counting(
//     +prompt("Enter Starting Number"),
//     +prompt("Enter Ending Number")
// );

            // question no 08

// function calculateHypotenuse(base, perpendicular) 
// {
// function square(x) 
// {
// return x * x;
// }
// var hypotenuse = Math.sqrt(square(base) + square(perpendicular));
// document.write("Hypotenuse is: " + hypotenuse + "<br>");
// return hypotenuse;
// }
// calculateHypotenuse(+prompt("Enter base number"),+prompt("Enter perpendicular number"));

        //   question no 09

// function areaOfRectangle(width, height)
//  {
// var area = width * height;
// console.log("Area : " + area + "<br>") ;
// return area;
// }
// areaOfRectangle(+prompt("Enter width"),+prompt("Enter height"));

        //   question no 10

// function wordPalindrome(str) 
// {
// var reversed = str.split("").reverse().join("");
// if (str === reversed)
// {
// document.write(str + " is a Palindrome<br>");
// return true;
// }
// else 
// {
// document.write(str + " is NOT a Palindrome<br>");
// return false;
// }
// }
// wordPalindrome(prompt("Enter Any Word"));

        //   question no 11

// function capitalizeWords(str)
// {
// var words = str.split(" ");
// for (var i = 0; i < words.length; i++) 
// {
//  words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
// }
// var result = words.join(" ");
// document.write("Converted String: " + result + "<br>");
// return result;
// }
// capitalizeWords(prompt("Write Any String"));

        //   question no 12

// function longestWord(str) 
// {
// var words = str.split(" ");  
// var longest = "";
// for (var i = 0; i < words.length; i++) 
// {
// if (words[i].length > longest.length)
// {
// longest = words[i];
// }
// }
// document.write("Longest Word: " + longest + "<br>");
// return longest;
// }
// longestWord(prompt("Enter Any String"));

        //   question no 13

// function countLetter(str, letter) 
// {
// var count = 0;
// for (var i = 0; i < str.length; i++) 
// {
// if (str[i] === letter) 
// {
// count++;
// }
// }
// document.write("The letter '" + letter + "' appears " + count + " times in the string.<br>");
// return count;
// }
// countLetter(prompt("Write any string"),prompt("Which letter you want for counting?"));

        // question  no 14

// function calculateCircumference(radius)
// {
// var calculateCircumference = 2*Math.PI*radius;
// document.write("The circumference is 2pier(circumference)");
// return circumference;
// }
// function calculateArea(radius)
// {
// var area = Math.PI*radius*radius;
// document.write('The area is pier2(area)');
// return area;
// }
// calculateArea(+prompt("enter a area"));
// calculateCircumference(+prompt("Enter a circumferance"))

                               //        chapter 38 to 44

        //   question no 01

// function power(a, b) 
// {
// var result = 1;
// for (var i = 1; i <= b; i++) 
// {
// result *= a;
// }
// return result;
// }
// document.write(power(4, 5)); 

        //   question no 02

// function leapYear(year) 
// {
// if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) 
// {
// return true;
// }
// else 
// {
// return false;
// }
// }
// document.write(leapYear(2012)); 
// document.write(leapYear(2016)); 

        //   question no 03

// function semiPerimeter(a, b, c) 
// {
// return (a + b + c) / 2;
// }
// function areaOfTriangle(a, b, c) 
// {
// var s = semiPerimeter(a, b, c);
// var area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
// return area;
// }
// document.write(areaOfTriangle(3, 4, 5)); 

        //   question no 04

// function average(m1, m2, m3)
// {
// return (m1 + m2 + m3) / 3;
// }
// function percentage(m1, m2, m3, totalMarks) 
// {
// var obtained = m1 + m2 + m3;
// return (obtained / (totalMarks * 3)) * 100;
// }
// function mainFunction(m1, m2, m3, totalMarks) 
// {
// var avg = average(m1, m2, m3);
// var per = percentage(m1, m2, m3, totalMarks);
// document.write("Average: " + avg);
// document.write("Percentage: " + per.toFixed(2) + "%");
// }
// mainFunction(70, 85, 95, 100);

        //   question no 05

// function customIndexOf(str, char)
// {
// for (var i = 0; i < str.length; i++) 
// {
// if (str[i] === char) 
// {
// return i;
// }
// }
// return -1; 
// }
// document.write(customIndexOf("JavaScript", "S")); 
// document.write(customIndexOf("JavaScript", "z"));

        //   question no 06

// function delVowels(sentence) 
// {
// return sentence.replace(/[aeiouAEIOU]/g, "");
// }
// document.write(delVowels("Hello World"));

        //   question no 07

// function countSuccessiveVowels(str) 
// {
// var count = 0;
// str = str.toLowerCase();
// for (let i = 0; i < str.length - 1; i++) 
// {
// var first = str[i];
// var second = str[i + 1];
//      switch (first + second) 
// {
//        case "aa":
//        case "ae":
//        case "ai":
//        case "ao":
//        case "au":
//        case "ea":
//        case "ee":
//        case "ei":
//        case "eo":
//        case "eu":
//        case "ia":
//        case "ie":
//        case "ii":
//        case "io":
//        case "iu":
//        case "oa":
//        case "oe":
//        case "oi":
//        case "oo":
//        case "ou":
//        case "ua":
//        case "ue":
//        case "ui":
//        case "uo":
//        case "uu":
//          count++;
//          break;
// }
// }
// return count;
// }
// document.write(countSuccessiveVowels("Pleasse read this application and give me gratuity"));

        //   question no 08

function toMeters(km) 
{
return km * 1000;
}
function toFeet(km) 
{
return km * 3280.84;
}
function toInches(km) 
{
return km * 39370.1;
}
function toCentimeters(km) 
{
return km * 100000;
}
var distanceKm = 5; // Example input
document.write("Distance in meters: " + toMeters(distanceKm));
document.write("Distance in feet: " + toFeet(distanceKm));
document.write("Distance in inches: " + toInches(distanceKm));
document.write("Distance in centimeters: " + toCentimeters(distanceKm));

