function convert(type) {
  var inputValue = document.getElementById("value").value;

  var resultBox = document.getElementById("convertResult");
  var noteBox   = document.getElementById("convertNote");

  if (inputValue === "") {
    resultBox.textContent = "--";
    noteBox.textContent   = "Please type a value first.";
    return;
  }

  var value = parseFloat(inputValue);

  if (isNaN(value)) {
    resultBox.textContent = "--";
    noteBox.textContent   = "That is not a number. Please enter a valid number.";
    return;
  }

  var answer;
  var fromUnit;
  var toUnit;

  if (type === "cmToM") {
    answer   = value / 100;
    fromUnit = "cm";
    toUnit   = "m";
  } else if (type === "mToCm") {
    answer   = value * 100;
    fromUnit = "m";
    toUnit   = "cm";
  } else if (type === "mToKm") {
    answer   = value / 1000;
    fromUnit = "m";
    toUnit   = "km";
  } else if (type === "kmToM") {
    answer   = value * 1000;
    fromUnit = "km";
    toUnit   = "m";
  }

  var shown = parseFloat(answer.toFixed(6));

  resultBox.textContent = shown + " " + toUnit;
  noteBox.textContent   = value + " " + fromUnit + " = " + shown + " " + toUnit;
}

function clearConverter() {
  document.getElementById("value").value = "";
  document.getElementById("convertResult").textContent = "--";
  document.getElementById("convertNote").textContent   = "Enter a value and choose a conversion";
  document.getElementById("value").focus();
}