// Slide 13: "Problem #1: Upfront Loading"
// ========================================

let upfrontAnimationRunning = false;
let hasStartedSlide13 = false;

// Play the upfront loading animation
async function playUpfrontAnimation() {
    if (upfrontAnimationRunning) return;
    upfrontAnimationRunning = true;

    const btn = document.getElementById('playUpfrontBtn');
    if (btn) {
        btn.disabled = true;
        btn.style.opacity = '0.5';
    }

    // Reset first
    resetSlide13State();
    await delay(200);

    // Phase 1: Show MCP servers appearing
    const servers = document.querySelectorAll('.mcp-server-box');
    for (const server of servers) {
        server.style.opacity = '1';
        server.style.transform = 'scale(1)';
        await delay(100);
    }

    await delay(300);

    // Phase 2: Show context window
    const contextBox = document.querySelector('.context-window-box');
    if (contextBox) {
        contextBox.style.opacity = '1';
    }

    await delay(200);

    // Phase 3: Show arrow
    const arrow = document.querySelector('.flow-arrow');
    if (arrow) {
        arrow.style.opacity = '1';
    }

    await delay(300);

    // Phase 4: Show user waiting
    const userWaiting = document.querySelector('.user-waiting');
    if (userWaiting) {
        userWaiting.style.opacity = '1';
    }

    await delay(200);

    // Phase 5: Animate context filling up with token count
    const fillBar = document.querySelector('.context-fill-bar');
    const tokenCount = document.querySelector('.context-token-count');

    if (fillBar && tokenCount) {
        tokenCount.style.opacity = '1';

        // Animate filling and counting
        const targetTokens = 75000;
        const duration = 2000;
        const steps = 50;
        const stepDuration = duration / steps;

        for (let i = 1; i <= steps; i++) {
            const progress = i / steps;
            const easeProgress = 1 - Math.pow(1 - progress, 3); // ease out

            const currentTokens = Math.round(targetTokens * easeProgress);
            const fillPercent = Math.min(70, easeProgress * 70); // Max 70% fill

            fillBar.style.height = `${fillPercent}%`;
            tokenCount.textContent = currentTokens.toLocaleString() + ' tokens';

            await delay(stepDuration);
        }
    }

    await delay(300);

    // Phase 6: Shake effect on context window
    if (contextBox) {
        contextBox.style.animation = 'shake 0.5s ease-in-out';
    }

    // Re-enable button
    if (btn) {
        btn.disabled = false;
        btn.style.opacity = '1';
        const btnText = btn.querySelector('span');
        if (btnText) btnText.textContent = 'Replay';
    }

    upfrontAnimationRunning = false;
}

// Reset slide state
function resetSlide13State() {
    // Reset servers
    const servers = document.querySelectorAll('.mcp-server-box');
    servers.forEach(server => {
        server.style.opacity = '0';
        server.style.transform = 'scale(0.8)';
    });

    // Reset context window
    const contextBox = document.querySelector('.context-window-box');
    if (contextBox) {
        contextBox.style.opacity = '0';
        contextBox.style.animation = 'none';
    }

    // Reset arrow
    const arrow = document.querySelector('.flow-arrow');
    if (arrow) {
        arrow.style.opacity = '0';
    }

    // Reset fill bar
    const fillBar = document.querySelector('.context-fill-bar');
    if (fillBar) {
        fillBar.style.height = '0%';
    }

    // Reset token count
    const tokenCount = document.querySelector('.context-token-count');
    if (tokenCount) {
        tokenCount.style.opacity = '0';
        tokenCount.textContent = '0 tokens';
    }

    // Reset user waiting
    const userWaiting = document.querySelector('.user-waiting');
    if (userWaiting) {
        userWaiting.style.opacity = '0';
    }

    // Reset button
    const btn = document.getElementById('playUpfrontBtn');
    if (btn) {
        btn.disabled = false;
        btn.style.opacity = '1';
        const btnText = btn.querySelector('span');
        if (btnText) btnText.textContent = 'See It Happen';
    }
}

// Initialize observer for slide 13
function initSlide13Observer() {
    const slide13 = document.getElementById('slide-13');
    if (!slide13) return;

    const observer = new MutationObserver((mutations) => {
        if (slide13.classList.contains('active')) {
            if (!hasStartedSlide13) {
                resetSlide13State();
                hasStartedSlide13 = true;
            }
        } else {
            hasStartedSlide13 = false;
            upfrontAnimationRunning = false;
        }
    });

    observer.observe(slide13, {
        attributes: true,
        attributeFilter: ['class']
    });
}
