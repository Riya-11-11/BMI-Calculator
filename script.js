let weight = document.querySelector("#weight");
let height = document.querySelector("#height");
let calculateBtn = document.querySelector("#calculateBtn");
let output = document.querySelector("#output");

calculateBtn.addEventListener("click", ()=>{
    let weightVal = parseFloat(weight.value);

    let heightVal = parseFloat(height.value);
    heightVal = (heightVal/100);

    let BMI = weightVal/(heightVal*heightVal);
    BMI = BMI.toFixed(2);

    if (BMI<18.5) {
        output.innerText = `Your BMI is ${BMI}, YOU ARE UNDERWEIGHT`;
    } else if (BMI>=18.5 && BMI<=24.9) {
        output.innerText = `Your BMI is ${BMI}, YOUR WEIGHT IS NORMAL`;
    } else if (BMI>=25 && BMI<=29.9) {
        output.innerText = `Your BMI is ${BMI}, YOU ARE OVERWEIGHT`;
    } else if (BMI>=30) {
        output.innerText = `Your BMI is ${BMI}, YOU ARE OBESE`;
    } else output.innerText =  "Enter proper values";

})
