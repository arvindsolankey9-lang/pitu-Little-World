// =====================================
// 1. PASSWORD SYSTEM
// =====================================

function unlockWebsite() {

    const password = document.getElementById("password").value;

    const error = document.getElementById("errorMessage");

    if (password === "3010") {

        document.getElementById("lockScreen").classList.remove("active");

        document.getElementById("mainScreen").classList.add("active");

        createHearts();

        window.scrollTo(0, 0);

    } else {

        error.innerHTML = "Oops! Wrong password, Tannu! 🥺";

        document.getElementById("password").value = "";

    }

}


document.getElementById("password").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        unlockWebsite();
    }

});


// =====================================
// 2. FLOATING HEARTS
// =====================================

let heartsStarted = false;

function createHearts() {

    if (heartsStarted) return;

    heartsStarted = true;

    const container = document.querySelector(".floating-hearts");

    const emojis = ["💗", "💕", "🌸", "🎀", "💖", "🦋"];

    setInterval(function() {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = emojis[
            Math.floor(Math.random() * emojis.length)
        ];

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize = (15 + Math.random() * 15) + "px";

        heart.style.animationDuration = (5 + Math.random() * 5) + "s";

        container.appendChild(heart);

        setTimeout(() => heart.remove(), 10000);

    }, 900);

}


// =====================================
// 3. CUSTOM HEART CURSOR
// =====================================

document.addEventListener("mousemove", function(event) {

    const cursor = document.getElementById("cursorHeart");

    cursor.innerHTML = "♡";

    cursor.style.left = event.clientX + 12 + "px";

    cursor.style.top = event.clientY + 12 + "px";

});


// =====================================
// 4. ENVELOPE ANIMATION
// =====================================

let envelopeOpened = false;

function openEnvelope() {

    const envelope = document.querySelector(".envelope");

    const letter = document.getElementById("letterContent");

    envelopeOpened = !envelopeOpened;

    envelope.classList.toggle("open");

    letter.classList.toggle("show");

}


// =====================================
// 5. YES / NO BUTTONS
// =====================================

function yesAnswer() {

    document.getElementById("answerMessage").innerHTML =
        "YAYYYY! So happy you liked it! 🥹💗";

    celebrateHearts();

}


// The NO button moves away a little,
// while still allowing Tannu to choose it.

const noButton = document.getElementById("noButton");

let noAttempts = 0;

noButton.addEventListener("click", function() {

    noAttempts++;

    const answer = document.getElementById("answerMessage");

    if (noAttempts < 4) {

        answer.innerHTML = "Hehe! That button is feeling shy! 🙈";

        noButton.style.transform =
            `translate(${Math.random() * 80 - 40}px, ${Math.random() * 40 - 20}px)`;

    } else {

        noButton.style.transform = "none";

        answer.innerHTML =
            "That's okay! Your answer is respected. 💗";

    }

});


// =====================================
// 6. HEART CELEBRATION
// =====================================

function celebrateHearts() {

    const emojis = ["💗", "💕", "💖", "🌸", "🎀"];

    for (let i = 0; i < 30; i++) {

        const heart = document.createElement("div");

        heart.innerHTML =
            emojis[Math.floor(Math.random() * emojis.length)];

        heart.style.position = "fixed";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.top = Math.random() * 100 + "vh";

        heart.style.fontSize = "25px";

        heart.style.pointerEvents = "none";

        heart.style.zIndex = "9999";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 2500);

    }

}


// =====================================
// 7. RANDOM COMPLIMENTS
// =====================================

function randomCompliment() {

    const compliments = [

        "Your smile deserves its own universe! 🌷",

        "You make ordinary days feel special! 💗",

        "Someone is lucky to know you! 🧸",

        "You are someone's favourite notification! 💌",

        "You deserve all the happiness in the world! 🎀",

        "Never forget how special you are! 💕",

        "You make this little world brighter! ✨",

        "You are a little sunshine! ☀️",

        "Sending you a pocket full of happiness! 🌸"

    ];

    const random = Math.floor(Math.random() * compliments.length);

    document.getElementById("compliment").innerHTML =
        compliments[random];

}


// =====================================
// 8. TEDDY MESSAGES
// =====================================

function teddyMessage(number) {

    const messages = [

        "Teddy number one sends you the biggest hug! 🧸💗",

        "Teddy number two wants you to smile today! 🐻🌷",

        "Teddy number three says you're wonderful! 🎀"

    ];

    document.getElementById("teddyMessage").innerHTML =
        messages[number];

    celebrateHearts();

}


// =====================================
// 9. SURPRISE BOXES
// =====================================

function openGift(number) {

    const gifts = [

        "🎁 Your first gift: A lifetime supply of happiness and smiles! 💗",

        "💝 Your secret message: Avi made this little world especially for you! 🧸",

        "🌷 Your flower gift: May your days always bloom with happiness! 🌸"

    ];

    document.getElementById("giftMessage").innerHTML =
        gifts[number];

    celebrateHearts();

}


// =====================================
// 10. FINAL SURPRISE
// =====================================

function finalSurprise() {

    document.getElementById("surpriseOverlay").classList.add("show");

    celebrateHearts();

}


// =====================================
// 11. CLOSE FINAL SURPRISE
// =====================================

function closeSurprise() {

    document.getElementById("surpriseOverlay").classList.remove("show");

}


// =====================================
// 12. CONSOLE MESSAGE
// =====================================

console.log("Tannu's Little World was created with love by Avi 💗");