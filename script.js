// Get all the button from HTML
const container = document.querySelector("#container");
const listButtons = document.querySelectorAll(".buttons");
const listResult = document.querySelector(".results")


let getComputerChoice = () => {
    let computer = ["Rock", "Paper", "Scissor"];
    const computerHands = computer[Math.floor(Math.random() * computer.length)];
    return computerHands;

}

// Scoring
// Create two variables named "humanScore" and "computerScore"
let rounds = 0;
let humanScore = 0;
let computerScore = 0;

// PLAY TIME
function playRound(humanChoice){  
    const computerChoice = getComputerChoice();

    const listContainer = document.createElement("ul");
    listContainer.classList.add("list-container");
    const round = document.createElement("li");
    const result = document.createElement("li");
    const score = document.createElement("li");
    const scoreHuman = document.createElement("span");
    const scoreComputer = document.createElement("span");
    score.appendChild(scoreHuman);
    score.appendChild(scoreComputer);


    // If Human and Computer both selected same hands
    if (humanChoice === computerChoice){
        listContainer.classList.add("draw");
        rounds++;
        round.textContent = "Round " + rounds;
        result.textContent = `It's a Draw! | Human: ${humanChoice} | Computer: ${computerChoice}`
        scoreHuman.textContent = `Human: ${humanScore}`;
        scoreComputer.textContent = `Computer: ${computerScore}`;

    }

    // If Computer beats Human
    else if (humanChoice === "Rock" && computerChoice === "Paper"
        || humanChoice === "Paper" && computerChoice === "Scissor" 
        || humanChoice === "Scissor" && computerChoice === "Rock") {
        
        listContainer.classList.add("lose");
        rounds++;
        round.textContent = "Round " + rounds;
        result.textContent = `You Lose! | Human: ${humanChoice} | Computer: ${computerChoice}`;
        computerScore++;  
        scoreHuman.textContent = `Human: ${humanScore}`;
        scoreComputer.textContent = `Computer: ${computerScore}`;

    }  
    // If Human beats Computer
    else {
        listContainer.classList.add("win");
        rounds++;
        round.textContent = "Round " + rounds;
        result.textContent = `You Win! | Human: ${humanChoice} | Computer: ${computerChoice}`;
        humanScore++; 
        scoreHuman.textContent = `Human: ${humanScore}`;
        scoreComputer.textContent = `Computer: ${computerScore}`;

    }

    
    // Reset game
    let resetGame = () => {
        if (confirm("You want to play again?")) {
            //document.getElementsByClassName('list-container').textContent = ''
            location.reload();
        }
        else{
            alert("Thank you for playing!");
            //document.getElementsByClassName('list-container').textContent = ''
            location.reload();
        }
    }

    //Scoring
    if(humanScore === 5 && computerScore === 5) {
        result.textContent = `Final Result: You Win! | Human: ${humanChoice} | Computer: ${computerChoice}`;
        scoreHuman.textContent = `Human: ${humanScore}`;
        scoreComputer.textContent = `Computer: ${computerScore}`;

        setTimeout(() => {
            resetGame();
        }, 50);
    }
    else if (humanScore === 5) {
        result.textContent = `Final Result: You Win! | Human: ${humanChoice} | Computer: ${computerChoice}`;
        scoreHuman.textContent = `Human: ${humanScore}`;
        scoreComputer.textContent = `Computer: ${computerScore}`;

        setTimeout(() => {
            resetGame();
        }, 50);
    }
    else if (computerScore === 5) {
        result.textContent = `Final Result: You Win! | Human: ${humanChoice} | Computer: ${computerChoice}`;
        scoreHuman.textContent = `Human: ${humanScore}`;
        scoreComputer.textContent = `Computer: ${computerScore}`;

        setTimeout(() => {
            resetGame();
        }, 50);
    }

    /* 
    //Round 10 only
    if(rounds === 10 && humanScore > computerScore) {
        result.textContent = `Final Result: You Win! | Human: ${humanChoice} | Computer: ${computerChoice}`;
        scoreHuman.textContent = `Human: ${humanScore}`;
        scoreComputer.textContent = `Computer: ${computerScore}`;

        setTimeout(() => {
            resetGame();
        }, 50);
    }
    else if (rounds === 10 && humanScore < computerScore) {
        result.textContent = `Final Result: You Lose! | Human: ${humanChoice} | Computer: ${computerChoice}`;
        scoreHuman.textContent = `Human: ${humanScore}`;
        scoreComputer.textContent = `Computer: ${computerScore}`;

        setTimeout(() => {
            resetGame();
        }, 50);
    }
    else if (rounds === 10 && humanScore === computerScore) {
        result.textContent = `Final Result: You Lose! | Human: ${humanChoice} | Computer: ${computerChoice}`;
        scoreHuman.textContent = `Human: ${humanScore}`;
        scoreComputer.textContent = `Computer: ${computerScore}`;

        setTimeout(() => {
            resetGame();
        }, 50);
    } */
    
    listResult.innerHTML = "";
    listResult.appendChild(listContainer);
    listContainer.appendChild(round);
    listContainer.appendChild(result);
    listContainer.appendChild(score);
}

let playerSelection = () => {
    listButtons.forEach(buttons => {
        buttons.addEventListener('click', (event) => {
            const humanChoice = event.target.id;
            if (!humanChoice) return;
            playRound(humanChoice);
        });
    })
}
console.log(container);
playerSelection();