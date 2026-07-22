const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");
const container = document.querySelector(".container");
const celebration = document.getElementById("celebration");
const hearts = document.querySelector(".hearts");

const balloonScreen = document.getElementById("balloonScreen");
const proposalCard = document.getElementById("proposalCard");
const continueBtn = document.getElementById("continueBtn");
const lovePage = document.getElementById("lovePage");

let yesScale = 1;

const funnyMessages = [
    "Nice try! 😜",
    "That button's just for decoration",
    "Catch me if you can! 🏃",
    "The universe wants you to click Yes",
    "The 'No' button is shy 😜",
    "Wrong choice! 😆",
    "Maybe click YES instead 💖",
    "No isn't an option 😝",
    "Just click YES already! ❤️"
];

let messagePool = [...funnyMessages];

const card = document.querySelector(".container");

// ============================
// Move NO Button
// ============================

function moveButton() {

    const cardRect = card.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const padding = 20;

    const maxX = cardRect.width - btnRect.width - padding * 2;

    const topLimit = 80;
    const bottomLimit = 180;

    const x = Math.random() * maxX + padding;
    const y = Math.random() * (bottomLimit - topLimit) + topLimit;

    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    if (messagePool.length === 0) {
        messagePool = [...funnyMessages];
    }

    const index = Math.floor(Math.random() * messagePool.length);

    message.textContent = messagePool[index];

    messagePool.splice(index, 1);

    yesScale += 0.7;
    yesBtn.style.transform = `translateX(-50%) scale(${yesScale})`;

}

// ============================
// Escape NO Button
// ============================

document.addEventListener("mousemove", (e) => {

    const rect = noBtn.getBoundingClientRect();

    const distance = Math.hypot(
        e.clientX - (rect.left + rect.width / 2),
        e.clientY - (rect.top + rect.height / 2)
    );

    if (distance < 50) {
        moveButton();
    }

});

moveButton();

// ============================
// YES BUTTON
// ============================

yesBtn.addEventListener("click", () => {

    container.style.display = "none";
    celebration.style.display = "flex";

    balloonScreen.classList.remove("hidden");

    setTimeout(() => {

        balloonScreen.classList.add("hidden");

        celebration.style.display = "none";

        proposalCard.classList.remove("hidden");

    }, 3200);

});

// ============================
// CONTINUE BUTTON
// ============================

continueBtn.addEventListener("click", () => {

    proposalCard.classList.add("hidden");

    lovePage.classList.remove("hidden");

});

// ============================
// Falling Hearts
// ============================

function createHeart() {

    const emojis = [
        "💖",
        "💕",
        "❤️",
        "💗",
        "💘",
        "💝",
        "🌸"
    ];

    const heart = document.createElement("span");

    heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-60px";
    heart.style.fontSize = (18 + Math.random() * 20) + "px";
    heart.style.animationDuration = (4 + Math.random() * 2) + "s";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "20000";

    heart.classList.add("fallHeart");

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);

}

// ============================
// Hearts Fall Forever
// ============================

setInterval(createHeart, 120);