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

function getHumanChoice () {
    // Initialize variable for human choice
    let humanChoice;

    // Prompt the human for input
    humanChoice = prompt("You're playing Rock Paper Scissors against your browser! What is your choice?");

    // Convert human's choice to lowercase for ease of validation
    humanChoice = humanChoice.toLowerCase();

    return humanChoice;
}

console.log(getHumanChoice());