

//Variable Declarations

const display = document.getElementById("display");

const numberButtons = document.querySelectorAll(".number");
const clearButton = document.querySelector('[data-action="clear"]');
const operatorButtons = document.querySelectorAll('[data-action="operator"]');
console.log(operatorButtons)
const equalsButton = document.querySelector('[data-action="equals"]');
const decimalButton = document.querySelector('[data-action="decimal"]');




let firstValue = null;
let operator = null;
let waitingForSecondValue = false;
let lastOperator = null;
let lastOperand = null;
let justPressedEquals = false;


//number buttons

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
    const value = button.dataset.value;
    
    if (justPressedEquals) {
        display.value = value;
        firstValue = null;
        justPressedEquals = false;
        return;
    }

    if  (waitingForSecondValue) {    
        display.value = value;
        waitingForSecondValue = false;
    }

    else {
    display.value = 
        display.value=== "0" ? value : display.value + value;
    }
  });
});


//clear A/C button

clearButton.addEventListener("click", () => {
    display.value = "0";
    firstValue = null;
    operator = null;
    waitingForSecondValue = false;
});


// Operator Buttons

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        const nextOperator = button.dataset.operator;
        const currentValue = Number(display.value);
    
    if (justPressedEquals) {
        operator = nextOperator;
        waitingForSecondValue = true;
        justPressedEquals = false;
    

        lastOperand = null;
        lastOperator = null;
    }

    if (firstValue === null) {
        firstValue = currentValue;
    }

    else if (operator) {
        const result = calculate(firstValue, currentValue, operator);
        display.value = result;
        firstValue = result;
    }

    operator = nextOperator
    waitingForSecondValue = true;
    });
});


// Calculate Function

function calculate(a, b, operator) {
    if (operator === "+") return a + b;
    if (operator === "-") return a - b;
    if (operator === "*") return a * b;
    if (operator === "/") return b === 0 ? "Error" : a / b;
}

// Sum up button

equalsButton.addEventListener("click", () => {

    let secondValue;

    if (!waitingForSecondValue) {
        secondValue = Number(display.value);
        lastOperand = secondValue;
        lastOperator = operator;
    }

    else {
        secondValue = lastOperand
    }

    if (operator === null) {
        operator = lastOperator;
    }

    if (!operator || firstValue === null) return;

    

    const result = calculate(firstValue, secondValue, operator);

    display.value = result;
    firstValue = result;

    waitingForSecondValue = true;
    justPressedEquals = true;
});

// Decinmal Button

decimalButton.addEventListener("click", () => {
    if (waitingForSecondValue) {
        display.value = "0.";
        waitingForSecondValue = false;
        return;
    }
    if (display.value.includes(".")) return;
    display.value += ".";
});