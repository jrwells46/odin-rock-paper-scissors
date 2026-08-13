function getComputerChoice() {
  const random = Math.floor(Math.random() * 3);
  
  return ['rock', 'paper', 'scissors'][random];
}

// This program assumes the user will enter a valid choice
function getHumanChoice() {
  return prompt('Choose \'rock,\' \'paper,\' or \'scissors.\'');
}

console.log(getHumanChoice());