const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const proposalContainer = document.getElementById('proposalContainer');
const successContainer = document.getElementById('successContainer');

let noClickCount = 0;
let hideTimeout;

// Function to move the "No" button to a random position
function moveNoButton() {
    const container = document.querySelector('.buttons-container');
    const containerRect = container.getBoundingClientRect();
    const buttonRect = noBtn.getBoundingClientRect();
    
    // Get random position within the viewport, but keep it visible
    const maxX = window.innerWidth - buttonRect.width - 50;
    const maxY = window.innerHeight - buttonRect.height - 50;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    // Apply random position
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transition = 'all 0.3s ease';
    
    // Add a bounce animation
    noBtn.style.animation = 'none';
    setTimeout(() => {
        noBtn.style.animation = 'bounceButton 0.5s ease';
    }, 10);
}

// Function to hide the "No" button temporarily
function hideNoButton() {
    noBtn.style.opacity = '0';
    noBtn.style.pointerEvents = 'none';
    noBtn.style.transform = 'scale(0)';
    
    setTimeout(() => {
        // Move to a new random position while hidden
        moveNoButton();
        
        // Show it again after a delay
        setTimeout(() => {
            noBtn.style.opacity = '1';
            noBtn.style.pointerEvents = 'auto';
            noBtn.style.transform = 'scale(1)';
        }, 1000);
    }, 300);
}

// Function to randomly hide the button sometimes
function randomHide() {
    if (Math.random() < 0.3) { // 30% chance to hide
        hideNoButton();
    }
}

// Add CSS animation for bounce effect
const style = document.createElement('style');
style.textContent = `
    @keyframes bounceButton {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.2);
        }
    }
`;
document.head.appendChild(style);

// "No" button click handler
noBtn.addEventListener('click', function(e) {
    e.preventDefault();
    noClickCount++;
    
    // Move the button to a random position
    moveNoButton();
    
    // Sometimes hide the button
    randomHide();
    
    // Make the button slightly smaller each time (but not too small)
    if (noClickCount < 5) {
        const currentScale = 1 - (noClickCount * 0.05);
        noBtn.style.transform = `scale(${currentScale})`;
    }
    
    // Add a shake animation
    noBtn.style.animation = 'shake 0.5s ease';
    setTimeout(() => {
        noBtn.style.animation = '';
    }, 500);
});

// Add shake animation
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-20px) rotate(-5deg); }
        75% { transform: translateX(20px) rotate(5deg); }
    }
`;
document.head.appendChild(shakeStyle);

// "Yes" button click handler
yesBtn.addEventListener('click', function() {
    // Hide proposal container with fade out
    proposalContainer.style.animation = 'fadeOut 0.45s ease-out';
    
    setTimeout(() => {
        proposalContainer.classList.add('hidden');
        
        // Show success container with a gentle fade in
        successContainer.classList.remove('hidden');
        successContainer.style.animation = 'fadeIn 0.9s ease-in';
    }, 450);
});

// Randomly move "No" button occasionally even without clicking
setInterval(() => {
    if (Math.random() < 0.1 && !proposalContainer.classList.contains('hidden')) {
        // Slightly nudge the button
        noBtn.style.transform = 'translate(' + (Math.random() * 20 - 10) + 'px, ' + (Math.random() * 20 - 10) + 'px)';
        setTimeout(() => {
            noBtn.style.transform = '';
        }, 500);
    }
}, 3000);

// On hover, immediately jump the "No" button to a new random location
noBtn.addEventListener('mouseenter', function() {
    if (!proposalContainer.classList.contains('hidden')) {
        moveNoButton();
    }
});
