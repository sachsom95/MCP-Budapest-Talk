// Slide 8: "Tool Definitions Overload Context"
// =============================================

let toolDefAnimationRunning = false;
let hasStartedSlide8 = false;

// Token values for context blocks
const contextTokens = [1000, 7500, 2000, 50000, 50];

// Play the tool definition animation
async function playToolDefinitionAnimation() {
    if (toolDefAnimationRunning) return;
    toolDefAnimationRunning = true;

    const btn = document.getElementById('playToolDefBtn');
    if (btn) {
        btn.disabled = true;
        btn.style.opacity = '0.5';
    }

    // Reset first
    resetSlide8State();
    await delay(200);

    // Phase 1: Animate code lines appearing
    const codeLines = document.querySelectorAll('.tool-code-line');
    for (let i = 0; i < codeLines.length; i++) {
        const line = codeLines[i];
        line.style.opacity = '1';
        line.style.transform = 'translateX(0)';
        await delay(100);
    }

    await delay(400);

    // Phase 2: Animate token math rows
    const mathRows = document.querySelectorAll('.token-math-row');
    for (let i = 0; i < mathRows.length; i++) {
        const row = mathRows[i];
        row.style.opacity = '1';
        await delay(400);
    }

    await delay(300);

    // Phase 3: Show warning
    const warning = document.querySelector('.token-warning');
    if (warning) {
        warning.style.opacity = '1';
        warning.style.transform = 'translateY(0)';
        // Add shake effect
        warning.style.animation = 'shake 0.5s ease-in-out';
    }

    await delay(500);

    // Phase 4: Animate context blocks
    const contextBlocks = document.querySelectorAll('.context-block');
    let runningTotal = 0;
    const totalDisplay = document.getElementById('totalContextTokens');

    for (let i = 0; i < contextBlocks.length; i++) {
        const block = contextBlocks[i];
        block.style.opacity = '1';
        block.style.transform = 'scaleY(1)';

        // Update running total
        runningTotal += contextTokens[i];
        if (totalDisplay) {
            await animateNumber(totalDisplay, runningTotal);
        }

        await delay(200);
    }

    await delay(300);

    // Phase 5: Show insight
    const insight = document.querySelector('.context-insight');
    if (insight) {
        insight.style.opacity = '1';
    }

    // Re-enable button
    if (btn) {
        btn.disabled = false;
        btn.style.opacity = '1';
        const btnText = btn.querySelector('span');
        if (btnText) btnText.textContent = 'Replay';
    }

    toolDefAnimationRunning = false;
}

// Animate a number counting up
async function animateNumber(element, targetValue) {
    const startValue = parseInt(element.textContent.replace(/,/g, '').replace(' tokens', '')) || 0;
    const duration = 300;
    const startTime = Date.now();

    return new Promise((resolve) => {
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.round(startValue + (targetValue - startValue) * easedProgress);

            element.textContent = currentValue.toLocaleString() + ' tokens';

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                resolve();
            }
        };
        requestAnimationFrame(animate);
    });
}

// Reset slide state
function resetSlide8State() {
    // Reset code lines
    const codeLines = document.querySelectorAll('.tool-code-line');
    codeLines.forEach(line => {
        line.style.opacity = '0';
        line.style.transform = 'translateX(-10px)';
    });

    // Reset math rows
    const mathRows = document.querySelectorAll('.token-math-row');
    mathRows.forEach(row => {
        row.style.opacity = '0';
    });

    // Reset warning
    const warning = document.querySelector('.token-warning');
    if (warning) {
        warning.style.opacity = '0';
        warning.style.transform = 'translateY(10px)';
        warning.style.animation = 'none';
    }

    // Reset context blocks
    const contextBlocks = document.querySelectorAll('.context-block');
    contextBlocks.forEach(block => {
        block.style.opacity = '0';
        block.style.transform = 'scaleY(0)';
    });

    // Reset total
    const totalDisplay = document.getElementById('totalContextTokens');
    if (totalDisplay) {
        totalDisplay.textContent = '0 tokens';
    }

    // Reset insight
    const insight = document.querySelector('.context-insight');
    if (insight) {
        insight.style.opacity = '0';
    }

    // Reset button
    const btn = document.getElementById('playToolDefBtn');
    if (btn) {
        btn.disabled = false;
        btn.style.opacity = '1';
        const btnText = btn.querySelector('span');
        if (btnText) btnText.textContent = 'Show Definition';
    }
}

// Initialize observer for slide 8
function initSlide8Observer() {
    const slide8 = document.getElementById('slide-8');
    if (!slide8) return;

    const observer = new MutationObserver((mutations) => {
        if (slide8.classList.contains('active')) {
            if (!hasStartedSlide8) {
                resetSlide8State();
                hasStartedSlide8 = true;
            }
        } else {
            hasStartedSlide8 = false;
            toolDefAnimationRunning = false;
        }
    });

    observer.observe(slide8, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Add shake animation
const shakeStyle8 = document.createElement('style');
shakeStyle8.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateY(0) translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateY(0) translateX(-3px); }
        20%, 40%, 60%, 80% { transform: translateY(0) translateX(3px); }
    }
`;
document.head.appendChild(shakeStyle8);
