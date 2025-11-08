'use strict'

let num1 = prompt('Type number 1');
let num2 = prompt('Type number 2');
let num3 = prompt('Type number 3');

num1 = Number(num1);
num2 = Number(num2);
num3 = Number(num3);

const sum = num1 + num2 + num3;
const product = num1 * num2 * num3;
const average = sum / 3;

document.querySelector('#output').textContent = `Sum: ${sum}, Product: ${product}, Average: ${average}`;
