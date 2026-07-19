let heightEl = document.getElementById("height-el");
let weightEl = document.getElementById("weight-el");

let result = document.getElementById("result");

let convertBtn = document.getElementById("convert-btn");

const heightResult = document.getElementById("height-result");
const weightResult = document.getElementById("weight-result");

let errorHeight = document.getElementById("error-height");
let errorWeight = document.getElementById("error-height");

let resetBtn = document.getElementById ("reset-btn")

let weightMessage = document.getElementById("weightMessage")

function convertBMI() {
  heightResult.value = heightEl.value;
  weightResult.value = weightEl.value;
  var finalResult =
    weightEl.value / ((heightEl.value / 100) * (heightEl.value / 100));
  //Rounds the final result to 1 decimal place
  finalResult = finalResult.toFixed(1);
  console.log(finalResult);
  result.value = finalResult;

  if (finalResult < 18.5) {
    console.log("You are underweight!");

    weightMessage.innerHTML = `<p>You are underweight! : </p>`;

  } else if (finalResult >= 18.5 && finalResult <= 24.9) {

    console.log("Your weight is normal and healthy");

    weightMessage.innerHTML = `<p>Your weight is normal and healthy! : </p>`;

  } else if (finalResult >= 25.0 && finalResult <= 29.9) {

    console.log("You are overweight");

    weightMessage.innerHTML = `<p>Your weight is overweight! : </p>

   
    
    `;
  } else if (finalResult >= 30) {

    console.log("You are obese");

    weightMessage.innerHTML = `<p>God I am fat!</p>
    
    `;
  }
}

// JavaScript validaation for the user to input NUMBERS only
heightEl.onkeydown = (event) => {
  if(isNaN(event.key) && event.key !== 'Backspace') {
    event.preventDefault()
    alert("Hello! Please enter a valid number!")
  }
}

weightEl.onkeydown = (event) => {
  if(isNaN(event.key) && event.key !== 'Backspace') {
    event.preventDefault()
    alert("Hello! Please enter a valid number!")
  }
}

convertBtn.addEventListener("click", function () {
  let errorHeightText = "ERROR!"
  let errorWeightText = "ERROR!"
  if (weightEl.value === "" || isNaN(weightEl.value)) {
    errorWeight.innerHTML = `Please put in a proper weight! <span>${errorHeightText}</span>`; 
    alert("Please enter a proper height!")
  } else if (heightEl.value === "" || isNaN(heightEl.value)) {
    errorHeight.innerHTML = `Please put in a proper height! <span>${errorWeightText}</span>`
    alert("Please enter a proper weight!");
  } else {
    convertBMI();
  }
});

//This is the reset button addEventListener
resetBtn.addEventListener("click", function() {
  heightResult.value = ""
  weightResult.value = ""
  result.value = ""
  errorHeight.innerHTML = ""
  errorWeight.innerHTML = ""
  heightEl.value = ""
  weightEl.value = ""
})