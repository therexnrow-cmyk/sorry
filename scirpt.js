// ==========================================================================
// 1. Background Heart Particle Generator
// ==========================================================================
function spawnBackgroundHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-stream');
    
    // Mix of different romantic emojis
    const heartSymbols = ['❤️', '💖', '💝', '💕', '✨', '🌸'];
    heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    
    // Randomize horizontal positioning, animation speed, and sizing
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 2.5) + 3 + "s"; // 3s to 5.5s
    heart.style.fontSize = (Math.random() * 15) + 15 + "px"; // 15px to 30px
    
    document.body.appendChild(heart);
    
    // Clean up elements from DOM after they float off-screen
    setTimeout(() => heart.remove(), 5500);
}

// Start generating soft background hearts every 350ms
let heartInterval = setInterval(spawnBackgroundHeart, 350);

// ==========================================================================
// 2. Dynamic Typing Effect
// ==========================================================================
// Feel free to customize this letter to match exactly what you want to say!
const apologyParagraph = "I hate that I made things rough between us. You matter more to me than anything else, and I want to fix this. Please let me make it up to you?";
let charIndex = 0;

function typeWriterEffect() {
    if (charIndex < apologyParagraph.length) {
        document.getElementById("typedText").innerHTML += apologyParagraph.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriterEffect, 40); // Typing speed in milliseconds
    } else {
        // Hide the typing blinking cursor line once finished typing
        document.getElementById("textCursor").style.display = "none";
    }
}

// Start typing shortly after the page renders
setTimeout(typeWriterEffect, 600);

// ==========================================================================
// 3. The Runaway "No" Button Trap
// ==========================================================================
const evadeBtn = document.getElementById('evadeBtn');

function escapeButton() {
    // Keep the boundary offsets safe so the button doesn't clip out of the screen
    const safeWidth = window.innerWidth - evadeBtn.offsetWidth - 50;
    const safeHeight = window.innerHeight - evadeBtn.offsetHeight - 50;
    
    // Generate random coordinates within the safe viewport boundaries
    const randomX = Math.max(20, Math.random() * safeWidth);
    const randomY = Math.max(20, Math.random() * safeHeight);
    
    // Reposition the button out of reach
    evadeBtn.style.position = 'fixed';
    evadeBtn.style.left = `${randomX}px`;
    evadeBtn.style.top = `${randomY}px`;
}

// Triggers whenever mouse moves over it or a finger taps it on smartphones
evadeBtn.addEventListener('mouseenter', escapeButton);
evadeBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Stop mobile ghost clicks
    escapeButton();
});

// ==========================================================================
// 4. Success State Strategy (When she clicks "Forgive Me?")
// ==========================================================================
document.getElementById('acceptBtn').addEventListener('click', () => {
    // Dynamically reconfigure the current layout container to show forgiveness state
    document.getElementById('avatarEmoji').className = "heart-burst";
    document.getElementById('avatarEmoji').innerText = "💝";
    
    document.getElementById('mainHeading').innerText = "Thank You!";
    document.getElementById('typedText').innerText = "You have the kindest heart ever. I love you to pieces and won't let you down! 🥰";
    
    // Hide the action button cluster panel cleanly
    document.getElementById('actionPanel').classList.add('hide');
    
    // Fire off a massive explosion of hearts in the background!
    clearInterval(heartInterval);
    heartInterval = setInterval(spawnBackgroundHeart, 90);
});