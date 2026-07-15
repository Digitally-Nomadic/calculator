'use strict'

let valA = [];
let num1 = Number(valA.join(''));
let ops = '';
let valB = [];
let num2 = Number(valB.join(''));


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
   
    return b !== 0 ? a / b : 'ERROR' 
};

function operate (figA, func, figB) {

    let answer = func(figA, figB);

    return answer;
    

};

