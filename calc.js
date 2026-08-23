'use strict'

let valA = [];
let ops = '';
let valB = [];
let errorCheck = false;
let numTwo = false;
let calculated = false;

/*references to all buttons as variables */
let numBttn = document.querySelectorAll(".numerals");
let opBttn = document.querySelectorAll(".operators");
let clearBttn = document.querySelector("#clear");
let backSpaceBttn = document.querySelector("#backspace");
let equalsBttn = document.querySelector("#equals");
let display = document.querySelector(".display");

/*buttons that call each function of the calculator */
numBttn.forEach(button =>{
    button.addEventListener('click', calculatorState)
});

opBttn.forEach(button =>{
    button.addEventListener('click', opsManager)
});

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

    if (func === "+"){
        return add(a, b);
    } else if (func === "-"){
        return subtract(a, b);
    } else if (func === "*"){
        return multiply(a, b);
    } else if (func === "/"){
        return divide(a, b);
    } else {
        return "ERROR";
    };

};

function calculatorState(event){
/*using the target property with the getAttribute method to get html data
pulled to the javascript side*/ 
    let identifier = event.target;
    let pullValue = identifier.getAttribute("data-value");

/*Using nested if statements and numTwo boolean flag to check
and prevent either number from getting mutiple decimals*/
    if (pullValue === '.'){
        if(!numTwo){
            if(valA.includes('.')){
                return
            }
        } else if (valB.includes('.')){
            return
        }
    };
/*Causes calculator to reset if an error is detected and the
errorCheck boolean flag is flipped. Flipps it back to false
afterwards*/
    if (errorCheck){
        screenClear()
        errorCheck = false
    };
/*Clears calculator for new numbers if just calculated */
    if (calculated){
        if (!ops){
            valA = [];
        }
        valB = [];
        numTwo = false;
        calculated  = false;
        display.textContent = "";

    };

    if(!numTwo){
        if(valA.length >= 10){
            return
        }
        valA.push(pullValue)
    } else {
        if(valB.length >= 10){
            return
        } 
        valB.push(pullValue)
    }

/*updates display to reflect inputs*/
    display.textContent += pullValue
}

function opsManager(event){

/*stops function if error is detectec*/
    if (errorCheck) {
        return
    }
/*allows calculation if there is a second integer*/
    if(numTwo) {
        calculate()
    }
/*stops function if there is only one integer*/
    if (valA.length === 0) {
        return
    }

    if(calculated) {
        display.textContent = valA
        calculated = false
    }
/*switches numTwo flag to true so calculations can happen*/
    numTwo = true

/*stores operator for further calculation*/
    let identifier = event.target
    ops = identifier.getAttribute("data-value")

/*updates display to match*/
    display.textContent += ` ${ops} `


};

function calculate() {
    let result = '';

/*converts valA and valB arrays into floatpoints */
    let num1 = parseFloat(valA.join(''));
    let num2 = parseFloat(valB.join(''));  
/*cancels running of function if error is detected*/
    if(errorCheck) {
        return
    };
/* caculation instructions */    
    if(valB.length === 0){
        result = valB
    } else {
        result = operate(num1, ops, num2)
    };
/*guards against calculating with nothing entered */
    if(valA.length === 0 && ops === '' && valB.length === 0) {
        display.textContent = 0
        return
    };
/*prevents new number from growing past 12 characters */
    if(result.length >= 12) {
        result = result.slice(0, 12) + '...'
    };

/*flag flipped to true to prevent result combining with new number*/    
    calculated = true;
/*updates display and clears variables*/
    display.textContent = result;

    valA = result;
    valB = [];
    ops = '';
    numTwo = false;

};

/*set Calculator back to zero*/
function reset() {
    valA = [];
    valB = [];
    ops = '';
    result = '';
    numTwo = false;
    calculated = false;
    errorCheck = false;
    display.textContent = '';

}
/*removes last character entered */
function removeLast() {
    if(valB.length !== 0){
        valB = valB.pop()
    } else if (ops !== '' && valB.length === 0){
        ops = ops.slice(0, -1)
    } else if (valA.length !== 0 && ops === '' && valB.length === 0){
        valA = valA.pop()
    } 

};








