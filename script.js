
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const giftBtn = document.getElementById("giftBtn");

const answer = document.getElementById("answer");
const letter = document.getElementById("letter");

// YES BUTTON
yesBtn.addEventListener("click", function() {

    answer.innerHTML =
        "Yayyyyy! I Love You Too! 🥰❤️💕";

    for (let i = 0; i < 30; i++) {
        createHeart();
    }

});

// NO BUTTON RUNS AWAY
function moveNoButton() {

    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const x = Math.max(10, Math.random() * maxX);
    const y = Math.max(10, Math.random() * maxY);

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
    noBtn.style.zIndex = "9999";

    answer.innerHTML = "Hehe! Catch me if you can! 🙈💗";

}

// Computer mouse
noBtn.addEventListener("mouseenter", moveNoButton);

// Mobile touch
noBtn.addEventListener("touchstart", function(event) {
    event.preventDefault();
    moveNoButton();
}, { passive: false });

// SURPRISE LETTER
giftBtn.addEventListener("click", function() {

    letter.classList.toggle("hidden");

    if (!letter.classList.contains("hidden")) {

        giftBtn.innerHTML = "Close Surprise 💝";

        for (let i = 0; i < 20; i++) {
            createHeart();
        }

    } else {

        giftBtn.innerHTML = "Open Your Surprise 🎁";

    }

});

// FLOATING HEARTS
function createHeart() {

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    const emojis = ["❤️", "💗", "💕", "💖", "💘"];

    heart.innerHTML =
        emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (18 + Math.random() * 25) + "px";

    document.body.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 5000);

}

// Continuous animation
setInterval(createHeart, 700);
