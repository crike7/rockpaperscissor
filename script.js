let humanScore = 0
let computerScore = 0

function computerChoice() {
    const random = Math.floor(Math.random() * 3)
    switch (random) {
        case 0:
            return "rock"
        case 1:
            return "paper"
        case 2:
            return "scissor"
    }
}
function humanChoice(choice) {
    let choiceString = prompt("Select your move!");
    choice = choiceString.toUpperCase();
    switch (choice) {
        case "ROCK":
            return "rock";
        case "PAPER":
            return "paper"
        case "SCISSOR":
            return "scissor"
    }
}
function playRound(computerMove, humanMove) {
    if (humanMove == computerMove) {
        console.log("TIE, No one wins the round")
    }
    else if (humanMove == "rock" && computerMove == "scissor") {
        humanScore++;
        console.log("Human wins this round")
    } else if (humanMove == "paper" && computerMove == "rock") {
        humanScore++
        console.log("Human wins this round")
    }
    else if (humanMove == "scissor" && computerMove == "paper") {
        humanScore++;
        console.log("Human wins this round")
    }
    else {
        computerScore++;
        console.log("Computer wins this round")
    }
}
function playGame() {
    for (let i = 0; i < 5; i++) {
        playRound(computerChoice(),humanChoice())
    }
    if(humanScore>computerScore){
        console.log("You win! good job")
    }else if(humanScore<computerScore){
        console.log("You lose!")
    }else{
        console.log("Game draw!")
    }
}
playGame();

