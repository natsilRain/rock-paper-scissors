// Get random number between 0 & 2 and store in a variable
let randomNumber = Math.floor(Math.random() * 3);

// Initialize variable for computer choice
let choice;

// Function to generate computer choice
function getComputerChoice () {
    if (randomNumber == 0) {
        choice = "rock";
    } else if (randomNumber == 1) {
        choice = "paper";
    } else {
        choice = "scissors";
    }

    return choice;
}

console.log(getComputerChoice());