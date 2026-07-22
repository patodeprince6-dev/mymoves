/* ==========================================================================
   1. SYSTEM GLOBAL CONFIGURATION & DATA STORAGE
   ========================================================================== */
const TARGET_PIN = "2094";
let currentInput = "";
const MAX_PIN_LENGTH = 4;

// Magical particle density configurations
const PETAL_INTERVAL_MS = 600; 
const SPARKLE_INTERVAL_MS = 250; 
const PETALS_POOL = ['🌹', '❤️', '🌸', '✨'];

/* ==========================================================================
   2. PIN INTERACTION & LOGIC ENGINE
   ========================================================================== */
function pressKey(number) {
    if (currentInput.length >= MAX_PIN_LENGTH) return;
    
    currentInput += number;
    updatePinDisplay();

    if (currentInput.length === MAX_PIN_LENGTH) {
        // Short system stall to let the user visually see the final dot fill
        setTimeout(verifyPIN, 200);
    }
}

function backspace() {
    if (currentInput.length > 0) {
        currentInput = currentInput.slice(0, -1);
        updatePinDisplay();
    }
}

function clearPIN() {
    currentInput = "";
    updatePinDisplay();
    hideError();
}

function updatePinDisplay() {
    for (let i = 0; i < MAX_PIN_LENGTH; i++) {
        const dot = document.getElementById(`dot-${i}`);
        if (dot) {
            if (i < currentInput.length) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        }
    }
}

/* ==========================================================================
   3. VERIFICATION, MUSIC INITIALIZATION & TRANSITIONS
   ========================================================================== */
function verifyPIN() {
    if (currentInput === TARGET_PIN) {
        handleSuccessfulUnlock();
    } else {
        handleIncorrectPIN();
    }
}

function handleSuccessfulUnlock() {
    hideError();
    
    // 1. Audio Wake/Play Initialization
    const bgAudio = document.getElementById('bg-music');
    if (bgAudio) {
        // Store music status so upcoming pages know to keep playing
        localStorage.setItem('romantic_music_playing', 'true');
        
        // Attempt immediate playback across strict browser models
        bgAudio.play().catch(error => {
            console.log("Browser audio autoplay restriction hit: ", error);
        });
    }

    // 2. Cinematic Page Fade Out Transition
    const lockBox = document.querySelector('.lock-container');
    if (lockBox) {
        lockBox.classList.add('fade-out');
    }

    // Route smoothly to the Main Menu Screen
    setTimeout(() => {
        window.location.href = "menu.html";
    }, 800);
}

function handleIncorrectPIN() {
    const lockBox = document.querySelector('.lock-container');
    const errorTxt = document.getElementById('error-txt');
    
    if (lockBox) {
        lockBox.classList.add('shake');
        // Clear the shake class immediately after animation finishes
        setTimeout(() => lockBox.classList.remove('shake'), 400);
    }
    
    if (errorTxt) {
        errorTxt.classList.add('show');
    }
    
    clearPIN();
}

function hideError() {
    const errorTxt = document.getElementById('error-txt');
    if (errorTxt) {
        errorTxt.classList.remove('show');
    }
}

/* ==========================================================================
   4. MAGICAL RENDERING ENGINE (PETALS & SPARKLES)
   ========================================================================== */
function createMagicalAtmosphere() {
    const canvas = document.getElementById('particles');
    if (!canvas) return;

    // Routine loop generator for Falling Petals
    setInterval(() => {
        const petal = document.createElement('div');
        petal.classList.add('magical-petal');
        
        // Randomize placement assets
        petal.innerText = PETALS_POOL[Math.floor(Math.random() * PETALS_POOL.length)];
        petal.style.left = Math.random() * 100 + 'vw';
        petal.style.fontSize = (Math.random() * 0.8 + 0.8) + 'rem';
        
        // Randomize animation dynamics
        const duration = Math.random() * 4 + 5; // 5s to 9s
        petal.style.animationDuration = duration + 's';
        
        canvas.appendChild(petal);
        
        // Cleanup memory footprint
        setTimeout(() => petal.remove(), duration * 1000);
    }, PETAL_INTERVAL_MS);

    // Routine loop generator for Floating Upward Sparks
    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.classList.add('magical-sparkle');
        
        sparkle.style.left = Math.random() * 100 + 'vw';
        const size = Math.random() * 3 + 2; 
        sparkle.style.width = size + 'px';
        sparkle.style.height = size + 'px';
        
        const duration = Math.random() * 3 + 4; // 4s to 7s
        sparkle.style.animationDuration = duration + 's';
        
        canvas.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), duration * 1000);
    }, SPARKLE_INTERVAL_MS);
}

// Kick off atmospheric generator as soon as DOM scripts map safely
document.addEventListener("DOMContentLoaded", () => {
    createMagicalAtmosphere();
});
