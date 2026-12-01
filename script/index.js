function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}


function operate(operator, a, b) {
    if (operator === "+") {
        return add(a, b);
    } else if (operator === "-") {
        return subtract(a, b);
    } else if (operator === "*") {
        return multiply(a, b);
    } else if (operator === "/") {
        return divide(a, b);
    }
}


const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".buttons button");


let firstNumber = null;
let operator = "";
let shouldResetDisplay = false;


buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        const value = button.textContent;

        if (/^\d$/.test(value)) {
            if (display.textContent === "0" ||
                shouldResetDisplay ||
                display.textContent === "Error") {

                display.textContent = value;
                shouldResetDisplay = false;

            } else {
                display.textContent += value;
            }
        }

        else if (value === ".") {
            if (shouldResetDisplay || display.textContent === "Error") {
                display.textContent = "0.";
                shouldResetDisplay = false;

            } else if (!display.textContent.includes(".")) {
                display.textContent += ".";
            }
        }

        else if (value === "+/-") {
            if (display.textContent !== "Error") {
                display.textContent = Number(display.textContent) * -1;
            }
        }

        else if (value === "%") {
            if (display.textContent !== "Error") {
                display.textContent = Number(display.textContent) / 100;
            }
        }

    
        else if (["+", "-", "*", "/"].includes(value)) {

            if (operator !== "" && !shouldResetDisplay) {
                const secondNumber = Number(display.textContent);

                const result = operate(
                    operator,
                    firstNumber,
                    secondNumber
                );

                display.textContent = result;
                firstNumber = result;

            } else {
                firstNumber = Number(display.textContent);
            }

            operator = value;
            shouldResetDisplay = true;
        }

        else if (value === "=") {
            if (operator !== "" && firstNumber !== null) {
                const secondNumber = Number(display.textContent);

                if (operator === "/" && secondNumber === 0) {
                    display.textContent = "Error";
                } else {
                    const result = operate(
                        operator,
                        firstNumber,
                        secondNumber
                    );
              
                    display.textContent = Number(result.toFixed(10));
                }
                firstNumber = null;
                operator = "";
                shouldResetDisplay = true;
            }
        }
        
        else if (value === "AC") {
            display.textContent = "0";
            firstNumber = null;
            operator = "";
            shouldResetDisplay = false;
        }
    });
});