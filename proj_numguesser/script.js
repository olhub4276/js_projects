let minNum = 1;
let maxNum = 100;
let number = Math.floor(Math.random() * (maxNum-minNum)) + minNum;
let guessNumber;

while(true){
    guessNumber = Number(window.prompt(`Guess a number from ${minNum} to ${maxNum}`));

    if(Number.isNaN(guessNumber)){
        window.alert("Plz enter a correct number!");
    }
    else{
        if(Number(guessNumber) > number){
            window.alert("Your number is bigger than the number to guess!");
        }
        else if(Number(guessNumber) < number){
            window.alert("Your number is smaller than the number to guess!");
        }
        else{
            window.alert("You've won!");
            break;
        }
    }
}
