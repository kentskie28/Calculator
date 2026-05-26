const display = document.getElementById("display");
const prevCalc = document.getElementById("prevCalc");
const operatorButtons = document.querySelectorAll(".operator");

let currentInput = '';
let previousInput = '';
let selectedOperator = null;
let resetScreen = false;

updateDisplay();
function formatNumber(num){
    if(num.includes('.')) {

        let parts = num.split('.');

        return Number(parts[0]).toLocaleString() + '.' + parts[1]
    }

    return Number(num).toLocaleString();
}
function updateDisplay() {
    display.value = formatNumber(currentInput);
}

function append(number, button) {

    // button animation
    button.classList.add("pressed");

    setTimeout(() => {
        button.classList.remove("pressed");
    }, 100);

    // replace display after operator
    if (currentInput === '' || resetScreen) {

        currentInput = number;
        resetScreen = false;

    } else {

        // prevent multiple decimals
        if (number === '.' && currentInput.includes('.')) {
            return;
        }

        currentInput += number;
    }

    updateDisplay();
}
function clearDisplay() {

    currentInput = '';
    previousInput = '';
    selectedOperator = null;
    resetScreen = false;

    prevCalc.value = '';

    removeHighlights();
    updateDisplay();
}

function convertNum() {

    currentInput = (parseFloat(currentInput) * -1).toString();

    updateDisplay();
}

function chooseOperator(op, button) {

    if (resetScreen) {

        selectedOperator = op;

        removeHighlights();
        button.classList.add("active");

        return;
    }

    if (selectedOperator !== null) {
        calculate();
    }

    previousInput = currentInput;
    selectedOperator = op;

    resetScreen = true;

    currentInput = '';

    updateDisplay();

    removeHighlights();
    button.classList.add("active");
}

function calculate() {

    let prev = parseFloat(previousInput);
    let current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    let result;

    switch(selectedOperator) {

        case '+':
            result = prev + current;
            break;

        case '-':
            result = prev - current;
            break;

        case 'X':
            result = prev * current;
            break;

        case '/':
            result = prev / current;
            break;

        case '%':
            result = prev % current;
            break;

        default:
            return;
    }

    prevCalc.value = `${formatNumber(previousInput)} ${selectedOperator} ${formatNumber(currentInput)}`;
    
    currentInput = result.toString();

    selectedOperator = null;
    resetScreen = false;

    removeHighlights();
    updateDisplay();
}

function removeHighlights() {

    operatorButtons.forEach(button => {
        button.classList.remove("active");
    });
}