// Slide 15: "Problem #3: Data Flows TWICE"
// =========================================

let doubleFlowAnimationRunning = false;
let hasStartedSlide15 = false;

// Play the double flow animation
async function playDoubleFlowAnimation() {
    if (doubleFlowAnimationRunning) return;
    doubleFlowAnimationRunning = true;

    const btn = document.getElementById('playDoubleFlowBtn');
    if (btn) {
        btn.disabled = true;
        btn.style.opacity = '0.5';
    }

    // Reset first
    resetSlide15State();
    await delay(200);

    // Phase 1: Show user request
    const userRequest = document.querySelector('.user-request-box');
    if (userRequest) {
        userRequest.style.opacity = '1';
        userRequest.style.transform = 'translateY(0)';
    }

    await delay(500);

    // Phase 2: Show step 1 (fetch)
    const flowStep1 = document.querySelector('.flow-step-1');
    if (flowStep1) {
        flowStep1.style.opacity = '1';
        flowStep1.style.transform = 'translateX(0)';
    }

    await delay(400);

    // Phase 3: Show arrow 1
    const flowArrow1 = document.querySelector('.flow-arrow-1');
    if (flowArrow1) {
        flowArrow1.style.opacity = '1';
    }

    await delay(300);

    // Show context block 1 (tools)
    const contextBlock1 = document.querySelector('.context-block-1');
    if (contextBlock1) {
        contextBlock1.style.opacity = '1';
    }

    await delay(200);

    // Show context block 2 (transcript in)
    const contextBlock2 = document.querySelector('.context-block-2');
    if (contextBlock2) {
        contextBlock2.style.opacity = '1';
        contextBlock2.style.animation = 'slide-up 0.3s ease-out';
    }

    await delay(500);

    // Phase 4: Show step 2 (send)
    const flowStep2 = document.querySelector('.flow-step-2');
    if (flowStep2) {
        flowStep2.style.opacity = '1';
        flowStep2.style.transform = 'translateX(0)';
    }

    await delay(400);

    // Phase 5: Show arrow 2
    const flowArrow2 = document.querySelector('.flow-arrow-2');
    if (flowArrow2) {
        flowArrow2.style.opacity = '1';
    }

    await delay(300);

    // Show context block 3 (transcript out)
    const contextBlock3 = document.querySelector('.context-block-3');
    if (contextBlock3) {
        contextBlock3.style.opacity = '1';
        contextBlock3.style.animation = 'slide-up 0.3s ease-out';
    }

    await delay(500);

    // Phase 6: Show total calculation with counting animation
    const totalCalc = document.querySelector('.total-calc-box');
    if (totalCalc) {
        totalCalc.style.opacity = '1';
        totalCalc.style.transform = 'translateY(0)';
    }

    // Animate the total count
    const totalDisplay = document.querySelector('.total-token-display');
    if (totalDisplay) {
        const targetTotal = 108050;
        const duration = 1000;
        const startTime = Date.now();

        await new Promise((resolve) => {
            const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easedProgress = 1 - Math.pow(1 - progress, 3);
                const currentValue = Math.round(targetTotal * easedProgress);

                totalDisplay.textContent = currentValue.toLocaleString();

                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    resolve();
                }
            };
            requestAnimationFrame(animate);
        });
    }

    await delay(400);

    // Phase 7: Show impact cards
    const impactCard1 = document.querySelector('.impact-card-1');
    const impactCard2 = document.querySelector('.impact-card-2');

    if (impactCard1) {
        impactCard1.style.opacity = '1';
        impactCard1.style.transform = 'translateY(0)';
    }

    await delay(200);

    if (impactCard2) {
        impactCard2.style.opacity = '1';
        impactCard2.style.transform = 'translateY(0)';
    }

    await delay(300);

    // Phase 8: Show final warning
    const finalWarning = document.querySelector('.final-warning');
    if (finalWarning) {
        finalWarning.style.opacity = '1';
        finalWarning.style.transform = 'translateY(0)';
        finalWarning.style.animation = 'shake 0.5s ease-in-out';
    }

    // Re-enable button
    if (btn) {
        btn.disabled = false;
        btn.style.opacity = '1';
        const btnText = btn.querySelector('span');
        if (btnText) btnText.textContent = 'Replay';
    }

    doubleFlowAnimationRunning = false;
}

// Reset slide state
function resetSlide15State() {
    // Reset user request
    const userRequest = document.querySelector('.user-request-box');
    if (userRequest) {
        userRequest.style.opacity = '0';
        userRequest.style.transform = 'translateY(-10px)';
    }

    // Reset flow steps
    const flowStep1 = document.querySelector('.flow-step-1');
    const flowStep2 = document.querySelector('.flow-step-2');
    if (flowStep1) {
        flowStep1.style.opacity = '0';
        flowStep1.style.transform = 'translateX(-10px)';
    }
    if (flowStep2) {
        flowStep2.style.opacity = '0';
        flowStep2.style.transform = 'translateX(-10px)';
    }

    // Reset arrows
    const flowArrow1 = document.querySelector('.flow-arrow-1');
    const flowArrow2 = document.querySelector('.flow-arrow-2');
    if (flowArrow1) flowArrow1.style.opacity = '0';
    if (flowArrow2) flowArrow2.style.opacity = '0';

    // Reset context blocks
    const contextBlocks = document.querySelectorAll('[class^="context-block-"]');
    contextBlocks.forEach(block => {
        block.style.opacity = '0';
        block.style.animation = 'none';
    });

    // Reset total calculation
    const totalCalc = document.querySelector('.total-calc-box');
    if (totalCalc) {
        totalCalc.style.opacity = '0';
        totalCalc.style.transform = 'translateY(10px)';
    }

    // Reset total display
    const totalDisplay = document.querySelector('.total-token-display');
    if (totalDisplay) {
        totalDisplay.textContent = '0';
    }

    // Reset impact cards
    const impactCards = document.querySelectorAll('[class^="impact-card-"]');
    impactCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(10px)';
    });

    // Reset final warning
    const finalWarning = document.querySelector('.final-warning');
    if (finalWarning) {
        finalWarning.style.opacity = '0';
        finalWarning.style.transform = 'translateY(10px)';
        finalWarning.style.animation = 'none';
    }

    // Reset button
    const btn = document.getElementById('playDoubleFlowBtn');
    if (btn) {
        btn.disabled = false;
        btn.style.opacity = '1';
        const btnText = btn.querySelector('span');
        if (btnText) btnText.textContent = 'Execute Task';
    }
}

// Initialize observer for slide 15
function initSlide15Observer() {
    const slide15 = document.getElementById('slide-15');
    if (!slide15) return;

    const observer = new MutationObserver((mutations) => {
        if (slide15.classList.contains('active')) {
            if (!hasStartedSlide15) {
                resetSlide15State();
                hasStartedSlide15 = true;
            }
        } else {
            hasStartedSlide15 = false;
            doubleFlowAnimationRunning = false;
        }
    });

    observer.observe(slide15, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Add slide-up animation
const slideUpStyle = document.createElement('style');
slideUpStyle.textContent = `
    @keyframes slide-up {
        from {
            transform: translateY(20px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(slideUpStyle);
