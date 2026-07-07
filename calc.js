'use strict'

let operator = document.querySelector('.operators');
let settings = document.querySelector('.settings');
let display = document.querySelector('.display');
let numerals = document.querySelector('.numerals');
let adder = document.querySelector('adder');




let val1 = [];
let int1 = convertVal(val1);
let ops = '';
let val2 = [];
let int2 = convertVal(val2);


function add(figA, figB) {

    return figA + figB;

};

function subtract(figA, figB) {

    return figA - figB;

};

function multiply(figA, figB) {

    return figA * figB;

};

function divide(figA, figB) {

    return figB !== 0 ? figA / figB : null;

}


function operate(figA, func, figB) {

    return func(figA, figB);

};

function convertVal (value) {
    Number(value.join(''));
}
