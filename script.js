function getComputerChoice() {
    const randomNum = Math.floor(Math.random() * 3);
    if (randomNum == 0) {
        return "rock";
    } else if (randomNum == 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    let humanChoice = prompt("Enter you choice: ");
    
    return humanChoice ? humanChoice.toLowerCase() : null
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice = getHumanChoice(), computerChoice = getComputerChoice()) {
        if (!humanChoice) {
            console.log("Game Cancelled!");
            return;
        }
        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
        } else if (
            (humanChoice === 'rock' && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            console.log(`You won this round! Computer picked ${computerChoice}!`);
            humanScore += 1;
        } else {
            console.log(`You lost this round! Computer picked ${computerChoice}!`);
            computerScore += 1;
        }
    }

    while (humanScore <= 3 && computerScore <= 3) {
        playRound();
        if (humanScore === 3) {
            console.log(`Congratulations! You beat the computer ${humanScore}-${computerScore}!`);
            break;
        } else if (computerScore === 3) {
            console.log(`You lost to the computer ${humanScore}-${computerScore}!`);
            break;
        }
    }
}

playGame();
