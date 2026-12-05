let firstNumber = "";
let secondNumber = "";
let operator = "";
let resultShown = false;

let screen = document.getElementById("screen");
let expression = document.getElementById("expression");

// returns the sign to show on screen
function getSymbol(op) {
  switch (op) {
    case "+": return "+";
    case "-": return "−";
    case "*": return "×";
    case "/": return "÷";
  }
  return "";
}

// shows the current values on the screen
function updateScreen() {
  screen.classList.remove("error");

  if (operator == "") {
    screen.value = firstNumber == "" ? "0" : firstNumber;
    expression.innerText = "";
  } else {
    screen.value = secondNumber == "" ? firstNumber : secondNumber;
    expression.innerText = firstNumber + " " + getSymbol(operator);
  }
}

function showError(message) {
  firstNumber = "";
  secondNumber = "";
  operator = "";
  screen.value = message;
  screen.classList.add("error");
  expression.innerText = "";
}

function pressNumber(num) {
  if (resultShown || screen.classList.contains("error")) {
    allClear();
  }

  if (operator == "") {
    if (firstNumber.length >= 12) return;
    firstNumber = (firstNumber == "0") ? num : firstNumber + num;
  } else {
    if (secondNumber.length >= 12) return;
    secondNumber = (secondNumber == "0") ? num : secondNumber + num;
  }
  updateScreen();
}

function pressDecimal() {
  if (resultShown || screen.classList.contains("error")) {
    allClear();
  }

  // only one decimal point allowed in a number
  if (operator == "") {
    if (firstNumber.includes(".")) return;
    firstNumber = (firstNumber == "") ? "0." : firstNumber + ".";
  } else {
    if (secondNumber.includes(".")) return;
    secondNumber = (secondNumber == "") ? "0." : secondNumber + ".";
  }
  updateScreen();
}

function pressOperator(op) {
  if (screen.classList.contains("error")) return;

  if (firstNumber == "") {
    firstNumber = "0";
  }

  // if both numbers are there, first solve them (5 + 3 x ...)
  if (secondNumber != "") {
    if (!calculate()) return;
  }

  operator = op;
  resultShown = false;
  updateScreen();
}

function calculate() {
  if (operator == "" || secondNumber == "") {
    return false;
  }

  let a = parseFloat(firstNumber);
  let b = parseFloat(secondNumber);
  let answer;

  if (operator == "+") {
    answer = a + b;
  } else if (operator == "-") {
    answer = a - b;
  } else if (operator == "*") {
    answer = a * b;
  } else if (operator == "/") {
    if (b == 0) {
      showError("Can't divide by 0");
      return false;
    }
    answer = a / b;
  }

  answer = parseFloat(answer.toFixed(10)); // removes extra decimals like 0.30000000000000004

  if (!isFinite(answer)) {
    showError("Error");
    return false;
  }

  expression.innerText = firstNumber + " " + getSymbol(operator) + " " + secondNumber + " =";
  firstNumber = String(answer);
  secondNumber = "";
  operator = "";
  return true;
}

function pressEquals() {
  if (calculate()) {
    screen.value = firstNumber;
    resultShown = true;
  }
}

function percentage() {
  if (screen.classList.contains("error")) return;

  if (operator == "") {
    if (firstNumber == "") return;
    firstNumber = String(parseFloat((parseFloat(firstNumber) / 100).toFixed(10)));
  } else {
    if (secondNumber == "") return;
    let value;
    // 500 + 10% = 500 + 50
    if (operator == "+" || operator == "-") {
      value = parseFloat(firstNumber) * parseFloat(secondNumber) / 100;
    } else {
      value = parseFloat(secondNumber) / 100;
    }
    secondNumber = String(parseFloat(value.toFixed(10)));
  }
  updateScreen();
}

// C - clears the number which is being typed
function clearEntry() {
  if (screen.classList.contains("error") || resultShown) {
    allClear();
    return;
  }
  if (operator == "") {
    firstNumber = "";
  } else {
    secondNumber = "";
  }
  updateScreen();
}

// AC - clears everything
function allClear() {
  firstNumber = "";
  secondNumber = "";
  operator = "";
  resultShown = false;
  updateScreen();
}

// keyboard support
document.addEventListener("keydown", function (event) {
  let key = event.key;

  if (key >= "0" && key <= "9") {
    pressNumber(key);
  } else {
    switch (key) {
      case ".": pressDecimal(); break;
      case "+":
      case "-":
      case "*":
      case "/": pressOperator(key); break;
      case "%": percentage(); break;
      case "Enter":
      case "=":
        event.preventDefault();
        pressEquals();
        break;
      case "Backspace": clearEntry(); break;
      case "Escape": allClear(); break;
    }
  }
});
