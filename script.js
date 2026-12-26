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
    let humanChoice = prompt(
        "You're playing rock-paper-scissors against the computer in a best of 5!\n" +
        "Press F12 on Windows/Linux or Cmd+Option+C on Mac to see how you're doing.\n" +
        "1 for rock\n2 for paper\n3 for scissors\n" +
        "Anything else will be considered rock!\nEnter your choice:"
    );
    if (!humanChoice) return null;
    const choice = humanChoice.trim().toLowerCase();
    if (choice === "2" || choice === "paper") return "paper";
    if (choice === "3" || choice === "scissors") return "scissors";
    return "rock";
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice = getHumanChoice(), computerChoice = getComputerChoice()) {
        if (!humanChoice) {
            console.log("Game Cancelled!");
            return false;
        }
        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
        } else if (
            (humanChoice === 'rock' && computerChoice === "scissors") ||
            (humanChoice === 'paper' && computerChoice === "rock") ||
            (humanChoice === 'scissors' && computerChoice === "paper")
        ) {
            console.log(`You won this round! Computer picked ${computerChoice}!`);
            humanScore += 1;
        } else {
            console.log(`You lost this round! Computer picked ${computerChoice}!`);
            computerScore += 1;
        }
        return true;
    }

    while (true) {
        if (playRound() === false) break;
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
