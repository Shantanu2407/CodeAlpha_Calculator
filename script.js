const currentDisplay = document.getElementById("current-display");
const previousDisplay = document.getElementById("previous-display");

let currentValue = "";
let previousValue = "";
let operation = null;
let resetDisplay = false;

function updateDisplay() {
    currentDisplay.textContent = currentValue || "0";

    if (operation !== null && previousValue !== "") {
        previousDisplay.textContent = `${previousValue} ${operation}`;
    } else {
        previousDisplay.textContent = "";
    }
}

function appendNumber(number) {
    if (currentValue === "Error") clearCalculator();

    if (resetDisplay) {
        currentValue = "";
        resetDisplay = false;
    }

    if (currentValue === "0") {
        currentValue = number;
    } else {
        currentValue += number;
    }

    updateDisplay();
}

function addDecimal() {
    if (currentValue === "Error") clearCalculator();

    if (resetDisplay) {
        currentValue = "";
        resetDisplay = false;
    }

    if (!currentValue.includes(".")) {
        currentValue = currentValue === "" ? "0." : currentValue + ".";
    }

    updateDisplay();
}

function chooseOperation(selectedOperation) {
    if (currentValue === "Error") return;

    if (currentValue === "" && previousValue === "") return;

    if (currentValue === "" && previousValue !== "") {
        operation = selectedOperation;
        updateDisplay();
        return;
    }

    if (previousValue !== "" && operation !== null) {
        calculate();
    }

    previousValue = currentValue;
    operation = selectedOperation;
    resetDisplay = true;
    updateDisplay();
}

function calculate() {
    if (previousValue === "" || currentValue === "" || operation === null) return;

    const firstNumber = parseFloat(previousValue);
    const secondNumber = parseFloat(currentValue);
    let result;

    switch (operation) {
        case "+":
            result = firstNumber + secondNumber;
            break;
        case "−":
            result = firstNumber - secondNumber;
            break;
        case "×":
            result = firstNumber * secondNumber;
            break;
        case "÷":
            if (secondNumber === 0) {
                currentValue = "Error";
                previousValue = "";
                operation = null;
                updateDisplay();
                return;
            }
            result = firstNumber / secondNumber;
            break;
        case "%":
            if (secondNumber === 0) {
                currentValue = "Error";
                previousValue = "";
                operation = null;
                updateDisplay();
                return;
            }
            result = firstNumber % secondNumber;
            break;
        default:
            return;
    }

    result = Math.round((result + Number.EPSILON) * 100000000) / 100000000;

    currentValue = result.toString();
    previousValue = "";
    operation = null;
    resetDisplay = true;
    updateDisplay();
}

function clearCalculator() {
    currentValue = "";
    previousValue = "";
    operation = null;
    resetDisplay = false;
    updateDisplay();
}

function deleteNumber() {
    if (resetDisplay || currentValue === "Error") return;

    currentValue = currentValue.slice(0, -1);
    updateDisplay();
}

document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
        const number = button.dataset.number;
        const selectedOperation = button.dataset.operation;
        const action = button.dataset.action;

        if (number !== undefined) appendNumber(number);
        if (selectedOperation !== undefined) chooseOperation(selectedOperation);
        if (action === "decimal") addDecimal();
        if (action === "calculate") calculate();
        if (action === "clear") clearCalculator();
        if (action === "delete") deleteNumber();
    });
});

document.addEventListener("keydown", event => {
    const key = event.key;

    if (key >= "0" && key <= "9") appendNumber(key);
    else if (key === ".") addDecimal();
    else if (key === "+") chooseOperation("+");
    else if (key === "-") chooseOperation("−");
    else if (key === "*") chooseOperation("×");
    else if (key === "/") {
        event.preventDefault();
        chooseOperation("÷");
    }
    else if (key === "%") chooseOperation("%");
    else if (key === "Enter" || key === "=") calculate();
    else if (key === "Backspace") deleteNumber();
    else if (key === "Escape" || key.toLowerCase() === "c") clearCalculator();
});

updateDisplay();
