const calculateBtn = document.getElementById("calculateBtn");
const resultDiv = document.getElementById("result");

let history = [];

calculateBtn.addEventListener("click", function () {

  const age = Number(document.getElementById("age").value);
  const gender = document.getElementById("gender").value;
  const height = Number(document.getElementById("height").value);
  const weight = Number(document.getElementById("weight").value);

  if (age <= 0 || height <= 0 || weight <= 0 || gender === "") {
    resultDiv.innerHTML = "❌ Please enter valid information.";
    return;
  }

  const heightMeter = height / 100;
  const bmi = (weight / (heightMeter * heightMeter)).toFixed(1);

  let status = "";
  if (bmi < 18.5) status = "Underweight";
  else if (bmi < 25) status = "Normal weight";
  else if (bmi < 30) status = "Overweight";
  else status = "Obese";

  let calories;
  if (gender === "male") {
    calories = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    calories = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  const data = {
    age,
    gender,
    bmi,
    status,
    calories: Math.round(calories)
  };

  history.push(data);

  resultDiv.innerHTML = `
    ✅ BMI: ${bmi} <br>
    📊 Status: ${status} <br>
    🔥 Daily Calories: ${Math.round(calories)}
  `;
});