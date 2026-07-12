'use strict'

let operator = document.querySelector('.operators');
let adder = document.querySelector('#adder');
let subber = document.querySelector('#subber');
let multiplier = document.querySelector('#multiplier');
let divider = document.querySelector('#divider')

let settings = document.querySelector('.settings');
let clear = document.querySelector('#clear');
let backspace = document.querySelector('#backspace');
let equalize = document.querySelector('#equalize');
let decima = document.querySelector('#decima');

let display = document.querySelector('.display');

let numerals = document.querySelector('.numerals');

backspace.addEventListener('click', ()=> {
    ops === '' ? valA.pop() : valB.pop();
} );

numerals.addEventListener('click', ops === '' ? valA.push(numerals.dataset.value) : valB.push(numerals.dataset.value));




let valA = [];
let intA = convertVal(valA);
let ops = '';
let valB = [];
let intB = convertVal(valB);
let result = '';


function add(a, b) {

    return a + b;

};

function subtract(a, b) {

    return a - b;

};

function multiply(a, b) {

    return a * b;

};

function divide(a, b) {

    return b !== 0 ? a / b : null;

}

function operate(figA, func, figB) {

    if (figA || figB === "") return;

    switch(func){
        case add:
            add(figA, figB)
            break;
        case subtract:
            subtract(figA, figB);
            break;
        case multiply:
            multiply(figA, figB);
            break;
        case divide:
            divide(figA, figB);
            break;

    }
    

};

function convertVal (value) {
    Number(value.join(''));
};



