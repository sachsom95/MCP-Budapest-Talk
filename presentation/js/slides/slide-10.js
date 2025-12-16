// Slide 10: "Watch It Add Up" - Context Window Fill Bar Animation
// ================================================================

let contextFillPlaying = false;

const mcpServers = [
    { name: 'GitHub', tokens: 3750, color: 'ios-blue' },
    { name: 'Slack', tokens: 4500, color: 'ios-purple' },
    { name: 'Salesforce', tokens: 6750, color: 'ios-green' },
    { name: '+47 more', tokens: 60000, color: 'ios-red' }
];

const maxTokens = 200000;

function playContextFill() {
    if (contextFillPlaying) return;
    contextFillPlaying = true;

    const slide = document.getElementById('slide-10');
    if (!slide) return;

    const fillBar = document.getElementById('contextFill');
    const tokenCount = document.getElementById('tokenCount');
    const percentUsed = document.getElementById('percentUsed');
    const warning = document.getElementById('contextWarning');
    const btn = document.getElementById('playContextFillBtn');
    const serverCards = slide.querySelectorAll('.mcp-server-card');

    // Disable button during animation
    if (btn) {
        btn.style.opacity = '0.5';
        btn.style.pointerEvents = 'none';
    }

    // Reset state
    if (fillBar) fillBar.style.width = '0%';
    if (tokenCount) tokenCount.textContent = '0';
    if (percentUsed) percentUsed.textContent = '0%';
    if (warning) warning.classList.remove('show');
    serverCards.forEach(card => card.classList.remove('active'));

    let runningTotal = 0;
    const delays = [400, 900, 1400, 2000];

    mcpServers.forEach((server, index) => {
        setTimeout(() => {
            runningTotal += server.tokens;
            const percent = (runningTotal / maxTokens) * 100;

            // Animate fill bar
            if (fillBar) {
                fillBar.style.width = `${percent}%`;
            }

            // Animate token count
            if (tokenCount) {
                animateTokenCount(tokenCount, runningTotal - server.tokens, runningTotal, 400);
            }

            // Update percentage
            if (percentUsed) {
                percentUsed.textContent = `${percent.toFixed(1)}%`;
            }

            // Highlight server card
            if (serverCards[index]) {
                serverCards[index].classList.add('active');
            }

        }, delays[index]);
    });

    // Show warning banner after all servers
    setTimeout(() => {
        if (warning) {
            warning.classList.add('show');
        }

        // Re-enable button
        if (btn) {
            btn.style.opacity = '1';
            btn.style.pointerEvents = 'auto';
        }
        contextFillPlaying = false;
    }, 2800);
}

function animateTokenCount(element, start, end, duration) {
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (end - start) * easeProgress);

        element.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

function resetContextFill() {
    const slide = document.getElementById('slide-10');
    if (!slide) return;

    const fillBar = document.getElementById('contextFill');
    const tokenCount = document.getElementById('tokenCount');
    const percentUsed = document.getElementById('percentUsed');
    const warning = document.getElementById('contextWarning');
    const serverCards = slide.querySelectorAll('.mcp-server-card');

    // Set to final state
    const totalTokens = mcpServers.reduce((sum, s) => sum + s.tokens, 0);
    const percent = (totalTokens / maxTokens) * 100;

    if (fillBar) fillBar.style.width = `${percent}%`;
    if (tokenCount) tokenCount.textContent = totalTokens.toLocaleString();
    if (percentUsed) percentUsed.textContent = `${percent.toFixed(1)}%`;
    if (warning) warning.classList.add('show');
    serverCards.forEach(card => card.classList.add('active'));

    contextFillPlaying = false;
}

// Initialize observer for slide 10
function initSlide10Observer() {
    const slide10 = document.getElementById('slide-10');
    if (!slide10) return;

    const observer = new MutationObserver((mutations) => {
        if (slide10.classList.contains('active')) {
            resetContextFill();
        }
    });

    observer.observe(slide10, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(resetContextFill, 500);
});
