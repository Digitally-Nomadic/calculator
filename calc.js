'use strict'

let operator = document.querySelector('.operators');
let adder = document.querySelector('.adder');
let subber = document.querySelector('.subber');
let multiplier = document.querySelector('.multiplier');
let divider = document.querySelector('.divider')

let settings = document.querySelector('.settings');
let clear = document.querySelector('.clear');
let backspace = document.querySelector('.backspace');
let equalize = document.querySelector('.equalize');
let decima = document.querySelector('.decima');

let display = document.querySelector('.display');

let numerals = document.querySelector('.numerals');

backspace.addEventListener('click', removeVal);

numerals.addEventListener('click', createVal);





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
};

function createVal (arr, element) {
    arr.push(element.dataset.value)
};

function removeVal (arr, element) {
    arr.pop(element.dataset.value)
};


