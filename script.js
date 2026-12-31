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

function logResults(roundResult) {
    const res = document.createElement("li");
    res.textContent = roundResult;
    results.appendChild(res);
}

function clearResults() {
    results.replaceChildren();
}

function renderScore() {
    scoreDisplay.textContent = `You: ${humanScore} | Computer: ${computerScore}`;
}

function resetGame() {
    humanScore = 0;
    computerScore = 0;
    clearResults();
    renderScore();
    dialog.close();
}

function showWinner(message) {
    dialogText.textContent = message;
    dialog.showModal();
}


let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    if (!humanChoice) {
        logResults("Game Cancelled!");

        return false;
    }
    if (humanChoice === computerChoice) {
        logResults("It's a tie!");

    } else if (
        (humanChoice === 'rock' && computerChoice === "scissors") ||
        (humanChoice === 'paper' && computerChoice === "rock") ||
        (humanChoice === 'scissors' && computerChoice === "paper")
    ) {
        logResults(`You won this round! Computer picked ${computerChoice}!`);
        humanScore += 1;
    } else {
        logResults(`You lost this round! Computer picked ${computerChoice}!`);
        computerScore += 1;
    }
    if (humanScore == 5) {
        const finalScore = `${humanScore}-${computerScore}`;
        showWinner(`You win! Final score: ${finalScore}`);
        computerScore = 0;
        humanScore = 0;
    } else if (computerScore == 5) {
        const finalScore = `${humanScore}-${computerScore}`;
        showWinner(`Computer wins! Final score: ${finalScore}`);
        computerScore = 0;
        humanScore = 0;
    }
    renderScore();
    
}

function handleChoice(choice) {
    playRound(choice, getComputerChoice());
}

const body = document.querySelector("body");

const rock = document.createElement("button");
rock.textContent = "Rock";
body.appendChild(rock);
rock.addEventListener("click", () => handleChoice("rock"));

const paper = document.createElement("button");
paper.textContent = "Paper";
body.appendChild(paper);
paper.addEventListener("click", () => handleChoice("paper"));


const scissors = document.createElement("button");
scissors.textContent = "Scissors";
body.appendChild(scissors);
scissors.addEventListener("click", () => handleChoice("scissors"));

const results = document.createElement("ol");
body.appendChild(results);

const scoreDisplay = document.createElement("p");
body.insertBefore(scoreDisplay, results);

const dialog = document.createElement("dialog");
const dialogText = document.createElement("p");
const playAgainBtn = document.createElement("button");
playAgainBtn.textContent = "Play Again";
dialog.append(dialogText, playAgainBtn);
body.appendChild(dialog);

dialog.addEventListener("cancel", resetGame);

playAgainBtn.addEventListener("click", resetGame);


