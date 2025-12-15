// Slide 14: "Problem #2: Data Flows Through Context"
// ===================================================

let dataFlowAnimationRunning = false;
let hasStartedSlide14 = false;

// Play the data flow animation
async function playDataFlowAnimation() {
    if (dataFlowAnimationRunning) return;
    dataFlowAnimationRunning = true;

    const btn = document.getElementById('playDataFlowBtn');
    if (btn) {
        btn.disabled = true;
        btn.style.opacity = '0.5';
    }

    // Reset first
    resetSlide14State();
    await delay(200);

    // Phase 1: Show tool call
    const toolCall = document.querySelector('.tool-call-box');
    if (toolCall) {
        toolCall.style.opacity = '1';
        toolCall.style.transform = 'translateY(0)';
    }

    await delay(500);

    // Phase 2: Show data source
    const dataSource = document.querySelector('.data-source-box');
    if (dataSource) {
        dataSource.style.opacity = '1';
    }

    await delay(300);

    // Phase 3: Show context target
    const contextTarget = document.querySelector('.context-target-box');
    if (contextTarget) {
        contextTarget.style.opacity = '1';
    }

    await delay(300);

    // Phase 4: Show data packet and animate it
    const dataPacket = document.querySelector('.data-packet');
    const flowPath = document.querySelector('.flow-path');

    if (dataPacket) {
        dataPacket.style.opacity = '1';
        dataPacket.style.transition = 'transform 1s ease-in-out';

        await delay(100);

        // Move packet across
        dataPacket.style.transform = 'translateX(140px)';
    }

    if (flowPath) {
        flowPath.style.opacity = '1';
    }

    await delay(1000);

    // Phase 5: Show tool result
    const toolResult = document.querySelector('.tool-result-box');
    if (toolResult) {
        toolResult.style.opacity = '1';
        toolResult.style.transform = 'translateY(0)';
    }

    await delay(500);

    // Phase 6: Show context impact with animation
    const contextImpact = document.querySelector('.context-impact-box');
    if (contextImpact) {
        contextImpact.style.opacity = '1';
        contextImpact.style.transform = 'translateY(0)';
        contextImpact.style.animation = 'pulse-glow-orange 2s ease-in-out infinite';
    }

    // Re-enable button
    if (btn) {
        btn.disabled = false;
        btn.style.opacity = '1';
        const btnText = btn.querySelector('span');
        if (btnText) btnText.textContent = 'Replay';
    }

    dataFlowAnimationRunning = false;
}

// Reset slide state
function resetSlide14State() {
    // Reset tool call
    const toolCall = document.querySelector('.tool-call-box');
    if (toolCall) {
        toolCall.style.opacity = '0';
        toolCall.style.transform = 'translateY(-10px)';
    }

    // Reset data source
    const dataSource = document.querySelector('.data-source-box');
    if (dataSource) {
        dataSource.style.opacity = '0';
    }

    // Reset context target
    const contextTarget = document.querySelector('.context-target-box');
    if (contextTarget) {
        contextTarget.style.opacity = '0';
    }

    // Reset data packet
    const dataPacket = document.querySelector('.data-packet');
    if (dataPacket) {
        dataPacket.style.opacity = '0';
        dataPacket.style.transition = 'none';
        dataPacket.style.transform = 'translateX(0)';
    }

    // Reset flow path
    const flowPath = document.querySelector('.flow-path');
    if (flowPath) {
        flowPath.style.opacity = '0';
    }

    // Reset tool result
    const toolResult = document.querySelector('.tool-result-box');
    if (toolResult) {
        toolResult.style.opacity = '0';
        toolResult.style.transform = 'translateY(10px)';
    }

    // Reset context impact
    const contextImpact = document.querySelector('.context-impact-box');
    if (contextImpact) {
        contextImpact.style.opacity = '0';
        contextImpact.style.transform = 'translateY(10px)';
        contextImpact.style.animation = 'none';
    }

    // Reset button
    const btn = document.getElementById('playDataFlowBtn');
    if (btn) {
        btn.disabled = false;
        btn.style.opacity = '1';
        const btnText = btn.querySelector('span');
        if (btnText) btnText.textContent = 'Fetch Document';
    }
}

// Initialize observer for slide 14
function initSlide14Observer() {
    const slide14 = document.getElementById('slide-14');
    if (!slide14) return;

    const observer = new MutationObserver((mutations) => {
        if (slide14.classList.contains('active')) {
            if (!hasStartedSlide14) {
                resetSlide14State();
                hasStartedSlide14 = true;
            }
        } else {
            hasStartedSlide14 = false;
            dataFlowAnimationRunning = false;
        }
    });

    observer.observe(slide14, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Add orange pulse glow animation
const pulseGlowOrangeStyle = document.createElement('style');
pulseGlowOrangeStyle.textContent = `
    @keyframes pulse-glow-orange {
        0%, 100% { box-shadow: 0 0 20px rgba(255, 159, 10, 0.2); }
        50% { box-shadow: 0 0 30px rgba(255, 159, 10, 0.4); }
    }
`;
document.head.appendChild(pulseGlowOrangeStyle);
