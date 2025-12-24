// Generate random number between 1 and 10
let randomNumber = Math.floor(Math.random() * 10) + 1;

function checkGuess() {
    const guess = document.getElementById("guessInput").value;
    const message = document.getElementById("result");

    if (guess === "") {
        message.textContent = "⚠️ Please enter a number";
        message.style.color = "orange";
        return;
    }

    if (guess == randomNumber) {
        message.textContent = "✅ Correct! You guessed it!";
        message.style.color = "green";
        document.getElementById("resetButton").style.display = "block";
    }
    else if (guess > randomNumber) {
        message.textContent = "⬆️ Too High! Try again.";
        message.style.color = "red";
    }
    else {
        message.textContent = "⬇️ Too Low! Try again.";
        message.style.color = "red";
    }
}

function resetGame() {
    randomNumber = Math.floor(Math.random() * 10) + 1;
    document.getElementById("guessInput").value = "";
    document.getElementById("result").textContent = "";
    document.getElementById("resetButton").style.display = "none";
}