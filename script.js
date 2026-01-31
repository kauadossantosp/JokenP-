const result = document.getElementById("result");
const statusText = document.getElementById("status");
const buttonsDiv = document.getElementById("buttons");

const myScoreSpan = document.getElementById("myScore");
const yourScoreSpan = document.getElementById("yourScore");

const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

const winSound = document.getElementById("winSound");
const loseSound = document.getElementById("loseSound");
const tieSound = document.getElementById("tieSound");

let myScore = 0;
let yourScore = 0;
let gameStarted = false;

// Estado inicial
resetBtn.classList.add("hidden");

function startGame() {
    gameStarted = true;
    myScore = 0;
    yourScore = 0;

    myScoreSpan.innerHTML = 0;
    yourScoreSpan.innerHTML = 0;

    statusText.innerHTML = "Escolha Pedra, Papel ou Tesoura";
    result.innerHTML = "";

    buttonsDiv.classList.remove("disabled");

    startBtn.classList.add("hidden");
    resetBtn.classList.remove("hidden");
}

function resetGame() {
    gameStarted = false;
    myScore = 0;
    yourScore = 0;

    myScoreSpan.innerHTML = 0;
    yourScoreSpan.innerHTML = 0;

    statusText.innerHTML = 'Clique em "Começar"';
    result.innerHTML = "";

    buttonsDiv.classList.add("disabled");

    startBtn.classList.remove("hidden");
    resetBtn.classList.add("hidden");
}

function playHuman(humanChoice) {
    if (!gameStarted) return;

    const machineChoice = playMachine();
    playTheGame(humanChoice, machineChoice);
}

function playMachine() {
    const choices = ["rock", "paper", "scissors"];
    return choices[Math.floor(Math.random() * 3)];
}

function playTheGame(human, machine) {

    if (human === machine) {
        document.getElementById("icon").innerHTML = "⚔️";
        document.getElementById("text").innerHTML = "Empate!";
        tieSound.play();
        return;
    }

    const win =
        (human === "rock" && machine === "scissors") ||
        (human === "paper" && machine === "rock") ||
        (human === "scissors" && machine === "paper");

    if (win) {
        myScore++;
        myScoreSpan.innerHTML = myScore;

        document.getElementById("icon").innerHTML = "🏆";
        document.getElementById("text").innerHTML = "Você ganhou!";
        winSound.play();
    } else {
        yourScore++;
        yourScoreSpan.innerHTML = yourScore;

        document.getElementById("icon").innerHTML = "❌";
        document.getElementById("text").innerHTML = "Você perdeu!";
        loseSound.play();
    }
}
