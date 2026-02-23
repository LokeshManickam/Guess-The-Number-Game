let randomNumber;
let maxNumber;
let attemptsLeft;
let guesses = [];

const guessInput = document.getElementById("guessInput");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const checkBtn = document.getElementById("checkBtn");
const resetBtn = document.getElementById("resetBtn");
const difficultySelect = document.getElementById("difficulty");
const rangeInfo = document.getElementById("rangeInfo");
const previousGuessesDisplay = document.getElementById("previousGuesses");

initGame();

difficultySelect.addEventListener("change", initGame);
checkBtn.addEventListener("click", checkGuess);
resetBtn.addEventListener("click", initGame);

function initGame() {
    const difficulty = difficultySelect.value;
    guesses = [];

    if (difficulty === "easy") {
        maxNumber = 50;
        attemptsLeft = 10;
    } 
    else if (difficulty === "medium") {
        maxNumber = 100;
        attemptsLeft = 7;
    } 
    else {
        maxNumber = 200;
        attemptsLeft = 5;
    }

    randomNumber = Math.floor(Math.random() * maxNumber) + 1;

    rangeInfo.textContent = `Guess a number between 1 and ${maxNumber}`;
    attemptsDisplay.textContent = `Attempts Left: ${attemptsLeft}`;
    previousGuessesDisplay.textContent = "Previous Guesses: None";

    message.textContent = "";
    guessInput.value = "";
    guessInput.disabled = false;
    checkBtn.disabled = false;
}

function checkGuess() {
    const userGuess = Number(guessInput.value);

    if (!userGuess || userGuess < 1 || userGuess > maxNumber) {
        message.textContent = `⚠️ Enter a number between 1 and ${maxNumber}`;
        return;
    }

    guesses.push(userGuess);
    previousGuessesDisplay.textContent = "Previous Guesses: " + guesses.join(", ");

    attemptsLeft--;
    attemptsDisplay.textContent = `Attempts Left: ${attemptsLeft}`;

    if (userGuess === randomNumber) {
        message.textContent = "🎉 Correct Guess! You Win!";
        endGame();
    } 
    else if (attemptsLeft === 0) {
        message.textContent = `💀 Game Over! Number was ${randomNumber}`;
        endGame();
    } 
    else if (userGuess > randomNumber) {
        message.textContent = "📉 Too High!";
    } 
    else {
        message.textContent = "📈 Too Low!";
    }
}

function endGame() {
    guessInput.disabled = true;
    checkBtn.disabled = true;
}