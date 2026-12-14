
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', sans-serif;
    background: linear-gradient(
        135deg,
        #ffe0ec,
        #ffb6d0,
        #fff0f5
    );
    min-height: 100vh;
    overflow-x: hidden;
    color: #c2185b;
}

.container {
    text-align: center;
    width: 90%;
    max-width: 600px;
    margin: 60px auto;
    position: relative;
    z-index: 2;
}

.big-heart {
    font-size: 75px;
    animation: heartbeat 1s infinite;
}

h1 {
    font-size: 38px;
    color: #d63384;
    margin: 15px;
}

.subtitle {
    margin-bottom: 25px;
    font-size: 17px;
}

.love-card {
    background: white;
    padding: 35px 20px;
    border-radius: 25px;
    box-shadow: 0 8px 25px #d6338433;
}

.love-card h2 {
    margin-bottom: 30px;
}

.buttons {
    display: flex;
    justify-content: center;
    gap: 15px;
}

button {
    border: none;
    border-radius: 30px;
    padding: 14px 28px;
    font-size: 17px;
    font-weight: bold;
    cursor: pointer;
    touch-action: manipulation;
}

#yesBtn {
    background: #e83e8c;
    color: white;
}

#noBtn {
    background: #ffd1e1;
    color: #a83265;
}

button:hover {
    transform: scale(1.08);
}

#answer {
    margin-top: 25px;
    font-size: 20px;
    font-weight: bold;
}

.gift-section {
    margin-top: 30px;
}

#giftBtn {
    background: #d63384;
    color: white;
}

.letter {
    background: white;
    padding: 25px;
    border-radius: 20px;
    margin-top: 20px;
    line-height: 2;
    box-shadow: 0 8px 25px #d6338433;
}

.hidden {
    display: none;
}

footer {
    margin-top: 40px;
    font-weight: bold;
}

.floating-heart {
    position: fixed;
    bottom: -30px;
    pointer-events: none;
    animation: floatUp 5s linear forwards;
    z-index: 1;
}

@keyframes heartbeat {
    50% {
        transform: scale(1.2);
    }
}

@keyframes floatUp {
    to {
        transform: translateY(-110vh) rotate(360deg);
        opacity: 0;
    }
}

@media(max-width: 480px) {
    .container {
        margin: 35px auto;
    }

    h1 {
        font-size: 30px;
    }

    .love-card {
        padding: 25px 10px;
    }

    button {
        padding: 12px 20px;
        font-size: 15px;
    }
}
