var TAX_BANDS = [
  { upTo:     5000, rate: 0.00 },
  { upTo:    20000, rate: 0.01 },
  { upTo:    35000, rate: 0.03 },
  { upTo:    50000, rate: 0.06 },
  { upTo:    70000, rate: 0.11 },
  { upTo:   100000, rate: 0.19 },
  { upTo:   400000, rate: 0.25 },
  { upTo:   600000, rate: 0.26 },
  { upTo:  2000000, rate: 0.28 },
  { upTo: Infinity, rate: 0.30 }
];

function formatRM(value) {
  var fixed = value.toFixed(2);
  var parts = fixed.split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return "RM " + parts[0] + "." + parts[1];
}

function calculateTax() {
  var incomeInput = document.getElementById("income").value;

  var resultBox    = document.getElementById("taxResult");
  var summaryBox   = document.getElementById("taxSummary");
  var breakdownBox = document.getElementById("taxBreakdown");

  if (incomeInput === "") {
    resultBox.textContent  = "--";
    summaryBox.textContent = "Please enter your chargeable income.";
    breakdownBox.innerHTML = "";
    return;
  }

  var income = parseFloat(incomeInput);

  if (isNaN(income) || income < 0) {
    resultBox.textContent  = "--";
    summaryBox.textContent = "Income must be zero or more.";
    breakdownBox.innerHTML = "";
    return;
  }

  var totalTax  = 0;
  var lowerEdge = 0;
  var rows      = "";

  for (var i = 0; i < TAX_BANDS.length; i++) {
    var band = TAX_BANDS[i];

    if (income <= lowerEdge) {
      break;
    }

    var upperEdge  = Math.min(income, band.upTo);
    var amountHere = upperEdge - lowerEdge;
    var taxHere    = amountHere * band.rate;

    totalTax = totalTax + taxHere;

    var bandLabel = (band.upTo === Infinity)
      ? "Above " + lowerEdge.toLocaleString()
      : lowerEdge.toLocaleString() + " - " + band.upTo.toLocaleString();

    rows = rows +
      "<tr><th>" + bandLabel + "</th>" +
      "<td>" + (band.rate * 100) + "%</td>" +
      "<td>" + formatRM(taxHere) + "</td></tr>";

    lowerEdge = band.upTo;
  }

  var effectiveRate = (income > 0) ? (totalTax / income) * 100 : 0;

  resultBox.textContent = formatRM(totalTax);
  summaryBox.textContent = "On " + formatRM(income) +
    " chargeable income  |  effective rate " + effectiveRate.toFixed(2) + "%";

  breakdownBox.innerHTML =
    "<p class='eyebrow'>Breakdown by band</p>" +
    "<table class='data'>" + rows +
    "<tr><th>Total</th><td></td><td>" + formatRM(totalTax) + "</td></tr>" +
    "</table>";
}

function clearTax() {
  document.getElementById("income").value = "";
  document.getElementById("taxResult").textContent  = "RM 0.00";
  document.getElementById("taxSummary").textContent = "Enter your annual chargeable income";
  document.getElementById("taxBreakdown").innerHTML = "";
  document.getElementById("income").focus();
}