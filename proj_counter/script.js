const numberLabelValue = document.getElementById("numberLabel");

document.getElementById("decreaseButton").onclick = function(){
    numberLabelValue.textContent--;
};

document.getElementById("resetButton").onclick = function(){
    numberLabelValue.textContent = 0;
};

document.getElementById("increaseButton").onclick = function(){
    numberLabelValue.textContent++;
};

