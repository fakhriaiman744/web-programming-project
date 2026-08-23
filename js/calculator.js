function calculate(operation) {
  
  var input1 = document.getElementById("num1").value;
  var input2 = document.getElementById("num2").value;

  var resultBox  = document.getElementById("calcResult");
  var workingBox = document.getElementById("calcWorking");

  if (input1 === "" || input2 === "") {
    resultBox.textContent  = "--";
    workingBox.textContent = "Please fill in numbers.";
    return;
  }

  var num1 = parseFloat(input1);
  var num2 = parseFloat(input2);

  if (isNaN(num1) || isNaN(num2)) {
    resultBox.textContent  = "--";
    workingBox.textContent = "Numbers only";
    return;
  }

  var answer;
  var symbol;

  if (operation === "add") {
    answer = num1 + num2;
    symbol = "+";
  } else if (operation === "subtract") {
    answer = num1 - num2;
    symbol = "-";
  } else if (operation === "multiply") {
    answer = num1 * num2;
    symbol = "x";
  } else if (operation === "divide") {
    if (num2 === 0) {
      resultBox.textContent  = "--";
      workingBox.textContent = "Cannot divide by zero.";
      return;
    }
    answer = num1 / num2;
    symbol = "/";
  }

  var shown = Math.round(answer * 1000000) / 1000000;

  resultBox.textContent  = shown;
  workingBox.textContent = num1 + " " + symbol + " " + num2 + " = " + shown;
}

function clearCalculator() {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("calcResult").textContent  = "0";
  document.getElementById("calcWorking").textContent = "Waiting for input";
  document.getElementById("num1").focus();
}