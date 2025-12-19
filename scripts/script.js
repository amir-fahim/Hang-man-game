const hangmanImage = document.querySelector('.hangman-box img');
const wordDisplay = document.querySelector('.word-display');
const guessesText = document.querySelector(".guesses-text b");
const keyboardDIV = document.querySelector('.keyboard');
const gameModal = document.querySelector(".game-modal");
const playAgain = document.querySelector(".play-again");

let curentWord, correctLetters = [],  wrongGuessCount = 0;
const maxGuesses = 6;

const resetGame = () => {
    correctLetters = [];
    wrongGuessCount = 0;
    hangmanImage.src = `images/hangman-${wrongGuessCount}.svg`;
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;
    keyboardDIV.querySelectorAll("button").forEach(btn =>btn.disabled = false);
    wordDisplay.innerHTML = curentWord.split("").map(() => `<li class="letters"></li>`).join("");
    gameModal.classList.remove("show");
}

const getRandomWord = () => {

    const { word, hint } = wordList[Math.floor(Math.random() * wordList.length)];
    curentWord = word;
    console.log(word);
    document.querySelector(".hint-text b").innerText = hint;
    resetGame();
    

}

const gameOver = (isVictory) => {
    setTimeout(() => {

        const modalText = isVictory ? `you found it, go do something usefull` : `the correct word was: `;
        gameModal.querySelector("img").src = `images/${isVictory ? 'victory' : 'lost'}.gif`;
        gameModal.querySelector("h4").innerText = `${isVictory ? 'congrats' : 'game over'}`;
        gameModal.querySelector("p").innerHTML = `${modalText} <b>${curentWord}</b>`;
        gameModal.classList.add("show");
    }, 300)
}

const initGame = (button, clickedLetter) => {

    if (curentWord.includes(clickedLetter)) {
        [...curentWord].forEach((letter, index) => {
            if(letter === clickedLetter) {
                correctLetters.push(letter);
                wordDisplay.querySelectorAll("li")[index].innerText = letter;
                wordDisplay.querySelectorAll("li")[index].classList.add("guessed");
            }
        })
    } else {
        wrongGuessCount++;
        hangmanImage.src = `images/hangman-${wrongGuessCount}.svg`;
    }

    button.disabled = true;
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;

    if (wrongGuessCount === maxGuesses) {
        return gameOver(false)
    };
    
    if (correctLetters.length === curentWord.length) {
        return gameOver(true)
    };
}


// Create buttons for letters a-z
for (let i = 97; i <= 122; i++) {
    const button = document.createElement('button');
    button.innerText = String.fromCharCode(i);
    keyboardDIV.appendChild(button);
    button.addEventListener("click", e => initGame(e.target, String.fromCharCode(i)));
}


getRandomWord();

playAgain.addEventListener("click", getRandomWord);