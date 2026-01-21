//we are going to guess a number netween 1-100

const MinNum = 1;
const MaxNum = 100;

let answer = Math.floor(Math.random() * (MaxNum - MinNum + 1)) + MinNum;
let attempts = 0;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const restartBtn = document.getElementById("restartBtn");

guessBtn.addEventListener("click", () => {
    const guess = Number(guessInput.value);

    if (isNaN(guess) || guess === "") {
        message.textContent = "Please enter a valid number";
        message.style.color = "red";
        return;
    }

    if (guess < MinNum || guess > MaxNum) {
        message.textContent = "Number out of range (1–100)";
        message.style.color = "orange";
        return;
    }

    attempts++;

    if (guess < answer) {
        message.textContent = " Too low! Try again";
        message.style.color = "blue";
    } 
    else if (guess > answer) {
        message.textContent = " Too high! Try again";
        message.style.color = "blue";
    } 
    else {
        message.textContent = `Correct! You guessed it in ${attempts} attempts`;
        message.style.color = "green";
        guessBtn.disabled = true;
    }

    attemptsText.textContent = `Attempts: ${attempts}`;
    guessInput.value = "";
});

restartBtn.addEventListener("click", () => {
    answer = Math.floor(Math.random() * (MaxNum - MinNum + 1)) + MinNum;
    attempts = 0;
    message.textContent = "";
    attemptsText.textContent = "";
    guessInput.value = "";
    guessBtn.disabled = false;
});





