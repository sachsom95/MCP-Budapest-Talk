// Slide 7: "The Hidden Cost" - Context Window Limitations
// ======================================================

let currentContextStep = 0;
let hasStartedSlide7 = false;
let meterAnimationRunning = false;

// MCP servers with their tool counts and icons
const mcpServers = [
    { name: 'AWS', icon: 'ph-amazon-logo', color: '#FF9F0A', tools: 45 },
    { name: 'Salesforce', icon: 'ph-cloud', color: '#2997FF', tools: 32 },
    { name: 'Database', icon: 'ph-database', color: '#BF5AF2', tools: 12 },
    { name: 'GitHub', icon: 'ph-github-logo', color: '#ffffff', tools: 28 },
    { name: 'Slack', icon: 'ph-slack-logo', color: '#30D158', tools: 15 },
    { name: 'Google', icon: 'ph-google-logo', color: '#FF453A', tools: 38 }
];

// Tokens per tool definition (average)
const TOKENS_PER_TOOL = 500;
const CONTEXT_LIMIT = 200000;

// Transition between explanation steps
function transitionContextStep(hideId, showId) {
    const hideEl = document.getElementById(hideId);
    const showEl = document.getElementById(showId);

    if (hideEl) {
        hideEl.style.opacity = '0';
        hideEl.style.transform = 'translateX(-20px)';
        setTimeout(() => {
            hideEl.style.display = 'none';
            if (showEl) {
                showEl.style.display = 'flex';
                void showEl.offsetWidth;
                showEl.style.opacity = '1';
                showEl.style.transform = 'translateX(0)';
            }
        }, 500);
    } else if (showEl) {
        showEl.style.display = 'flex';
        void showEl.offsetWidth;
        showEl.style.opacity = '1';
        showEl.style.transform = 'translateX(0)';
    }
}

// Progress through explanations
function nextContextExplanation() {
    const btn = document.getElementById('nextContextBtn');
    const btnText = btn.querySelector('span');

    if (currentContextStep === 0) {
        // Moving to step 1: Start meter animation
        transitionContextStep('context-explanation-0', 'context-explanation-1');
        startMeterAnimation();
        if (btnText) btnText.textContent = 'Understand Why';
        currentContextStep++;
    } else if (currentContextStep === 1) {
        // Moving to step 2: Final explanation
        transitionContextStep('context-explanation-1', 'context-explanation-2');
        if (btnText) btnText.textContent = 'See Anatomy';
        currentContextStep++;
    } else if (currentContextStep === 2) {
        // Navigate to next slide
        if (typeof nextSlide === 'function') {
            nextSlide();
        }
    }
}

// Start the meter animation showing MCPs being added
async function startMeterAnimation() {
    if (meterAnimationRunning) return;
    meterAnimationRunning = true;

    const meterFill = document.getElementById('contextMeterFill');
    const meterValue = document.getElementById('contextMeterValue');
    const iconsContainer = document.getElementById('mcpIconsContainer');
    const mcpCountStat = document.getElementById('mcpCountStat');
    const toolCountStat = document.getElementById('toolCountStat');
    const usagePercentStat = document.getElementById('usagePercentStat');

    // Clear existing icons
    if (iconsContainer) iconsContainer.innerHTML = '';

    let totalTools = 0;
    let totalTokens = 1000; // Start with some system prompt tokens

    for (let i = 0; i < mcpServers.length; i++) {
        const server = mcpServers[i];

        // Add delay between servers
        await delay(800);

        // Add MCP icon
        if (iconsContainer) {
            const iconDiv = document.createElement('div');
            iconDiv.className = 'mcp-icon-badge flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 border border-white/10';
            iconDiv.innerHTML = `
                <i class="${server.icon}" style="color: ${server.color}; font-size: 18px;"></i>
                <span class="text-xs text-white font-medium">${server.name}</span>
                <span class="text-xs text-tertiary">(${server.tools})</span>
            `;
            iconsContainer.appendChild(iconDiv);
        }

        // Update counts
        totalTools += server.tools;
        totalTokens += server.tools * TOKENS_PER_TOOL;

        // Update stats
        if (mcpCountStat) mcpCountStat.textContent = (i + 1).toString();
        if (toolCountStat) toolCountStat.textContent = totalTools.toString();

        // Calculate percentage
        const percentage = Math.min((totalTokens / CONTEXT_LIMIT) * 100, 100);

        // Update meter
        if (meterFill) {
            meterFill.style.height = `${percentage}%`;

            // Change color based on fill level
            if (percentage < 30) {
                meterFill.style.background = 'linear-gradient(180deg, var(--ios-green) 0%, #1a5c2e 100%)';
            } else if (percentage < 60) {
                meterFill.style.background = 'linear-gradient(180deg, var(--ios-orange) 0%, #8b5a00 100%)';
            } else {
                meterFill.style.background = 'linear-gradient(180deg, var(--ios-red) 0%, #8b1a1a 100%)';
                // Add shake animation when getting full
                if (percentage > 70) {
                    meterFill.parentElement.classList.add('shake');
                    setTimeout(() => meterFill.parentElement.classList.remove('shake'), 500);
                }
            }
        }

        // Update value display
        if (meterValue) {
            meterValue.textContent = totalTokens.toLocaleString();
        }

        // Update percentage stat
        if (usagePercentStat) {
            usagePercentStat.textContent = `${Math.round(percentage)}%`;
            if (percentage < 30) {
                usagePercentStat.style.color = 'var(--ios-green)';
            } else if (percentage < 60) {
                usagePercentStat.style.color = 'var(--ios-orange)';
            } else {
                usagePercentStat.style.color = 'var(--ios-red)';
            }
        }
    }

    // Final dramatic pause and message
    await delay(500);

    // Add warning message
    const warningDiv = document.createElement('div');
    warningDiv.className = 'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center p-4 rounded-xl bg-ios-red/20 border border-ios-red/40';
    warningDiv.style.animation = 'popIn 0.5s var(--ease-out-expo)';
    warningDiv.innerHTML = `
        <i class="ph ph-warning text-3xl text-ios-red mb-2"></i>
        <p class="text-white font-bold text-lg">${Math.round((totalTokens / CONTEXT_LIMIT) * 100)}% Used</p>
        <p class="text-ios-red text-sm">Before any conversation!</p>
    `;

    const meterContainer = document.getElementById('contextMeterContainer');
    if (meterContainer) {
        meterContainer.appendChild(warningDiv);
    }

    meterAnimationRunning = false;
}

// Reset slide state
function resetSlide7State() {
    currentContextStep = 0;
    meterAnimationRunning = false;

    // Reset explanations
    for (let i = 0; i <= 2; i++) {
        const exp = document.getElementById(`context-explanation-${i}`);
        if (exp) {
            if (i === 0) {
                exp.style.display = 'flex';
                exp.style.opacity = '1';
                exp.style.transform = 'translateX(0)';
            } else {
                exp.style.display = 'none';
                exp.style.opacity = '0';
                exp.style.transform = 'translateX(20px)';
            }
        }
    }

    // Reset button
    const btn = document.getElementById('nextContextBtn');
    if (btn) {
        const btnText = btn.querySelector('span');
        if (btnText) btnText.textContent = 'Next';
        btn.disabled = false;
        btn.style.opacity = '1';
    }

    // Reset meter
    const meterFill = document.getElementById('contextMeterFill');
    if (meterFill) {
        meterFill.style.height = '5%';
        meterFill.style.background = 'linear-gradient(180deg, var(--ios-green) 0%, var(--ios-green) 100%)';
    }

    const meterValue = document.getElementById('contextMeterValue');
    if (meterValue) meterValue.textContent = '1,000';

    // Reset stats
    const mcpCountStat = document.getElementById('mcpCountStat');
    const toolCountStat = document.getElementById('toolCountStat');
    const usagePercentStat = document.getElementById('usagePercentStat');
    if (mcpCountStat) mcpCountStat.textContent = '0';
    if (toolCountStat) toolCountStat.textContent = '0';
    if (usagePercentStat) {
        usagePercentStat.textContent = '5%';
        usagePercentStat.style.color = 'var(--ios-green)';
    }

    // Clear icons and warning
    const iconsContainer = document.getElementById('mcpIconsContainer');
    if (iconsContainer) iconsContainer.innerHTML = '';

    const meterContainer = document.getElementById('contextMeterContainer');
    if (meterContainer) {
        const warning = meterContainer.querySelector('.absolute.top-1\\/2');
        if (warning) warning.remove();
    }
}

// Initialize observer for slide 7
function initSlide7Observer() {
    const slide7 = document.getElementById('slide-7');
    if (!slide7) return;

    const observer = new MutationObserver((mutations) => {
        if (slide7.classList.contains('active')) {
            if (!hasStartedSlide7) {
                resetSlide7State();
                hasStartedSlide7 = true;
            }
        } else {
            hasStartedSlide7 = false;
        }
    });

    observer.observe(slide7, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Add shake animation CSS
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    .shake {
        animation: shake 0.5s ease-in-out;
    }
`;
document.head.appendChild(shakeStyle);
