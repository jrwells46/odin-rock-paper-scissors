function getComputerChoice() {
  const random = Math.floor(Math.random() * 3);
  
  return ['rock', 'scissors', 'paper'][random];
}

// This program assumes the user will enter a valid choice
function getHumanChoice() {
  return prompt('Choose \'rock,\' \'paper,\' or \'scissors.\'');
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  let ties = 0;

  function playRound(humanChoice, computerChoice) {
    const choice = humanChoice.toLowerCase();

    function processTie() {
      ties += 1;
      console.log(`Tie! You and the computer have both chosen ${choice}!`);
    }

    function processWin() {
      humanScore += 1;
      console.log(`You win! ${capitalizeFirstLetter(choice)} beats ${computerChoice}!`);
    }

    function processLoss() {
      computerScore += 1;
      console.log(`You lose! ${capitalizeFirstLetter(computerChoice)} beats ${choice}!`);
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

  function playMultipleRounds(numberOfRounds) {
    for (i = 0; i < numberOfRounds; i++) {
      playRound(getHumanChoice(), getComputerChoice());
    }
  }

  function declareWinner() {
    const winner = humanScore === computerScore
        ? 'nobody! It\'s a tie!'
        : humanScore > computerScore
            ? 'you!'
            : 'the computer!'

    const winnerDeclaration = `Game over! And the winner is... ${winner}`;
    const finalScore = `Final score:\n  You: ${humanScore}\n  Computer: ${computerScore}\n  Ties: ${ties}`;
    console.log(`${winnerDeclaration}\n\n${finalScore}`);
  }

  playMultipleRounds(5);
  declareWinner();
}

playGame();
