function getComputerChoice() {
  const random = Math.floor(Math.random() * 3);
  
  return ['rock', 'scissors', 'paper'][random];
}

// This program assumes the user will enter a valid choice
function getHumanChoice() {
  return prompt('Choose \'rock,\' \'paper,\' or \'scissors.\'');
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  const choice = humanChoice.toLowerCase();

  function processWin() {
    humanScore += 1;
    console.log(`You win! ${capitalizeFirstLetter(choice)} beats ${computerChoice}!`);
  }

  function processLoss() {
    computerScore += 1;
    console.log(`You lose! ${capitalizeFirstLetter(computerChoice)} beats ${choice}!`);
  }

  function processTie() {
    console.log(`Tie! You and the computer have both chosen ${choice}!`);
  }

  function capitalizeFirstLetter(word) {
    return word.at(0).toUpperCase().concat(word.slice(1));
  }

  switch (choice) {
    case computerChoice:
      processTie();
      break;
    case 'rock':
      computerChoice === 'scissors' ? processWin() : processLoss();
      break;
    case 'scissors':
      computerChoice === 'paper' ? processWin() : processLoss();
      break;
    case 'paper':
      computerChoice === 'rock' ? processWin() : processLoss();
      break;
  }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);