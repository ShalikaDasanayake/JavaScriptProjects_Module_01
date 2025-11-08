'use strict'

function checkLeapYear() {
const userInput = document.getElementById('userInput');
const  resultDiv = document.getElementById('result');
const year = parseInt(userInput.value);


if(!year || year < 1) {
resultDiv.style.display = 'block';
resultDiv.className = 'not leap';
resultDiv.textContent = 'Please enter a valid year!';
return;
}

let isLeap = false;

if (year % 4 === 0) {
if (year % 100 === 0) {
if (year % 400 === 0) {
isLeap = true;
}
} else {
isLeap = true;
}
}

resultDiv.style.display = 'block';
if (isLeap) {
resultDiv.className = 'leap';
resultDiv.textContent = `${year} is a Leap Year!`;
} else {
resultDiv.className = 'not leap';
resultDiv.textContent = `${year} is not a Leap Year.`;
}
}