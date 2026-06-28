'use strict'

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

    return figA / figB;

};

function operate(figA, func, figB) {

    return func(figA, figB);

};

let nums = document.querySelector('.numerals');
nums.addEventListener('click');