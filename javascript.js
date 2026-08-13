function getComputerChoice() {
  const random = Math.floor(Math.random() * 3);
  
  return ['rock', 'paper', 'scissors'][random];
}

for (i = 0; i < 10; i++) {
  console.log(getComputerChoice());
}