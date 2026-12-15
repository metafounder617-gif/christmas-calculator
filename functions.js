import { add, subtract, multiply, divide, percent } from "./math.js";

export function startCalculator() {
  const result = document.getElementById("result");
  const history = document.getElementById("history");
  const numberButtons = document.querySelectorAll("[data-number]");
  const operationButtons = document.querySelectorAll("[data-operation]");

  let currentNumber = "0";
  let firstNumber = null;
  let operation = "";
  let resetScreen = false;
  let lastOperation = "";
  let lastNumber = null;

  function showResult() {
    result.textContent = currentNumber;
  }

  function addNumber(number) {
    if (resetScreen || currentNumber === "Ошибка") {
      currentNumber = number;
      resetScreen = false;
    } else if (currentNumber === "0") {
      currentNumber = number;
    } else if (currentNumber.replace("-", "").replace(".", "").length < 14) {
      currentNumber += number;
    }

    showResult();
  }

  function chooseOperation(symbol) {
    if (symbol === "%") {
      currentNumber = String(percent(Number(currentNumber)));
      resetScreen = false;
      showResult();
      return;
    }

    if (operation && !resetScreen) {
      calculate();
    }

    firstNumber = Number(currentNumber);
    operation = symbol;
    resetScreen = true;
    lastOperation = "";
    lastNumber = null;
    history.textContent = currentNumber + " " + symbol;
  }

  function calculate() {
    if (operation === "" || firstNumber === null) {
      if (lastOperation === "" || lastNumber === null) {
        return;
      }

      firstNumber = Number(currentNumber);
      operation = lastOperation;
      currentNumber = String(lastNumber);
    }

    const secondNumber = Number(currentNumber);
    let answer = 0;

    if (operation === "+") {
      answer = add(firstNumber, secondNumber);
    } else if (operation === "-") {
      answer = subtract(firstNumber, secondNumber);
    } else if (operation === "*") {
      answer = multiply(firstNumber, secondNumber);
    } else if (operation === "/") {
      answer = divide(firstNumber, secondNumber);

      if (answer === null) {
        currentNumber = "Ошибка";
        history.textContent = "На ноль делить нельзя";
        firstNumber = null;
        operation = "";
        resetScreen = true;
        showResult();
        return;
      }
    }

    history.textContent = firstNumber + " " + operation + " " + secondNumber + " =";
    lastOperation = operation;
    lastNumber = secondNumber;
    currentNumber = String(Number(answer.toPrecision(10)));
    firstNumber = null;
    operation = "";
    resetScreen = true;
    showResult();
  }

  function clearCalculator() {
    currentNumber = "0";
    firstNumber = null;
    operation = "";
    resetScreen = false;
    lastOperation = "";
    lastNumber = null;
    history.textContent = "";
    showResult();
  }

  function deleteNumber() {
    if (resetScreen || currentNumber === "Ошибка") {
      return;
    }

    currentNumber = currentNumber.slice(0, -1);

    if (currentNumber === "" || currentNumber === "-") {
      currentNumber = "0";
    }

    showResult();
  }

  function addDot() {
    if (resetScreen || currentNumber === "Ошибка") {
      currentNumber = "0";
      resetScreen = false;
    }

    if (!currentNumber.includes(".")) {
      currentNumber += ".";
    }

    showResult();
  }

  numberButtons.forEach((button) => {
    button.addEventListener("click", () => {
      addNumber(button.dataset.number);
    });
  });

  operationButtons.forEach((button) => {
    button.addEventListener("click", () => {
      chooseOperation(button.dataset.operation);
    });
  });

  document.getElementById("equal").addEventListener("click", calculate);
  document.getElementById("clear").addEventListener("click", clearCalculator);
  document.getElementById("delete").addEventListener("click", deleteNumber);
  document.getElementById("dot").addEventListener("click", addDot);

  document.addEventListener("keydown", (event) => {
    if (/^[0-9]$/.test(event.key)) {
      addNumber(event.key);
    } else if (["+", "-", "*", "/"].includes(event.key)) {
      chooseOperation(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
      calculate();
    } else if (event.key === "Backspace") {
      deleteNumber();
    } else if (event.key === "Escape") {
      clearCalculator();
    } else if (event.key === ".") {
      addDot();
    } else if (event.key === "%") {
      chooseOperation("%");
    }
  });
}
