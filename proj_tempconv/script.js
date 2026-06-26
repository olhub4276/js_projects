const tempInput = document.getElementById("tempInput");
const cfInput = document.getElementById("cfInput");
const fcInput = document.getElementById("fcInput");
const submitBtn = document.getElementById("submitBtn");
const tempP = document.getElementById("tempP");

submitBtn.onclick = function(){
    let temp = Number(tempInput.value);

    if(cfInput.checked){
        tempP.textContent = `${(temp * 9/5) + 32}°F`;
    }
    else if(fcInput.checked){
        tempP.textContent = `${5/9*(temp - 32)}°C`;
    }
};