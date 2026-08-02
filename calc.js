'use strict'

let valA = [];
let ops = '';
let valB = [];
let errorCheck = false;
let numTwo = false;
let calculationCheck = false;

let numeralBttn = document.querySelectorAll(".numerals");
let 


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

function operate (figA, func, figB) {

    if (func = "+"){
        return add(figA, figB);
    } else if (func === "-"){
        return subtract(figA, figB);
    } else if (func === "*"){
        return multiply(figA, figB);
    } else if (func === "/"){
        return divide(figA, figB);
    } else {
        return "ERROR";
    };

};

function calculatorState(evnt){
//using the
    let identifier = evnt.target
    let pullValue = identifier.getAttribute("data-value")

    if (pullValue === "."){
        if(!numTwo){
            if (valA.includes(".")){
                return;
            }
            else if (valB.includes(".")){
                return;
            }
        }
    }

};

