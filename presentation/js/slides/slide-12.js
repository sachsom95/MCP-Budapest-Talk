// Slide 12: "The Data Journey" - Step-by-Step Navigation
// =====================================================

let currentJourneyStep = 0;
const totalJourneySteps = 8;

// Step data: what happens at each step
const journeyStepData = [
    // Step 0: Initial state - just system/tools
    { percent: 4, total: '~8,000', color: 'text-ios-purple' },
    // Step 1: User asks for transcript
    { percent: 4, total: '~8,030', color: 'text-ios-blue' },
    // Step 2: AI responds
    { percent: 4.1, total: '~8,080', color: 'text-white' },
    // Step 3: MCP call to Drive (no extra tokens for call itself)
    { percent: 4.1, total: '~8,080', color: 'text-ios-orange' },
    // Step 4: Tool result - 50K tokens!
    { percent: 29, total: '~58,080', color: 'text-ios-green' },
    // Step 5: User asks to send to Salesforce
    { percent: 29, total: '~58,110', color: 'text-ios-blue' },
    // Step 6: AI responds
    { percent: 29.1, total: '~58,160', color: 'text-white' },
    // Step 7: MCP call to Salesforce - another 50K!
    { percent: 54, total: '~108,160', color: 'text-ios-red' },
    // Step 8: Done
    { percent: 54, total: '~108,160', color: 'text-ios-red' }
];

function journeyNextStep() {
    if (currentJourneyStep < totalJourneySteps) {
        currentJourneyStep++;
        updateJourneyDisplay();
    }
}

function journeyPrevStep() {
    if (currentJourneyStep > 0) {
        currentJourneyStep--;
        updateJourneyDisplay();
    }
}

function updateJourneyDisplay() {
    const slide = document.getElementById('slide-12');
    if (!slide) return;

    const stepLabel = document.getElementById('journeyStepLabel');
    const prevBtn = document.getElementById('journeyPrevBtn');
    const nextBtn = document.getElementById('journeyNextBtn');
    const fillBar = document.getElementById('contextJourneyFill');
    const percentLabel = document.getElementById('contextPercent');
    const totalLabel = document.getElementById('totalTokens');
    const warning = document.getElementById('journeyWarning');

    // Update step label
    if (stepLabel) {
        stepLabel.textContent = `Step ${currentJourneyStep}/${totalJourneySteps}`;
    }

    // Update button states
    if (prevBtn) {
        prevBtn.disabled = currentJourneyStep === 0;
    }
    if (nextBtn) {
        nextBtn.disabled = currentJourneyStep === totalJourneySteps;
    }

    // Show/hide chat messages up to current step
    slide.querySelectorAll('.chat-step').forEach(el => {
        const step = parseInt(el.dataset.step);
        if (step <= currentJourneyStep) {
            el.classList.remove('hidden');
        } else {
            el.classList.add('hidden');
        }
    });

    // Update context items
    slide.querySelectorAll('.context-item').forEach(el => {
        const step = parseInt(el.dataset.step);
        if (step <= currentJourneyStep) {
            el.classList.add('active');
        } else {
            el.classList.remove('active');
        }
    });

    // Get step data
    const stepData = journeyStepData[currentJourneyStep];

    // Update progress bar
    if (fillBar) {
        fillBar.style.width = `${stepData.percent}%`;
        // Add danger class when we hit the second 50K
        if (currentJourneyStep >= 7) {
            fillBar.classList.add('danger');
        } else {
            fillBar.classList.remove('danger');
        }
    }

    // Update labels
    if (percentLabel) {
        percentLabel.textContent = `${stepData.percent}%`;
    }
    if (totalLabel) {
        // Remove old color classes and add new one
        totalLabel.className = 'font-mono font-bold text-xl transition-colors duration-300 ' + stepData.color;
        totalLabel.textContent = stepData.total;
    }

    // Show warning at the end
    if (warning) {
        if (currentJourneyStep >= 7) {
            warning.classList.add('show');
        } else {
            warning.classList.remove('show');
        }
    }

    // Scroll chat to bottom if needed
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

function resetJourney() {
    currentJourneyStep = 0;
    updateJourneyDisplay();
}

// Initialize observer for slide 12
function initSlide12Observer() {
    const slide12 = document.getElementById('slide-12');
    if (!slide12) return;

    const observer = new MutationObserver((mutations) => {
        if (slide12.classList.contains('active')) {
            // Reset to beginning when slide becomes active
            resetJourney();
        }
    });

    observer.observe(slide12, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    // Set initial state
    setTimeout(resetJourney, 100);
});
