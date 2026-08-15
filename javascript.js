function getComputerChoice() {
  const random = Math.floor(Math.random() * 3);
  
  return ['rock', 'scissors', 'paper'][random];
}

function playGame() {
  const ROUNDS_TO_PLAY = 5;

  let humanScore = 0;
  let computerScore = 0;
  let ties = 0;

  function playRound(humanChoice, computerChoice) {
    const choice = humanChoice.toLowerCase();

    function processTie() {
      ties += 1;
      displayResult(`Tie! You and the computer have both chosen ${choice}!`);
    }

    function processWin() {
      humanScore += 1;
      displayResult(`You win! ${capitalizeFirstLetter(choice)} beats ${computerChoice}!`);
    }

    function processLoss() {
      computerScore += 1;
      displayResult(`You lose! ${capitalizeFirstLetter(computerChoice)} beats ${choice}!`);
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

    if (humanScore === ROUNDS_TO_PLAY || computerScore === ROUNDS_TO_PLAY) declareWinner();
  }

  function declareWinner() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => { button.disabled = true });
    displayResult(`Game over! And the winner is... ${humanScore > computerScore ? 'you' : 'the computer'}!`);
  }

  function displayResult(message) {
    const resultsDiv = document.querySelector('#results');
    const result = document.createElement('p');
    result.textContent = `${message} (You: ${humanScore} - Computer: ${computerScore} - Ties: ${ties})`;
    resultsDiv.appendChild(result);
  }

  const body = document.querySelector('.button-container');
  body.addEventListener('click', (e) => {
    playRound(e.target.id, getComputerChoice());
  })
}

playGame();
