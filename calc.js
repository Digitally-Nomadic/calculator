'use strict'

let valA = [];
let ops = '';
let valB = [];
let errorCheck = false;
let numTwo = false;
let calculated = false;

/*references to all buttons as variables */
let numBttn = document.querySelectorAll(".numerals button");
let opBttn = document.querySelectorAll(".operators button");
let clearBttn = document.querySelector("#clear");
let backSpaceBttn = document.querySelector("#backspace");
let equalsBttn = document.querySelector("#equals");
let display = document.querySelector(".display");

/*buttons that call each function of the calculator */
numBttn.forEach(button => button.addEventListener('click', calculatorState));

opBttn.forEach(button => button.addEventListener('click', opsManager));

clearBttn.addEventListener('click', reset);

backSpaceBttn.addEventListener('click', removeLast);

equalsBttn.addEventListener('click', calculate)


/*generic arithemtic functions for the calculator*/
function add (a, b) {
   
    return a + b;
};

function subtract (a, b) {
   
    return a - b;
};

function multiply (a, b) {
   
    return a * b;
};

function divide (a, b) {
   
    return b !== 0 ? a / b : (errorCheck = true && 'ERROR'); 
};


/*manages calling of above functions */
function operate (a, func, b) {

   switch (func) {
    case '+': return add(a, b);
    case '-': return subtract(a, b);
    case '*': return multiply(a, b);
    case '/': return divide(a, b);
    default: return 'ERROR';
   }

};

function calculatorState(event) { 
/*using the target property with the getAttribute method to get html data
pulled to the javascript side*/ 
    let pullValue = event.target.getAttribute("data-value");
    if (!pullValue) return;

    if (errorCheck) reset();

    if (calculated){
        if (!ops) valA = [];
        valB = [];
        numTwo = false;
        calculated = false;
    }
/*assigns a target for number pushing based on truth state of numTwo boolean */
    let currentArray = numTwo ? valB : valA;
    if (pullValue === '.' && currentArray.includes('.')) return;
    if (currentArray.length >= 10) return;

    currentArray.push(pullValue);
    updateDisplay();
};
/*handles the state after an operator has been chosen. prevents an
operator from being chosen if there is an error or no first 
operand*/
function opsManager(event) {
    if (errorCheck || valA.length === 0) return;

    let pullValue = event.target.getAttribute("data-value");
    if (!pullValue) return;

    if (numTwo && valB.length > 0) calculate();

    ops = pullValue;
    numTwo = true;
    calculated = false;
    updateDisplay();
};

function calculate() {
    if (errorCheck || valA.length === 0 || valB.length === 0) return;

    let num1 = parseFloat(valA.join(''));
    let num2 = parseFloat(valB.join(''));
    let result = operate(num1, ops, num2);

    if (errorCheck) {
        display.textContent = result;
        return;
    }

    let resStr = String(result);
    if (resStr.length > 12) resStr = resStr.slice(0, 12);

    display.textContent = resStr;
    valA = resStr.split('');
    valB = [];
    ops = '';
    numTwo = false;
    calculated = true;
};
/*initiates a total wipe of variables and resets boolean values */
function reset() {
    valA = [];
    valB = [];
    ops = '';
    numTwo = false;
    calculated = false;
    errorCheck = false;
    display.textContent = '';
};
/*mangages the removal of individual characters one at a time */
function removeLast() {
    if (errorCheck) { reset(); return; }

    if (valB.length > 0) {
        valB.pop();
    } else if (ops !== '') {
        ops = '';
        numTwo = false;
    } else if (valA.length > 0) {
        valA.pop();
    }
    updateDisplay();
};
/*develops a visual representation of the calculation through
template literals */
function updateDisplay() {
    let first = valA.join('');
    let op = ops ? `${ops}` : '';
    let second = valB.join('');
    display.textContent = `${first}${op}${second}`
};








