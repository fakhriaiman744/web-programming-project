function checkBMI() {
  var weightInput = document.getElementById("weight").value;
  var heightInput = document.getElementById("height").value;

  var resultBox   = document.getElementById("bmiResult");
  var categoryBox = document.getElementById("bmiCategory");

  
  resultBox.className = "readout";

  if (weightInput === "" || heightInput === "") {
    resultBox.textContent   = "--";
    categoryBox.textContent = "Please enter both weight and height.";
    return;
  }

  var weight   = parseFloat(weightInput);
  var heightCm = parseFloat(heightInput);

  if (isNaN(weight) || isNaN(heightCm) || weight <= 0 || heightCm <= 0) {
    resultBox.textContent   = "--";
    categoryBox.textContent = "Weight and height must be greater than zero.";
    return;
  }

  var heightM = heightCm / 100;
  var bmi = weight / (heightM * heightM);

  var bmiRounded = Math.round(bmi * 10) / 10;

  var category;
  var colourClass;

  if (bmi < 18.5) {
    category    = "Underweight";
    colourClass = "status-warn";
  } else if (bmi < 25) {
    category    = "Normal weight";
    colourClass = "status-good";
  } else if (bmi < 30) {
    category    = "Overweight";
    colourClass = "status-warn";
  } else {
    category    = "Obese";
    colourClass = "status-alert";
  }

  resultBox.textContent   = bmiRounded;
  resultBox.className     = "readout " + colourClass;
  categoryBox.textContent = category + "  |  " + weight + " kg, " + heightCm + " cm";
}

function clearBMI() {
  document.getElementById("weight").value = "";
  document.getElementById("height").value = "";

  var resultBox = document.getElementById("bmiResult");
  resultBox.textContent = "--";
  resultBox.className   = "readout";

  document.getElementById("bmiCategory").textContent = "Enter your weight and height";
  document.getElementById("weight").focus();
}