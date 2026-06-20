function getComputerChoice () {
    // Get random number between 0 & 2 and store in a variable
    let randomNumber = Math.floor(Math.random() * 3);

    // Initialize variable for computer choice
    let computerChoice;

    // If the random number is 0 return "rock", if it is 1 return "paper", otherwise return "scissors"
    if (randomNumber == 0) {
        computerChoice = "rock";
    } else if (randomNumber == 1) {
        computerChoice = "paper";
    } else {
        computerChoice = "scissors";
    }
    return computerChoice;
}

/*     function getHumanChoice () {
    // Initialize variable for human choice
    let humanChoice;

    // Prompt the human for input
    humanChoice = prompt("You're playing Rock Paper Scissors against your computer! What's your choice?");

    // Convert human's choice to lowercase for ease of validation
    humanChoice = humanChoice.toLowerCase();

    return humanChoice;
} */

// Initialize variables to keep track of game score
let humanScore = 0;
let computerScore = 0;

function playRound (event, humanChoice, computerChoice) {
    // if - else block to calculate whether the human or the computer wins
    if (humanChoice == computerChoice) {
        console.log(`You chose: ${humanChoice}, Your computer chose: ${computerChoice}. It's a tie!`);
    } else if (humanChoice == "rock" && computerChoice == "scissors") {
        console.log(`You chose: ${humanChoice}, Your computer chose: ${computerChoice}. You win!`);
        humanScore++;
    } else if (humanChoice == "paper" && computerChoice == "rock") {
        console.log(`You chose: ${humanChoice}, Your computer chose: ${computerChoice}. You win!`);
        humanScore++;
    } else if (humanChoice == "scissors" && computerChoice == "paper") {
        console.log(`You chose: ${humanChoice}, Your computer chose: ${computerChoice}. You win!`);
        humanScore++;
    } else {
        console.log(`You chose: ${humanChoice}, Your computer chose: ${computerChoice}. You Lose!`);
        computerScore++;
    }
}

let humanChoice;

// Initialize selectors for button choices
const rockButton = document.querySelector(".rockBtn");
const paperButton = document.querySelector(".paperBtn");
const scissorsButton = document.querySelector(".scissorsBtn");

rockButton.addEventListener("click", (event) => playRound(event, "rock", getComputerChoice()));
paperButton.addEventListener("click", (event) => playRound(event, "paper", getComputerChoice()));
scissorsButton.addEventListener("click", (event) => playRound(event, "scissors", getComputerChoice()));

// Log the game score to the console
console.log(`Your Score: ${humanScore}`);
console.log(`Computer Score: ${computerScore}`);