// Game Data
const levels = [
    {
        scrambled: "ETRAH",
        answer: "HEART",
        hint: "Hint: It beats entirely for you.",
        cheer: "You can do it, my love! I believe in you! 💕",
        letter: "Y",
        message: "I appreciate you more than words can ever say. Thank you for being my constant comfort and joy, and for simply being you. You make everything brighter."
    },
    {
        scrambled: "ESILM",
        answer: "SMILE",
        hint: "Hint: Your prettiest feature that lights up my whole world.",
        cheer: "Keep going, beautiful! You're doing amazing! 🥰",
        letter: "O",
        message: "I am completely lost without you, and I honestly don't know what I'd do. I feel like the luckiest person in the universe to have ever found you."
    },
    {
        scrambled: "EREOVFR",
        answer: "FOREVER",
        hint: "Hint: How long I want to keep you near.",
        cheer: "Last one, honey! You've got this! 💋",
        letter: "U",
        message: "You did it!! Just a final reminder... I love you soooooo much! Always and forever. ❤️"
    }
];

let currentLevel = 0;
let collectedLetters = ["_", "_", "_"];

// Setup Floating Hearts Background
function createHearts() {
    const container = document.getElementById('heartsContainer');
    for (let i = 0; i < 20; i++) {
        let heart = document.createElement('div');
        heart.className = 'heart';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
        container.appendChild(heart);
    }
}

// Load current level data onto the screen
function loadLevel() {
    if (currentLevel < levels.length) {
        const data = levels[currentLevel];
        document.getElementById('levelTitle').innerText = `Level ${currentLevel + 1}`;
        document.getElementById('cheerMessage').innerText = data.cheer;
        document.getElementById('scrambledWord').innerText = data.scrambled;
        document.getElementById('wordHint').innerText = data.hint;
        document.getElementById('userInput').value = "";
        document.getElementById('userInput').focus();
    } else {
        // Game completely finished
        document.getElementById('gameBox').innerHTML = `
            <h1>🎉 Game Complete! 🎉</h1>
            <p style="font-size: 1.2rem; margin: 20px 0;">You solved all the puzzles!</p>
            <div style="font-size: 4rem; margin: 20px 0;">💖 YOU 💖</div>
            <p style="font-style: italic;">You are the missing piece to my puzzle.</p>
        `;
    }
}

// Check if player's answer is correct
function checkAnswer(event) {
    event.preventDefault();
    const currentData = levels[currentLevel];
    const userAnswer = document.getElementById('userInput').value.trim().toUpperCase();

    if (userAnswer === currentData.answer) {
        // Update collected letters array
        collectedLetters[currentLevel] = currentData.letter;
        document.getElementById('collectedDisplay').innerText = collectedLetters.join(" ");

        // Pop up the sweet message
        showModal(currentData.letter, currentData.message);
    } else {
        alert("Oops! Give it another try, sweetheart! I know you can do it! 😘");
    }
}

function showModal(letter, message) {
    document.getElementById('secretLetter').innerText = letter;
    document.getElementById('loveMessage').innerText = message;
    
    if (currentLevel === levels.length - 1) {
        document.getElementById('modalBtn').innerText = "Finish ❤️";
    } else {
        document.getElementById('modalBtn').innerText = "Next Level ✨";
    }
    
    document.getElementById('messageModal').style.display = 'flex';
}

// Triggered when clicking the next level button inside the modal
function nextLevel() {
    document.getElementById('messageModal').style.display = 'none';
    currentLevel++;
    loadLevel();
}

// Initialize game elements when the window loads
window.onload = () => {
    createHearts();
    loadLevel();
};