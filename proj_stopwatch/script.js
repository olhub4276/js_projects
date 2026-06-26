const display = document.getElementById("display");
let isRunning = false;
let timer = null;
let startTime = 0;
let elapsedTime = 0;


function start(){
    if (!isRunning){
        startTime = Date.now() - elapsedTime;
        timer = setInterval(update, 10);
        isRunning = true;
    }

}

function pause(){
    if(isRunning){
        clearInterval(timer);
        elapsedTime = Date.now() - startTime;
        isRunning = false;
    }
}

function reset(){
    clearInterval(timer);
    display.textContent = "00:00:00:00";
    startTime = 0;
    elapsedTime = 0;
    isRunning = false;
}

function update(){
    const currentTIme = Date.now();
    elapsedTime = currentTIme - startTime;

    let hours = Math.floor(elapsedTime / (1000 * 60 * 60)).toString().padStart(2, '0');
    let minutes = Math.floor(elapsedTime / (1000 * 60) % 60).toString().padStart(2, '0');
    let seconds = Math.floor(elapsedTime / 1000 % 60).toString().padStart(2, '0');
    let miliseconds = Math.floor(elapsedTime % 1000).toString().padStart(3, '0');

    display.textContent = `${hours}:${minutes}:${seconds}:${miliseconds}`;
}