// Slide 11: "Anatomy of a Tool Definition"
// =========================================

let toolAnatomyAnimationRunning = false;
let hasStartedSlide11 = false;

// Play the tool anatomy animation
async function playToolAnatomyAnimation() {
    if (toolAnatomyAnimationRunning) return;
    toolAnatomyAnimationRunning = true;

    const btn = document.getElementById('playToolAnatomyBtn');
    if (btn) {
        btn.disabled = true;
        btn.style.opacity = '0.5';
    }

    // Reset first
    resetSlide11State();
    await delay(200);

    // Phase 1: Animate code lines appearing one by one
    const codeLines = document.querySelectorAll('#slide-11 .tool-code-line');
    for (let i = 0; i < codeLines.length; i++) {
        const line = codeLines[i];
        line.style.opacity = '1';
        line.style.transform = 'translateX(0)';
        await delay(80);
    }

    await delay(400);

    // Phase 2: Show warning
    const warning = document.querySelector('.tool-anatomy-warning');
    if (warning) {
        warning.style.opacity = '1';
        warning.style.transform = 'translateY(0)';
        warning.style.animation = 'pulse-glow 2s ease-in-out infinite';
    }

    // Re-enable button
    if (btn) {
        btn.disabled = false;
        btn.style.opacity = '1';
        const btnText = btn.querySelector('span');
        if (btnText) btnText.textContent = 'Replay';
    }

    toolAnatomyAnimationRunning = false;
}

// Reset slide state
function resetSlide11State() {
    // Reset code lines
    const codeLines = document.querySelectorAll('#slide-11 .tool-code-line');
    codeLines.forEach(line => {
        line.style.opacity = '0';
        line.style.transform = 'translateX(-10px)';
    });

    // Reset warning
    const warning = document.querySelector('.tool-anatomy-warning');
    if (warning) {
        warning.style.opacity = '0';
        warning.style.transform = 'translateY(10px)';
        warning.style.animation = 'none';
    }

    // Reset button
    const btn = document.getElementById('playToolAnatomyBtn');
    if (btn) {
        btn.disabled = false;
        btn.style.opacity = '1';
        const btnText = btn.querySelector('span');
        if (btnText) btnText.textContent = 'Show Definition';
    }
}

// Initialize observer for slide 11
function initSlide11Observer() {
    const slide11 = document.getElementById('slide-11');
    if (!slide11) return;

    const observer = new MutationObserver((mutations) => {
        if (slide11.classList.contains('active')) {
            if (!hasStartedSlide11) {
                resetSlide11State();
                hasStartedSlide11 = true;
            }
        } else {
            hasStartedSlide11 = false;
            toolAnatomyAnimationRunning = false;
        }
    });

    observer.observe(slide11, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Add pulse glow animation
const pulseGlowStyle = document.createElement('style');
pulseGlowStyle.textContent = `
    @keyframes pulse-glow {
        0%, 100% { box-shadow: 0 0 20px rgba(255, 159, 10, 0.2); }
        50% { box-shadow: 0 0 30px rgba(255, 159, 10, 0.4); }
    }
`;
document.head.appendChild(pulseGlowStyle);
