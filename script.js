
/* ============================================================
   SARU'S BIRTHDAY WEBSITE
   Main JavaScript Engine
   File: script.js

   ============================================================
   EDIT HERE — PERSONALIZATION CONFIGURATION
   Change your names, dates, memories, photos, music and messages
   from this section. The rest of the code uses these settings.
============================================================ */

const CONFIG = {

    // PERSONAL DETAILS
    yourName: "Your Boy",
    herName: "Saru",
    petName: "Motulu",
    herAge: 19,

    // DATE FORMAT: YYYY-MM-DD
    birthdayMonth: 12,
    birthdayDay: 9,

    // Update this to your actual relationship start date.
    anniversaryMonth: 4,
    anniversaryDay: 28,
    relationshipStart: "2024-04-28",

    // THEME
    favouriteColours: ["#f5a6bd", "#c7b6f5", "#fff0f5"],

    // MUSIC
    songTitle: "Our Special Song",
    songArtist: "A song for Saru",
    songPath: "assets/audio/our-song.mp3",

    // GALLERY
    photos: [
        "assets/images/photo1.jpg",
        "assets/images/photo2.jpg",
        "assets/images/photo3.jpg",
        "assets/images/photo4.jpg",
        "assets/images/photo5.jpg",
        "assets/images/photo6.jpg"
    ],

    // LOVE LETTER
    loveLetter: `
        Happy Birthday, my Motulu! ♡

        I don't know if words will ever be enough
        to explain how special you are to me.

        Thank you for being part of my life,
        for the smiles, the silly moments,
        the little fights, the laughter
        and all the beautiful memories.

        This is our third birthday celebration together,
        and I hope we get to celebrate many, many more.

        I want to see you achieve everything
        your heart dreams of.

        Keep smiling, keep being yourself,
        and never forget how special you are.

        Happy 19th Birthday, Saru.

        You deserve the entire universe.

        I love you. ♡
    `,

    // 19 REASONS
    reasons: [
        "Your beautiful smile.",
        "The way you make ordinary days special.",
        "Your cute little expressions.",
        "Your laugh.",
        "Your caring heart.",
        "The way you talk to me.",
        "Your beautiful eyes.",
        "Your silly jokes.",
        "Your unique personality.",
        "The happiness you bring.",
        "Your little moods.",
        "Your determination.",
        "The way you make me smile.",
        "Our unforgettable memories.",
        "Your kindness.",
        "Your cute nickname, Motulu.",
        "The way you are simply yourself.",
        "All the dreams we share.",
        "Simply because you are YOU. ♡"
    ],

    // LOVE QUIZ
    quiz: [
        {
            question: "What is my favourite nickname for you?",
            options: ["Princess", "Motulu", "Madam", "Cutie"],
            answer: 1,
            correct: "Of course! My Motulu! 💗",
            wrong: "Hehe, you know the answer!"
        },
        {
            question: "When is our anniversary?",
            options: ["9 December", "28 August", "28 April", "1 January"],
            answer: 2,
            correct: "28 April! Our special day. ♡",
            wrong: "A little calendar revision needed!"
        },
        {
            question: "What happened on 28th August?",
            options: [
                "We went shopping",
                "There was an almost-kiss attempt 😅",
                "We watched a movie",
                "We had a birthday party"
            ],
            answer: 1,
            correct: "HAHA! The legendary almost-kiss incident! 🙈",
            wrong: "That memory deserves a little more thinking!"
        },
        {
            question: "How many birthdays are we celebrating together?",
            options: ["One", "Two", "Three", "Five"],
            answer: 2,
            correct: "Three birthdays and many more memories! 🎂",
            wrong: "Come on, we have a birthday tradition!"
        },
        {
            question: "What do I wish for you?",
            options: [
                "More chocolates",
                "A lifetime of happiness",
                "Unlimited holidays",
                "All of the above"
            ],
            answer: 3,
            correct: "Obviously ALL OF THE ABOVE! 💝",
            wrong: "I want everything good for you!"
        }
    ],

    // GIFT BOXES
    gifts: [
        {
            title: "A little coupon!",
            emoji: "🍽️",
            message: "One FREE dinner date. You choose the food and the place!"
        },
        {
            title: "Your special coupon!",
            emoji: "🤗",
            message: "One BIG hug, redeemable anytime, anywhere. No expiry!"
        },
        {
            title: "A little promise!",
            emoji: "💗",
            message: "One kiss, valid only when YOU decide. Your comfort always comes first. 😘"
        },
        {
            title: "A tiny poem!",
            emoji: "🌷",
            message: "If happiness had a face, I would recognise yours in every crowd."
        }
    ],

    // SPIN WHEEL
    wheelPrizes: [
        "One big hug! 🤗",
        "A dinner date! 🍽️",
        "Your favourite treat! 🍫",
        "A movie date! 🎬",
        "One sweet promise! 💗",
        "A surprise gift! 🎁"
    ],

    // DAILY SURPRISES
    dailyMessages: [
        "If I could choose one person to annoy forever, it would still be you. 😂❤️",
        "Your smile is genuinely one of my favourite things in this world.",
        "A little reminder: you are loved more than you know.",
        "I hope today gives you a hundred reasons to smile.",
        "If I had to meet you all over again, I would still choose you.",
        "You make even the simplest moments feel special.",
        "A hug from me is waiting whenever you need one.",
        "You are my favourite notification.",
        "Keep shining, birthday girl. The world needs your smile.",
        "One day, we will look back at these memories and laugh even harder."
    ],

    // EASTER EGGS
    secrets: {
        nameClicks: "You found one secret! Saru, you are my favourite person in this entire universe. ♡",
        august: "28 AUGUST DETECTED! 🙈 Some memories are impossible to forget!",
        konami: "SECRET LEVEL UNLOCKED! You officially know all my secrets. 💖",
        hiddenHeart: "A tiny heart for my favourite human. ♥"
    },

    // CATCH GAME
    catchDuration: 30,
    catchSpawnInterval: 650,

    // MEMORY GAME
    memoryEmojis: ["💗", "🌷", "🎂", "🦋", "🍫", "✨"],

    // STORAGE
    storageKey: "saruBirthdayExperience_v1"

};


/* ============================================================
   1. SAFE UTILITIES & LOCAL STORAGE
============================================================ */

const $ = (selector, parent = document) =>
    parent.querySelector(selector);

const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];


const STORAGE = {

    data: {
        bestScore: 0,
        unlockedGifts: [],
        achievements: [],
        visits: 0,
        memoryBest: null,
        quizBest: 0,
        wheelSpins: 0,
        secrets: []
    },

    load() {
        try {
            const saved = localStorage.getItem(CONFIG.storageKey);

            if (saved) {
                const parsed = JSON.parse(saved);

                this.data = {
                    ...this.data,
                    ...parsed
                };
            }
        } catch (error) {
            console.warn("Storage unavailable. Using temporary progress.");
        }
    },

    save() {
        try {
            localStorage.setItem(
                CONFIG.storageKey,
                JSON.stringify(this.data)
            );
        } catch (error) {
            console.warn("Could not save progress.");
        }
    },

    unlock(item) {
        if (!this.data.achievements.includes(item)) {
            this.data.achievements.push(item);
            this.save();
            renderAchievements();
        }
    },

    secret(item) {
        if (!this.data.secrets.includes(item)) {
            this.data.secrets.push(item);
            this.save();
        }
    }

};


STORAGE.load();


/* ============================================================
   2. GLOBAL VARIABLES
============================================================ */

let isWebsiteOpen = false;

let nameClickCount = 0;
let kissAttempts = 0;

let activeQuizIndex = 0;
let currentQuizScore = 0;

let memoryFirstCard = null;
let memorySecondCard = null;
let memoryLocked = false;
let memoryMoves = 0;
let memoryMatches = 0;

let catchScore = 0;
let catchTime = CONFIG.catchDuration;
let catchRunning = false;
let catchInterval = null;
let catchSpawn = null;
let catchFrame = null;

let wheelRotation = 0;
let wheelSpinning = false;

let lightboxIndex = 0;

let scratchActive = false;
let scratchRevealed = false;

let fireworksActive = false;
let fireworksFrame = null;

let audioReady = false;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* ============================================================
   3. CONFETTI SYSTEM
============================================================ */

function celebrate(count = 100) {

    if (typeof confetti !== "function") return;

    confetti({
        particleCount: count,
        spread: 75,
        origin: { y: 0.65 },
        colors: [
            "#f5a6bd",
            "#c7b6f5",
            "#ffffff",
            "#e879a0",
            "#ffe3ad"
        ]
    });

}


function bigCelebration() {

    if (typeof confetti !== "function") return;

    const duration = 1800;
    const end = Date.now() + duration;

    const interval = setInterval(() => {

        if (Date.now() > end) {
            clearInterval(interval);
            return;
        }

        confetti({
            particleCount: 5,
            spread: 80,
            origin: {
                x: Math.random(),
                y: Math.random() * 0.5
            }
        });

    }, 150);

}


/* ============================================================
   4. ACHIEVEMENT SYSTEM
============================================================ */

const ACHIEVEMENTS = [

    {
        id: "opened",
        emoji: "💌",
        title: "First Visit",
        description: "Opened your birthday surprise."
    },

    {
        id: "cake",
        emoji: "🎂",
        title: "Birthday Wish",
        description: "Made your birthday wish."
    },

    {
        id: "catch",
        emoji: "💗",
        title: "Heart Collector",
        description: "Played Catch the Hearts."
    },

    {
        id: "memory",
        emoji: "🧠",
        title: "Memory Master",
        description: "Completed the memory game."
    },

    {
        id: "quiz",
        emoji: "💌",
        title: "Love Expert",
        description: "Completed the love quiz."
    },

    {
        id: "scratch",
        emoji: "✨",
        title: "Secret Revealer",
        description: "Revealed your scratch card."
    },

    {
        id: "wheel",
        emoji: "🎡",
        title: "Lucky Birthday",
        description: "Spun the surprise wheel."
    },

    {
        id: "gifts",
        emoji: "🎁",
        title: "Gift Explorer",
        description: "Opened every gift."
    },

    {
        id: "letter",
        emoji: "💖",
        title: "Love Letter Reader",
        description: "Read your special letter."
    },

    {
        id: "reasons",
        emoji: "🌷",
        title: "19 Reasons",
        description: "Discovered all 19 reasons."
    },

    {
        id: "secret",
        emoji: "🔐",
        title: "Secret Finder",
        description: "Found a hidden surprise."
    },

    {
        id: "finale",
        emoji: "🌟",
        title: "The Grand Finale",
        description: "Reached the end of our journey."
    }

];


function renderAchievements() {

    const grid = $("#achievement-grid");

    if (!grid) return;

    grid.innerHTML = "";

    ACHIEVEMENTS.forEach(item => {

        const unlocked =
            STORAGE.data.achievements.includes(item.id);

        const card = document.createElement("div");

        card.className =
            `achievement-card ${unlocked ? "unlocked" : ""}`;

        card.innerHTML = `
            <div class="achievement-icon">${item.emoji}</div>
            <h4>${item.title}</h4>
            <p>${unlocked ? item.description : "Not unlocked yet"}</p>
        `;

        grid.appendChild(card);

    });

    $("#badges-count").textContent =
        STORAGE.data.achievements.length;

    $("#best-score").textContent =
        STORAGE.data.bestScore;

}


function unlockAchievement(id) {

    STORAGE.unlock(id);

}


/* ============================================================
   5. INTRO SCREEN & MUSIC START
============================================================ */

function openWebsite() {

    if (isWebsiteOpen) return;

    isWebsiteOpen = true;

    const intro = $("#intro-screen");
    const main = $("#main-content");

    intro.classList.add("fade-out");
    main.classList.remove("hidden");

    document.body.classList.remove("no-scroll");

    unlockAchievement("opened");

    setTimeout(() => {

        intro.style.display = "none";

        initializeReveal();
        renderAchievements();

        celebrate(80);

        startHeroTyping();

    }, 1000);

    // Music starts only after the user's tap.
    playMusic();

}


$("#open-surprise").addEventListener("click", openWebsite);


/* ============================================================
   6. HERO TYPING ANIMATION
============================================================ */

function startHeroTyping() {

    const element = $("#typing-name");

    if (!element) return;

    const name = CONFIG.herName;

    if (reducedMotion) {
        element.textContent = name;
        return;
    }

    element.textContent = "";

    let index = 0;

    const typing = setInterval(() => {

        element.textContent += name[index];

        index++;

        if (index >= name.length) {
            clearInterval(typing);
        }

    }, 180);

}


/* ============================================================
   7. FLOATING HEARTS
============================================================ */

function createFloatingHeart() {

    if (!isWebsiteOpen) return;

    const container = $("#particle-container");

    if (!container) return;

    const heart = document.createElement("span");

    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";

    heart.style.fontSize =
        (12 + Math.random() * 20) + "px";

    heart.style.color =
        Math.random() > 0.5 ? "#ec9fbb" : "#bda8ec";

    heart.style.opacity = "0.65";
    heart.style.pointerEvents = "none";

    heart.style.zIndex = "0";

    const duration = 7 + Math.random() * 6;

    heart.style.transition =
        `transform ${duration}s linear, opacity ${duration}s linear`;

    container.appendChild(heart);

    requestAnimationFrame(() => {

        heart.style.transform =
            `translateY(-${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`;

        heart.style.opacity = "0";

    });

    setTimeout(() => heart.remove(), duration * 1000);

}


setInterval(createFloatingHeart, 1100);


/* ============================================================
   8. COUNTDOWN & DATE CALCULATIONS
============================================================ */

function getNextDate(month, day) {

    const now = new Date();

    let year = now.getFullYear();

    let target = new Date(year, month - 1, day);

    target.setHours(0, 0, 0, 0);

    const today = new Date(now);
    today.setHours(0, 0, 0, 0);

    if (target < today) {
        target = new Date(year + 1, month - 1, day);
    }

    return target;

}


function getDaysBetween(start, end) {

    const oneDay = 86400000;

    const startDate = new Date(start);
    const endDate = new Date(end);

    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);

    return Math.max(
        0,
        Math.floor((endDate - startDate) / oneDay)
    );

}


function updateCountdown() {

    const now = new Date();

    const birthday = getNextDate(
        CONFIG.birthdayMonth,
        CONFIG.birthdayDay
    );

    const anniversary = getNextDate(
        CONFIG.anniversaryMonth,
        CONFIG.anniversaryDay
    );

    const difference = birthday - now;

    const days = Math.floor(difference / 86400000);

    const hours = Math.floor(
        (difference % 86400000) / 3600000
    );

    const minutes = Math.floor(
        (difference % 3600000) / 60000
    );

    const seconds = Math.floor(
        (difference % 60000) / 1000
    );

    $("#count-days").textContent =
        String(days).padStart(2, "0");

    $("#count-hours").textContent =
        String(hours).padStart(2, "0");

    $("#count-minutes").textContent =
        String(minutes).padStart(2, "0");

    $("#count-seconds").textContent =
        String(seconds).padStart(2, "0");


    const isBirthday =
        now.getMonth() === CONFIG.birthdayMonth - 1 &&
        now.getDate() === CONFIG.birthdayDay;

    if (isBirthday) {

        $("#birthday-countdown-message").textContent =
            `TODAY IS YOUR DAY, ${CONFIG.herName.toUpperCase()}! HAPPY BIRTHDAY! 🎂`;

    } else {

        $("#birthday-countdown-message").textContent =
            `Counting down to ${CONFIG.herName}'s next birthday ♡`;

    }


    const relationshipStart = new Date(
        CONFIG.relationshipStart + "T00:00:00"
    );

    const coupleDays = getDaysBetween(
        relationshipStart,
        now
    );

    const anniversaryDays = getDaysBetween(
        now,
        anniversary
    );

    $("#couple-days").textContent =
        coupleDays.toLocaleString("en-IN");

    $("#anniversary-days").textContent =
        anniversaryDays;


    if (isBirthday && !sessionStorage.getItem("birthdayCelebrated")) {

        sessionStorage.setItem("birthdayCelebrated", "yes");

        bigCelebration();

    }

}


updateCountdown();

setInterval(updateCountdown, 1000);


/* ============================================================
   9. BIRTHDAY CAKE & CANDLES
============================================================ */

let candlesLit = false;
let candlesBlown = false;

function lightCandles() {

    if (candlesLit) return;

    candlesLit = true;
    candlesBlown = false;

    $$(".candle").forEach((candle, index) => {

        setTimeout(() => {
            candle.classList.add("lit");
        }, index * 250);

    });

    $("#cake-instruction").textContent =
        "Beautiful! Now make a wish and blow out your candles. ♡";

    $("#light-candles").disabled = true;
    $("#blow-candles").disabled = false;

}


function blowCandles() {

    if (!candlesLit || candlesBlown) return;

    candlesBlown = true;

    $$(".candle").forEach(candle => {
        candle.classList.remove("lit");
    });

    $("#cake-instruction").textContent =
        "Your wish is on its way to the universe! ✨";

    $("#cake-wish").textContent =
        "May all your dreams come true, my Motulu. ♡";

    $("#blow-candles").disabled = true;

    celebrate(160);

    unlockAchievement("cake");

}


$("#light-candles").addEventListener("click", lightCandles);

$("#birthday-cake").addEventListener("click", () => {

    if (!candlesLit) lightCandles();
    else if (candlesBlown) {
        candlesLit = false;
        lightCandles();
    }

});


$("#blow-candles").addEventListener("click", blowCandles);


/* MICROPHONE BLOW DETECTION */

let audioStream = null;
let microphoneContext = null;
let microphoneFrame = null;

async function startMicrophone() {

    if (!navigator.mediaDevices?.getUserMedia) {

        $("#cake-instruction").textContent =
            "Microphone unavailable. Tap the blow-out button instead!";

        return;

    }

    try {

        audioStream = await navigator.mediaDevices.getUserMedia({
            audio: {
                echoCancellation: true,
                noiseSuppression: true
            }
        });

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
            throw new Error("AudioContext unavailable");
        }

        microphoneContext = new AudioContextClass();

        const source = microphoneContext.createMediaStreamSource(
            audioStream
        );

        const analyser = microphoneContext.createAnalyser();

        analyser.fftSize = 512;

        source.connect(analyser);

        const data = new Uint8Array(analyser.frequencyBinCount);

        let loudFrames = 0;

        $("#cake-instruction").textContent =
            "Blow gently into your microphone! 💨";

        function detectBlow() {

            analyser.getByteTimeDomainData(data);

            let sum = 0;

            for (let i = 0; i < data.length; i++) {

                const value = (data[i] - 128) / 128;

                sum += value * value;

            }

            const volume = Math.sqrt(sum / data.length);

            if (volume > 0.13) {
                loudFrames++;
            } else {
                loudFrames = Math.max(0, loudFrames - 1);
            }

            if (loudFrames >= 5) {

                stopMicrophone();
                blowCandles();

                return;

            }

            microphoneFrame =
                requestAnimationFrame(detectBlow);

        }

        detectBlow();

    } catch (error) {

        console.warn("Microphone unavailable:", error);

        $("#cake-instruction").textContent =
            "Couldn't access your microphone. Use the tap-to-blow button!";

    }

}


function stopMicrophone() {

    if (microphoneFrame) {
        cancelAnimationFrame(microphoneFrame);
        microphoneFrame = null;
    }

    if (audioStream) {

        audioStream.getTracks().forEach(track => track.stop());

        audioStream = null;

    }

    if (microphoneContext) {

        microphoneContext.close().catch(() => {});

        microphoneContext = null;

    }

}


$("#mic-blow").addEventListener("click", startMicrophone);


/* ============================================================
   10. SCROLL REVEAL ANIMATIONS
============================================================ */

function initializeReveal() {

    const selectors = [
        ".section-heading",
        ".timeline-item",
        ".gallery-card",
        ".game-panel",
        ".gift-box",
        ".stat-card",
        ".reason-card",
        ".achievement-card",
        ".daily-card"
    ];

    const elements = $$(selectors.join(","));

    if (!("IntersectionObserver" in window) || reducedMotion) {

        elements.forEach(element => {
            element.classList.add("visible");
        });

        return;

    }

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    elements.forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

}


/* ============================================================
   11. GALLERY & LIGHTBOX
============================================================ */

const galleryCards = $$(".gallery-card");

function openLightbox(index) {

    lightboxIndex = index;

    const card = galleryCards[index];

    if (!card) return;

    const image = $("img", card);

    $("#lightbox-image").src =
        card.dataset.image || image.src;

    $("#lightbox").classList.remove("hidden");

    document.body.classList.add("no-scroll");

}


function closeLightbox() {

    $("#lightbox").classList.add("hidden");

    document.body.classList.remove("no-scroll");

}


function changeLightbox(direction) {

    lightboxIndex =
        (lightboxIndex + direction + galleryCards.length)
        % galleryCards.length;

    openLightbox(lightboxIndex);

}


galleryCards.forEach((card, index) => {

    card.addEventListener("click", () => {
        openLightbox(index);
    });

});


$("#lightbox-close").addEventListener("click", closeLightbox);

$("#lightbox-prev").addEventListener("click", () => {
    changeLightbox(-1);
});

$("#lightbox-next").addEventListener("click", () => {
    changeLightbox(1);
});


$("#lightbox").addEventListener("click", event => {

    if (event.target.id === "lightbox") {
        closeLightbox();
    }

});


document.addEventListener("keydown", event => {

    if ($("#lightbox").classList.contains("hidden")) return;

    if (event.key === "Escape") closeLightbox();

    if (event.key === "ArrowRight") changeLightbox(1);

    if (event.key === "ArrowLeft") changeLightbox(-1);

});


/* ============================================================
   12. MINI GAME TAB SWITCHING
============================================================ */

const gameTabs = $$(".game-tab");

gameTabs.forEach(tab => {

    tab.addEventListener("click", () => {

        gameTabs.forEach(item => {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        $$(".game-panel").forEach(panel => {
            panel.classList.add("hidden");
            panel.classList.remove("active");
        });

        const target = $("#" + tab.dataset.game);

        if (target) {

            target.classList.remove("hidden");
            target.classList.add("active");

        }

    });

});


/* ============================================================
   13. GAME ONE — CATCH THE HEARTS
============================================================ */

const catchArena = $("#catch-arena");
const basket = $("#catch-basket");

function moveBasket(clientX) {

    const rect = catchArena.getBoundingClientRect();

    const position = Math.max(
        25,
        Math.min(rect.width - 25, clientX - rect.left)
    );

    basket.style.left = position + "px";

}


catchArena.addEventListener("pointermove", event => {

    if (!catchRunning) return;

    moveBasket(event.clientX);

});


catchArena.addEventListener("pointerdown", event => {

    if (!catchRunning) return;

    moveBasket(event.clientX);

});


function spawnHeart() {

    if (!catchRunning) return;

    const heart = document.createElement("span");

    const emojis = ["💗", "💖", "💕", "💝", "♡"];

    heart.className = "falling-heart";

    heart.textContent =
        emojis[Math.floor(Math.random() * emojis.length)];

    const x = Math.random() * (catchArena.clientWidth - 35);

    heart.style.left = x + "px";

    const duration = 2.2 + Math.random() * 1.4;

    heart.style.animationDuration = duration + "s";

    catchArena.appendChild(heart);

    const start = performance.now();

    const speed = catchArena.clientHeight / (duration * 1000);

    function checkCollision(now) {

        if (!catchRunning || !heart.isConnected) return;

        const elapsed = now - start;

        const heartY = elapsed * speed;

        const heartX = x + 12;

        const basketX = parseFloat(basket.style.left || catchArena.clientWidth / 2);

        const nearBasket =
            heartY > catchArena.clientHeight - 80 &&
            heartY < catchArena.clientHeight - 20 &&
            Math.abs(heartX - basketX) < 48;

        if (nearBasket) {

            catchScore += 10;

            $("#catch-score").textContent = catchScore;

            heart.remove();

            return;

        }

        if (heartY > catchArena.clientHeight + 20) {

            heart.remove();

            return;

        }

        catchFrame = requestAnimationFrame(checkCollision);

    }

    catchFrame = requestAnimationFrame(checkCollision);

}


function startCatchGame() {

    if (catchRunning) return;

    catchScore = 0;
    catchTime = CONFIG.catchDuration;
    catchRunning = true;

    $("#catch-score").textContent = "0";
    $("#catch-time").textContent = catchTime;

    $(".arena-message", catchArena)?.remove();

    $$(".falling-heart", catchArena).forEach(heart => {
        heart.remove();
    });

    $("#start-catch").disabled = true;

    catchSpawn = setInterval(
        spawnHeart,
        CONFIG.catchSpawnInterval
    );

    catchInterval = setInterval(() => {

        catchTime--;

        $("#catch-time").textContent = catchTime;

        if (catchTime <= 0) {
            finishCatchGame();
        }

    }, 1000);

}


function finishCatchGame() {

    catchRunning = false;

    clearInterval(catchInterval);
    clearInterval(catchSpawn);

    if (catchFrame) {
        cancelAnimationFrame(catchFrame);
    }

    if (catchScore > STORAGE.data.bestScore) {

        STORAGE.data.bestScore = catchScore;
        STORAGE.save();

    }

    $("#best-score").textContent =
        STORAGE.data.bestScore;

    $("#start-catch").disabled = false;
    $("#start-catch").textContent = "Play again ♡";

    const message = document.createElement("p");

    message.className = "arena-message";

    message.textContent =
        `Amazing! You collected ${catchScore / 10} hearts! 💗`;

    catchArena.appendChild(message);

    unlockAchievement("catch");

    if (catchScore >= 100) {
        celebrate(100);
    }

}


$("#start-catch").addEventListener("click", startCatchGame);


/* ============================================================
   14. GAME TWO — MEMORY CARD MATCH
============================================================ */

function createMemoryGame() {

    const board = $("#memory-board");

    board.innerHTML = "";

    const cards = [
        ...CONFIG.memoryEmojis,
        ...CONFIG.memoryEmojis
    ];

    cards.sort(() => Math.random() - 0.5);

    memoryFirstCard = null;
    memorySecondCard = null;
    memoryLocked = false;

    memoryMoves = 0;
    memoryMatches = 0;

    $("#memory-moves").textContent = "0";
    $("#memory-matches").textContent = "0";

    $("#memory-message").textContent = "";

    cards.forEach((emoji, index) => {

        const card = document.createElement("button");

        card.className = "memory-card";

        card.type = "button";

        card.dataset.value = emoji;
        card.dataset.index = index;

        card.textContent = "?";

        card.setAttribute("aria-label", "Hidden memory card");

        card.addEventListener("click", () => {
            flipMemoryCard(card);
        });

        board.appendChild(card);

    });

}


function flipMemoryCard(card) {

    if (
        memoryLocked ||
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
    ) return;

    card.classList.add("flipped");

    card.textContent = card.dataset.value;

    if (!memoryFirstCard) {

        memoryFirstCard = card;

        return;

    }

    memorySecondCard = card;

    memoryMoves++;

    $("#memory-moves").textContent = memoryMoves;

    if (
        memoryFirstCard.dataset.value ===
        memorySecondCard.dataset.value
    ) {

        memoryFirstCard.classList.add("matched");
        memorySecondCard.classList.add("matched");

        memoryMatches++;

        $("#memory-matches").textContent = memoryMatches;

        memoryFirstCard = null;
        memorySecondCard = null;

        if (memoryMatches === CONFIG.memoryEmojis.length) {

            $("#memory-message").textContent =
                `You matched every pair in ${memoryMoves} moves! You're amazing! 💖`;

            if (
                !STORAGE.data.memoryBest ||
                memoryMoves < STORAGE.data.memoryBest
            ) {

                STORAGE.data.memoryBest = memoryMoves;

                STORAGE.save();

            }

            unlockAchievement("memory");

            celebrate(120);

        }

    } else {

        memoryLocked = true;

        setTimeout(() => {

            memoryFirstCard.classList.remove("flipped");
            memorySecondCard.classList.remove("flipped");

            memoryFirstCard.textContent = "?";
            memorySecondCard.textContent = "?";

            memoryFirstCard = null;
            memorySecondCard = null;

            memoryLocked = false;

        }, 850);

    }

}


$("#restart-memory").addEventListener("click", createMemoryGame);

createMemoryGame();


/* ============================================================
   15. GAME THREE — LOVE QUIZ
============================================================ */

function startQuiz() {

    activeQuizIndex = 0;
    currentQuizScore = 0;

    $("#quiz-score").textContent = "0";

    $("#quiz-start").classList.add("hidden");

    $("#quiz-next").classList.add("hidden");

    showQuizQuestion();

}


function showQuizQuestion() {

    const question = CONFIG.quiz[activeQuizIndex];

    if (!question) return;

    $("#quiz-question-number").textContent =
        `Question ${activeQuizIndex + 1} of ${CONFIG.quiz.length}`;

    $("#quiz-question").textContent = question.question;

    $("#quiz-progress-fill").style.width =
        (activeQuizIndex / CONFIG.quiz.length * 100) + "%";

    $("#quiz-feedback").textContent = "";

    $("#quiz-options").innerHTML = "";

    $("#quiz-next").classList.add("hidden");

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "quiz-option";

        button.textContent = option;

        button.addEventListener("click", () => {

            selectQuizAnswer(index);

        });

        $("#quiz-options").appendChild(button);

    });

}


function selectQuizAnswer(selectedIndex) {

    const question = CONFIG.quiz[activeQuizIndex];

    const options = $$(".quiz-option");

    options.forEach(button => {
        button.disabled = true;
    });

    const correct = selectedIndex === question.answer;

    options[question.answer].classList.add("correct");

    if (correct) {

        currentQuizScore++;

        $("#quiz-feedback").textContent =
            question.correct;

    } else {

        options[selectedIndex].classList.add("wrong");

        $("#quiz-feedback").textContent =
            question.wrong;

    }

    $("#quiz-score").textContent = currentQuizScore;

    $("#quiz-progress-fill").style.width =
        ((activeQuizIndex + 1) / CONFIG.quiz.length * 100) + "%";

    $("#quiz-next").classList.remove("hidden");

}


function nextQuizQuestion() {

    activeQuizIndex++;

    if (activeQuizIndex >= CONFIG.quiz.length) {

        finishQuiz();

        return;

    }

    showQuizQuestion();

}


function finishQuiz() {

    $("#quiz-question").textContent =
        "Quiz completed! 💗";

    $("#quiz-options").innerHTML = "";

    $("#quiz-feedback").textContent =
        `You got ${currentQuizScore} out of ${CONFIG.quiz.length}! ${
            currentQuizScore === CONFIG.quiz.length
                ? "Perfect score! You know us so well! 🥹"
                : "Not bad, Motulu! More memories to make!"
        }`;

    $("#quiz-next").classList.add("hidden");

    $("#quiz-start").classList.remove("hidden");

    $("#quiz-start").textContent = "Play quiz again ↻";

    if (currentQuizScore > STORAGE.data.quizBest) {

        STORAGE.data.quizBest = currentQuizScore;

        STORAGE.save();

    }

    unlockAchievement("quiz");

    if (currentQuizScore === CONFIG.quiz.length) {
        celebrate(120);
    }

}


$("#quiz-start").addEventListener("click", startQuiz);

$("#quiz-next").addEventListener("click", nextQuizQuestion);


/* ============================================================
   16. GAME FOUR — SCRATCH CARD
============================================================ */

const scratchCanvas = $("#scratch-canvas");

const scratchContext =
    scratchCanvas.getContext("2d", { willReadFrequently: true });


function setupScratchCard() {

    const rect = scratchCanvas.getBoundingClientRect();

    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    scratchCanvas.width = rect.width * ratio;
    scratchCanvas.height = rect.height * ratio;

    scratchContext.setTransform(ratio, 0, 0, ratio, 0, 0);

    scratchContext.globalCompositeOperation = "source-over";

    const gradient = scratchContext.createLinearGradient(
        0, 0, rect.width, rect.height
    );

    gradient.addColorStop(0, "#f5a6bd");
    gradient.addColorStop(0.5, "#d8b7ee");
    gradient.addColorStop(1, "#f8c8da");

    scratchContext.fillStyle = gradient;

    scratchContext.fillRect(0, 0, rect.width, rect.height);

    scratchContext.fillStyle = "white";

    scratchContext.font = "600 15px Poppins";

    scratchContext.textAlign = "center";

    scratchContext.fillText(
        "Scratch here ♡",
        rect.width / 2,
        rect.height / 2
    );

    scratchContext.globalCompositeOperation = "destination-out";

    scratchRevealed = false;

}


function scratchAt(event) {

    if (scratchRevealed || !scratchActive) return;

    const rect = scratchCanvas.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    scratchContext.beginPath();

    scratchContext.arc(x, y, 19, 0, Math.PI * 2);

    scratchContext.fill();

    checkScratchProgress();

}


function checkScratchProgress() {

    const imageData = scratchContext.getImageData(
        0,
        0,
        scratchCanvas.width,
        scratchCanvas.height
    );

    const pixels = imageData.data;

    let cleared = 0;

    for (let i = 3; i < pixels.length; i += 4) {

        if (pixels[i] < 20) cleared++;

    }

    const percentage = cleared / (pixels.length / 4);

    if (percentage > 0.45) {

        scratchRevealed = true;

        scratchContext.clearRect(
            0,
            0,
            scratchCanvas.width,
            scratchCanvas.height
        );

        $("#scratch-message").classList.add("revealed");

        unlockAchievement("scratch");

        celebrate(100);

    }

}


scratchCanvas.addEventListener("pointerdown", event => {

    scratchActive = true;

    scratchCanvas.setPointerCapture(event.pointerId);

    scratchAt(event);

});


scratchCanvas.addEventListener("pointermove", scratchAt);

scratchCanvas.addEventListener("pointerup", () => {
    scratchActive = false;
});

scratchCanvas.addEventListener("pointercancel", () => {
    scratchActive = false;
});


$("#reset-scratch").addEventListener("click", setupScratchCard);


setupScratchCard();


/* ============================================================
   17. GAME FIVE — SPIN THE WHEEL
============================================================ */

const wheelCanvas = $("#surprise-wheel");

const wheelContext = wheelCanvas.getContext("2d");

const wheelColors = [
    "#f6b5cb",
    "#d5c4f7",
    "#ffe2c6",
    "#eeb5d0",
    "#cbb8ed",
    "#ffd4df"
];


function drawWheel() {

    const size = wheelCanvas.width;

    const center = size / 2;

    const radius = center - 8;

    const segmentAngle =
        (Math.PI * 2) / CONFIG.wheelPrizes.length;

    wheelContext.clearRect(0, 0, size, size);

    CONFIG.wheelPrizes.forEach((prize, index) => {

        const start = index * segmentAngle;
        const end = start + segmentAngle;

        wheelContext.beginPath();

        wheelContext.moveTo(center, center);

        wheelContext.arc(
            center,
            center,
            radius,
            start,
            end
        );

        wheelContext.closePath();

        wheelContext.fillStyle = wheelColors[index];

        wheelContext.fill();

        wheelContext.strokeStyle = "white";
        wheelContext.lineWidth = 3;

        wheelContext.stroke();

        wheelContext.save();

        wheelContext.translate(center, center);

        wheelContext.rotate(start + segmentAngle / 2);

        wheelContext.textAlign = "right";

        wheelContext.fillStyle = "#493443";

        wheelContext.font = "bold 11px Poppins";

        wheelContext.fillText(
            prize,
            radius - 15,
            4
        );

        wheelContext.restore();

    });

    wheelContext.beginPath();

    wheelContext.arc(center, center, 24, 0, Math.PI * 2);

    wheelContext.fillStyle = "#fff";

    wheelContext.fill();

    wheelContext.strokeStyle = "#e8b6ca";
    wheelContext.lineWidth = 3;

    wheelContext.stroke();

    wheelContext.fillStyle = "#e879a0";

    wheelContext.font = "22px serif";

    wheelContext.textAlign = "center";
    wheelContext.textBaseline = "middle";

    wheelContext.fillText("♥", center, center);

}


function spinWheel() {

    if (wheelSpinning) return;

    wheelSpinning = true;

    $("#spin-wheel").disabled = true;

    $("#wheel-result").textContent = "Spinning your surprise... ✨";

    const segmentAngle =
        360 / CONFIG.wheelPrizes.length;

    const prizeIndex = Math.floor(
        Math.random() * CONFIG.wheelPrizes.length
    );

    const desiredAngle =
        360 - (prizeIndex * segmentAngle + segmentAngle / 2);

    const currentAngle =
        ((wheelRotation % 360) + 360) % 360;

    const extraSpins = 360 * 5;

    const adjustment =
        (desiredAngle - currentAngle + 360) % 360;

    wheelRotation += extraSpins + adjustment;

    wheelCanvas.style.transition =
        "transform 5s cubic-bezier(0.15, 0.75, 0.15, 1)";

    wheelCanvas.style.transform =
        `rotate(${wheelRotation}deg)`;

    setTimeout(() => {

        wheelSpinning = false;

        $("#spin-wheel").disabled = false;

        const prize = CONFIG.wheelPrizes[prizeIndex];

        $("#wheel-result").textContent =
            `Your surprise: ${prize}`;

        STORAGE.data.wheelSpins++;

        STORAGE.save();

        unlockAchievement("wheel");

        celebrate(90);

    }, 5200);

}


$("#spin-wheel").addEventListener("click", spinWheel);

drawWheel();


/* ============================================================
   18. SURPRISE GIFT BOXES
============================================================ */

const giftButtons = $$(".gift-box");

giftButtons.forEach(button => {

    button.addEventListener("click", () => {

        const index = Number(button.dataset.gift);

        const gift = CONFIG.gifts[index];

        if (!gift) return;

        const isNew =
            !STORAGE.data.unlockedGifts.includes(index);

        if (isNew) {

            STORAGE.data.unlockedGifts.push(index);

            STORAGE.save();

        }

        $("#gift-content").innerHTML = `
            <div style="font-size:55px">${gift.emoji}</div>
            <h3 style="font-family:Playfair Display,serif;font-size:26px;margin:15px 0;color:#493443">
                ${gift.title}
            </h3>
            <p style="font-size:13px;line-height:2;color:#927b8c">
                ${gift.message}
            </p>
        `;

        $("#gift-reveal").classList.remove("hidden");

        if (isNew) {
            celebrate(60);
        }

        if (
            STORAGE.data.unlockedGifts.length ===
            CONFIG.gifts.length
        ) {
            unlockAchievement("gifts");
        }

        $("#gift-reveal").scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "center"
        });

    });

});


$("#gift-close").addEventListener("click", () => {

    $("#gift-reveal").classList.add("hidden");

});


/* ============================================================
   19. RUNAWAY KISS BUTTON
============================================================ */

const kissButton = $("#kiss-button");

const kissPlayground = $(".kiss-playground");


function dodgeKissButton(event) {

    if (kissAttempts >= 5) return;

    kissAttempts++;

    const rect = kissPlayground.getBoundingClientRect();

    const buttonRect = kissButton.getBoundingClientRect();

    const maxX = Math.max(0, rect.width - buttonRect.width);

    const maxY = Math.max(0, rect.height - buttonRect.height);

    const randomX = Math.random() * maxX;

    const randomY = Math.random() * maxY;

    kissButton.style.position = "absolute";

    kissButton.style.left = randomX + "px";

    kissButton.style.top = randomY + "px";

    kissButton.style.margin = "0";

    if (kissAttempts < 5) {

        $("#kiss-message").textContent =
            `Hehe! Try again! ${kissAttempts}/5 😜`;

    } else {

        kissButton.style.left = "50%";
        kissButton.style.top = "50%";

        kissButton.style.transform = "translate(-50%, -50%)";

        kissButton.textContent = "Okay, you win! 💗";

        $("#kiss-message").textContent =
            "Okay okay, you win, I'll wait until you're ready 😌💖";

    }

}


kissButton.addEventListener("pointerenter", event => {

    if (event.pointerType === "mouse") {
        dodgeKissButton(event);
    }

});


kissButton.addEventListener("pointerdown", event => {

    if (event.pointerType !== "mouse" && kissAttempts < 5) {

        event.preventDefault();

        dodgeKissButton(event);

    }

});


/* ============================================================
   20. LOVE LETTER ENVELOPE
============================================================ */

const letterText = CONFIG.loveLetter;

let letterOpened = false;


function openLetter() {

    if (letterOpened) return;

    letterOpened = true;

    $("#envelope").classList.add("open");

    $("#open-letter").disabled = true;

    $("#open-letter").textContent = "A letter from my heart ♡";

    const target = $("#letter-text");

    target.textContent = "";

    unlockAchievement("letter");

    const characters = [...letterText];

    let index = 0;

    function typeLetter() {

        if (index >= characters.length) return;

        target.textContent += characters[index];

        index++;

        setTimeout(
            typeLetter,
            characters[index - 1] === "\n" ? 120 : 22
        );

    }

    setTimeout(typeLetter, 1100);

    setTimeout(() => {
        celebrate(70);
    }, 900);

}


$("#open-letter").addEventListener("click", openLetter);


/* ============================================================
   21. 19 REASONS WHY I LOVE YOU
============================================================ */

function createReasons() {

    const grid = $("#reasons-grid");

    grid.innerHTML = "";

    let revealedReasons = 0;

    CONFIG.reasons.forEach((reason, index) => {

        const card = document.createElement("div");

        card.className = "reason-card";

        card.innerHTML = `
            <div class="reason-card-inner">

                <div class="reason-front">
                    <span>${index + 1}</span>
                    <small>Tap to reveal ♡</small>
                </div>

                <div class="reason-back">
                    ${reason}
                </div>

            </div>
        `;

        card.addEventListener("click", () => {

            if (!card.classList.contains("flipped")) {

                card.classList.add("flipped");

                revealedReasons++;

                if (revealedReasons === CONFIG.reasons.length) {

                    unlockAchievement("reasons");

                    celebrate(120);

                }

            } else {

                card.classList.remove("flipped");

            }

        });

        grid.appendChild(card);

    });

}


createReasons();


/* ============================================================
   22. MUSIC PLAYER
============================================================ */

const audio = $("#background-audio");

audio.src = CONFIG.songPath;

$("#song-title").textContent = CONFIG.songTitle;

$("#song-artist").textContent = CONFIG.songArtist;


function updateMusicButton() {

    const playing = !audio.paused;

    $("#music-play").innerHTML = playing
        ? '<i data-lucide="pause"></i>'
        : '<i data-lucide="play"></i>';

    $("#music-toggle").innerHTML = playing
        ? '<i data-lucide="volume-2"></i>'
        : '<i data-lucide="volume-x"></i>';

    if (window.lucide) lucide.createIcons();

}


async function playMusic() {

    try {

        await audio.play();

        audioReady = true;

        updateMusicButton();

    } catch (error) {

        console.info("Music could not autoplay. Use the play button.");

        updateMusicButton();

    }

}


function pauseMusic() {

    audio.pause();

    updateMusicButton();

}


$("#music-play").addEventListener("click", () => {

    if (audio.paused) playMusic();
    else pauseMusic();

});


$("#music-toggle").addEventListener("click", () => {

    if (audio.paused) playMusic();
    else pauseMusic();

});


$("#music-prev").addEventListener("click", () => {

    audio.currentTime = 0;

    playMusic();

});


$("#music-next").addEventListener("click", () => {

    audio.currentTime = 0;

    playMusic();

});


audio.addEventListener("play", updateMusicButton);

audio.addEventListener("pause", updateMusicButton);


function formatTime(time) {

    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);

    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;

}


audio.addEventListener("loadedmetadata", () => {

    $("#song-duration").textContent =
        formatTime(audio.duration);

});


audio.addEventListener("timeupdate", () => {

    if (!audio.duration) return;

    $("#song-current").textContent =
        formatTime(audio.currentTime);

    $("#music-seek").value =
        (audio.currentTime / audio.duration) * 100;

});


$("#music-seek").addEventListener("input", event => {

    if (audio.duration) {

        audio.currentTime =
            (Number(event.target.value) / 100) * audio.duration;

    }

});


/* ============================================================
   23. EASTER EGGS
============================================================ */

function showSecret(message, secretId) {

    $("#easter-message").textContent = message;

    $("#easter-reveal").classList.remove("hidden");

    STORAGE.secret(secretId);

    unlockAchievement("secret");

    bigCelebration();

}


function nameEasterEgg() {

    nameClickCount++;

    if (nameClickCount >= 5) {

        nameClickCount = 0;

        showSecret(
            CONFIG.secrets.nameClicks,
            "name"
        );

    }

}


$("#typing-name").addEventListener("click", nameEasterEgg);


/* KEYWORD: 28AUG */

let typedKeys = "";

document.addEventListener("keydown", event => {

    if (event.key.length !== 1) return;

    typedKeys += event.key.toLowerCase();

    typedKeys = typedKeys.slice(-20);

    if (typedKeys.endsWith("28aug")) {

        showSecret(
            CONFIG.secrets.august,
            "august"
        );

        typedKeys = "";

    }

});


/* KONAMI CODE */

const konamiCode = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a"
];

let konamiIndex = 0;


document.addEventListener("keydown", event => {

    const key = event.key.length === 1
        ? event.key.toLowerCase()
        : event.key;

    if (key === konamiCode[konamiIndex]) {

        konamiIndex++;

    } else {

        konamiIndex = 0;

    }

    if (konamiIndex === konamiCode.length) {

        showSecret(
            CONFIG.secrets.konami,
            "konami"
        );

        konamiIndex = 0;

    }

});


/* TINY HIDDEN HEART */

$(".hero-heart").addEventListener("click", () => {

    showSecret(
        CONFIG.secrets.hiddenHeart,
        "heart"
    );

});


/* ============================================================
   24. DAILY SURPRISE
============================================================ */

function showDailySurprise() {

    const messages = CONFIG.dailyMessages;

    const visit = STORAGE.data.visits;

    const index = (visit * 3) % messages.length;

    $("#daily-message").textContent = messages[index];

    STORAGE.data.visits++;

    STORAGE.save();

}


showDailySurprise();


/* ============================================================
   25. HEART CURSOR TRAIL & MOBILE TAP EFFECTS
============================================================ */

let lastCursorHeart = 0;

document.addEventListener("pointermove", event => {

    if (event.pointerType !== "mouse") return;

    if (reducedMotion) return;

    const now = Date.now();

    if (now - lastCursorHeart < 100) return;

    lastCursorHeart = now;

    const heart = document.createElement("span");

    heart.className = "heart-cursor";

    heart.textContent = "♥";

    heart.style.left = event.clientX + "px";

    heart.style.top = event.clientY + "px";

    $("#cursor-trail").appendChild(heart);

    setTimeout(() => heart.remove(), 850);

});


document.addEventListener("pointerdown", event => {

    if (event.pointerType === "mouse") return;

    if (event.target.closest("button, a, input")) return;

    const heart = document.createElement("span");

    heart.className = "tap-heart";

    heart.textContent = "♡";

    heart.style.left = event.clientX + "px";

    heart.style.top = event.clientY + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 850);

    const ripple = document.createElement("span");

    ripple.className = "tap-ripple";

    ripple.style.left = event.clientX + "px";

    ripple.style.top = event.clientY + "px";

    document.body.appendChild(ripple);

    setTimeout(() => ripple.remove(), 650);

});


/* ============================================================
   26. SCROLL PROGRESS & ACTIVE NAVIGATION
============================================================ */

function updateScrollProgress() {

    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    $("#progress-bar").style.width = progress + "%";

}


window.addEventListener("scroll", updateScrollProgress, {
    passive: true
});


const navigationLinks = $$(".nav-links a");

const observedSections = navigationLinks
    .map(link => $(link.getAttribute("href")))
    .filter(Boolean);


if ("IntersectionObserver" in window) {

    const navObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            navigationLinks.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );

            });

        });

    }, {
        rootMargin: "-30% 0px -60% 0px"
    });

    observedSections.forEach(section => {
        navObserver.observe(section);
    });

}


/* ============================================================
   27. GRAND FINALE — CANVAS FIREWORKS
============================================================ */

const fireworksCanvas = $("#fireworks-canvas");

const fireworksContext =
    fireworksCanvas.getContext("2d");

let fireworks = [];
let particles = [];

let finaleObserver = null;


function resizeFireworks() {

    const rect = fireworksCanvas.getBoundingClientRect();

    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    fireworksCanvas.width = rect.width * ratio;
    fireworksCanvas.height = rect.height * ratio;

    fireworksContext.setTransform(ratio, 0, 0, ratio, 0, 0);

}


function createFirework() {

    const rect = fireworksCanvas.getBoundingClientRect();

    const x = 50 + Math.random() * Math.max(1, rect.width - 100);

    const y = 50 + Math.random() * Math.max(1, rect.height * 0.55);

    const hue = Math.random() * 360;

    const count = 35 + Math.floor(Math.random() * 25);

    for (let i = 0; i < count; i++) {

        const angle = (Math.PI * 2 * i) / count;

        const speed = 1 + Math.random() * 3;

        particles.push({

            x,
            y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            alpha: 1,

            hue,

            radius: 1 + Math.random() * 2

        });

    }

}


function animateFireworks() {

    if (!fireworksActive) return;

    const rect = fireworksCanvas.getBoundingClientRect();

    fireworksContext.clearRect(
        0,
        0,
        rect.width,
        rect.height
    );

    if (Math.random() < 0.035) {
        createFirework();
    }

    particles.forEach((particle, index) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += 0.015;

        particle.alpha -= 0.009;

        fireworksContext.beginPath();

        fireworksContext.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        fireworksContext.fillStyle =
            `hsla(${particle.hue}, 85%, 75%, ${particle.alpha})`;

        fireworksContext.fill();

        if (particle.alpha <= 0) {
            particles.splice(index, 1);
        }

    });

    fireworksFrame =
        requestAnimationFrame(animateFireworks);

}


function startFireworks() {

    if (fireworksActive || reducedMotion) return;

    fireworksActive = true;

    resizeFireworks();

    animateFireworks();

}


function stopFireworks() {

    fireworksActive = false;

    if (fireworksFrame) {
        cancelAnimationFrame(fireworksFrame);
    }

    fireworksContext.clearRect(
        0,
        0,
        fireworksCanvas.width,
        fireworksCanvas.height
    );

}


if ("IntersectionObserver" in window) {

    finaleObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                startFireworks();

                if (!STORAGE.data.achievements.includes("finale")) {

                    unlockAchievement("finale");

                }

            } else {

                stopFireworks();

            }

        });

    }, {
        threshold: 0.25
    });

    finaleObserver.observe($("#finale"));

}


window.addEventListener("resize", () => {

    if (fireworksActive) resizeFireworks();

    if (scratchCanvas) setupScratchCard();

});


/* ============================================================
   28. REPLAY JOURNEY
============================================================ */

$("#replay-journey").addEventListener("click", () => {

    stopFireworks();

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
    });

    kissAttempts = 0;

    kissButton.textContent = "Give Motulu a kiss 😘";

    kissButton.style.position = "relative";

    kissButton.style.left = "auto";
    kissButton.style.top = "auto";

    kissButton.style.transform = "none";

    $("#kiss-message").textContent =
        "Hehe, try catching this button!";

    setTimeout(() => {

        bigCelebration();

    }, 800);

});


/* ============================================================
   29. GLOBAL MODAL
============================================================ */

function closeModal() {

    $("#global-modal").classList.add("hidden");

}


$("#modal-close").addEventListener("click", closeModal);


$("#global-modal").addEventListener("click", event => {

    if (event.target.id === "global-modal") {
        closeModal();
    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeModal();

    }

});


/* ============================================================
   30. SMOOTH NAVIGATION
============================================================ */

$$('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const target = $(link.getAttribute("href"));

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start"
        });

    });

});


/* ============================================================
   31. BIRTHDAY CELEBRATION INITIALIZATION
============================================================ */

function initializeBirthdayWebsite() {

    // Apply personalized music details.
    $("#song-title").textContent = CONFIG.songTitle;

    $("#song-artist").textContent = CONFIG.songArtist;

    // Apply personalized birthday description.
    document.title =
        `For ${CONFIG.herName} ♡ | Happy ${CONFIG.herAge}th Birthday`;

    // Render achievements.
    renderAchievements();

    // Display stored high scores.
    $("#best-score").textContent =
        STORAGE.data.bestScore;

    // Restore gallery paths from configuration.
    CONFIG.photos.forEach((path, index) => {

        const image = galleryCards[index]?.querySelector("img");

        if (image) {

            image.src = path;

            galleryCards[index].dataset.image = path;

        }

    });

    // Initial progress bar.
    updateScrollProgress();

}


initializeBirthdayWebsite();


/* ============================================================
   32. CLEANUP & SAFETY
============================================================ */

window.addEventListener("pagehide", () => {

    stopMicrophone();

    if (catchInterval) clearInterval(catchInterval);

    if (catchSpawn) clearInterval(catchSpawn);

    if (catchFrame) cancelAnimationFrame(catchFrame);

    stopFireworks();

});


/* ============================================================
   END OF SARU'S BIRTHDAY WEBSITE ENGINE
============================================================ */
