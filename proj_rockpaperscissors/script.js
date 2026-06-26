const result = document.getElementById("result");
const playerChoiceP = document.getElementById("playerChoice");
const computerChoiceP = document.getElementById("computerChoice");
const pScoreSpan = document.getElementById("pScoreSpan");
const cScoreSpan = document.getElementById("cScoreSpan");

let numberOfWins = 0;
let numberOfLoses = 0;

function checkResult(playerChoice){
    const computerChoice = getComputerChoice();

    playerChoiceP.textContent = `Player: ${playerChoice}`;
    computerChoiceP.textContent = `Computer: ${computerChoice}`;

    if (playerChoice == computerChoice){
        result.textContent = "It's a draw!";
        result.classList.add("blackText");
        result.classList.remove("greenText", "redText");
    }
    else{
        switch (playerChoice){
            case "rock":
                if (computerChoice === "paper"){
                    result.textContent = "You lost!";
                    result.classList.add("redText");
                    result.classList.remove("greenText", "blackText");
                    numberOfLoses++;
                }
                else{
                    result.textContent = "You won!";
                    result.classList.add("greenText");
                    result.classList.remove("redText", "blackText");
                    numberOfWins++;
                }

                break;
            case "paper":
                if (computerChoice === "scissors"){
                    result.textContent = "You lost!";
                    result.classList.add("redText");
                    result.classList.remove("greenText", "blackText");
                    numberOfLoses++;
                }
                else{
                    result.textContent = "You won!";
                    result.classList.add("greenText");
                    result.classList.remove("redText", "blackText");
                    numberOfWins++;
                }

                break;
            case "scissors":
                if (computerChoice === "rock"){
                    result.textContent = "You lost!";
                    result.classList.add("redText");
                    result.classList.remove("greenText", "blackText");
                    numberOfLoses++;
                }
                else
                {
                    result.textContent = "You won!";
                    result.classList.add("greenText");
                    result.classList.remove("redText", "blackText");
                    numberOfWins++;
                }
                break;
        }

        pScoreSpan.textContent = numberOfWins;
        cScoreSpan.textContent = numberOfLoses;
    }
}

function getComputerChoice(){
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

// function checkResult(playerChoice) {
//     const computerChoice = getComputerChoice();

//     playerChoiceP.textContent = `Player: ${playerChoice}`;
//     computerChoiceP.textContent = `Computer: ${computerChoice}`;

//     if (playerChoice === computerChoice) {
//         result.textContent = "It's a draw!";
//         return; // Stop the function early for draws
//     }

//     // Map out the winning condition for the player
//     const winningMoves = {
//         rock: "scissors",  // Rock beats scissors
//         paper: "rock",     // Paper beats rock
//         scissors: "paper"  // Scissors beats paper
//     };

//     if (winningMoves[playerChoice] === computerChoice) {
//         result.textContent = "You won!";
//         numberOfWins++;
//         pScoreSpan.textContent = numberOfWins;
//     } else {
//         result.textContent = "You lost!";
//         numberOfLoses++;
//         cScoreSpan.textContent = numberOfLoses;
//     }
// }