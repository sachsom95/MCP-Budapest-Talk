// Slide 12: "The Token Math"
// ============================

let tokenMathAnimationRunning = false;
let hasStartedSlide12 = false;

// Play the token math animation
async function playTokenMathAnimation() {
    if (tokenMathAnimationRunning) return;
    tokenMathAnimationRunning = true;

    const btn = document.getElementById('playTokenMathBtn');
    if (btn) {
        btn.disabled = true;
        btn.style.opacity = '0.5';
    }

    // Reset first
    resetSlide12State();
    await delay(200);

    // Phase 1: Animate rows appearing with increasing intensity
    const rows = document.querySelectorAll('.token-math-row');
    for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        row.style.opacity = '1';
        row.style.transform = 'translateX(0)';

        // Add slight shake to last row
        if (i === rows.length - 1) {
            row.style.animation = 'shake 0.5s ease-in-out';
        }

        await delay(400);
    }

    await delay(300);

    // Phase 2: Show warning banner
    const warning = document.querySelector('.token-math-warning');
    if (warning) {
        warning.style.opacity = '1';
        warning.style.transform = 'translateY(0)';
        warning.style.animation = 'pulse-border 2s ease-in-out infinite';
    }

    await delay(400);

    // Phase 3: Show impact cards
    const impactCards = document.querySelectorAll('.token-impact-card');
    for (let i = 0; i < impactCards.length; i++) {
        const card = impactCards[i];
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
        await delay(150);
    }

    // Re-enable button
    if (btn) {
        btn.disabled = false;
        btn.style.opacity = '1';
        const btnText = btn.querySelector('span');
        if (btnText) btnText.textContent = 'Replay';
    }

    tokenMathAnimationRunning = false;
}

// Reset slide state
function resetSlide12State() {
    // Reset rows
    const rows = document.querySelectorAll('.token-math-row');
    rows.forEach(row => {
        row.style.opacity = '0';
        row.style.transform = 'translateX(-20px)';
        row.style.animation = 'none';
    });

    // Reset warning
    const warning = document.querySelector('.token-math-warning');
    if (warning) {
        warning.style.opacity = '0';
        warning.style.transform = 'translateY(20px)';
        warning.style.animation = 'none';
    }

    // Reset impact cards
    const impactCards = document.querySelectorAll('.token-impact-card');
    impactCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
    });

    // Reset button
    const btn = document.getElementById('playTokenMathBtn');
    if (btn) {
        btn.disabled = false;
        btn.style.opacity = '1';
        const btnText = btn.querySelector('span');
        if (btnText) btnText.textContent = 'Calculate';
    }
}

// Initialize observer for slide 12
function initSlide12Observer() {
    const slide12 = document.getElementById('slide-12');
    if (!slide12) return;

    const observer = new MutationObserver((mutations) => {
        if (slide12.classList.contains('active')) {
            if (!hasStartedSlide12) {
                resetSlide12State();
                hasStartedSlide12 = true;
            }
        } else {
            hasStartedSlide12 = false;
            tokenMathAnimationRunning = false;
        }
    });

    observer.observe(slide12, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Add pulse border animation
const pulseBorderStyle = document.createElement('style');
pulseBorderStyle.textContent = `
    @keyframes pulse-border {
        0%, 100% {
            border-color: rgba(255, 69, 58, 0.3);
            box-shadow: 0 0 20px rgba(255, 69, 58, 0.1);
        }
        50% {
            border-color: rgba(255, 69, 58, 0.6);
            box-shadow: 0 0 40px rgba(255, 69, 58, 0.3);
        }
    }
`;
document.head.appendChild(pulseBorderStyle);
