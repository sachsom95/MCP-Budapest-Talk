// Slide 12: "The Data Journey" - Interactive Animation
// ====================================================

let dataJourneyPlaying = false;

const journeySteps = [
    { step: 1, tokens: 8050, percent: 4, total: '~8,050' },      // User message
    { step: 2, tokens: 8150, percent: 4.1, total: '~8,150' },    // AI response
    { step: 3, tokens: 8150, percent: 4.1, total: '~8,150' },    // Tool call (no extra)
    { step: 4, tokens: 58150, percent: 29, total: '~58,150' },   // Tool result (+50K)
    { step: 5, tokens: 58250, percent: 29.1, total: '~58,250' }, // AI response 2
    { step: 6, tokens: 108250, percent: 54, total: '~108,250' }, // Tool call 2 (+50K again!)
    { step: 7, tokens: 108350, percent: 54.2, total: '~108,350' } // Done
];

function playDataJourney() {
    if (dataJourneyPlaying) return;
    dataJourneyPlaying = true;

    const slide = document.getElementById('slide-12');
    if (!slide) return;

    const btn = document.getElementById('playDataJourneyBtn');
    const chatSteps = slide.querySelectorAll('.chat-step');
    const contextItems = slide.querySelectorAll('.context-item');
    const fillBar = document.getElementById('contextJourneyFill');
    const percentLabel = document.getElementById('contextPercent');
    const totalLabel = document.getElementById('totalTokens');
    const warning = document.getElementById('journeyWarning');

    // Disable button
    if (btn) {
        btn.style.opacity = '0.5';
        btn.style.pointerEvents = 'none';
    }

    // Reset state
    resetDataJourney();

    // Animation delays for each step
    const delays = [500, 1200, 1900, 2600, 3500, 4200, 5000];

    journeySteps.forEach((stepData, index) => {
        setTimeout(() => {
            // Show chat message
            const chatEl = slide.querySelector(`.chat-step[data-step="${stepData.step}"]`);
            if (chatEl) {
                chatEl.classList.remove('hidden');
            }

            // Activate context item
            const contextEl = slide.querySelector(`.context-item[data-step="${stepData.step}"]`);
            if (contextEl) {
                contextEl.classList.add('active');
            }

            // Update progress bar
            if (fillBar) {
                fillBar.style.width = `${stepData.percent}%`;
            }

            // Update labels
            if (percentLabel) {
                percentLabel.textContent = `${stepData.percent}%`;
            }
            if (totalLabel) {
                totalLabel.textContent = stepData.total;
            }

        }, delays[index]);
    });

    // Show warning at the end
    setTimeout(() => {
        if (warning) {
            warning.classList.add('show');
        }

        // Re-enable button
        if (btn) {
            btn.style.opacity = '1';
            btn.style.pointerEvents = 'auto';
        }
        dataJourneyPlaying = false;
    }, 5800);
}

function resetDataJourney() {
    const slide = document.getElementById('slide-12');
    if (!slide) return;

    const chatSteps = slide.querySelectorAll('.chat-step');
    const contextItems = slide.querySelectorAll('.context-item');
    const fillBar = document.getElementById('contextJourneyFill');
    const percentLabel = document.getElementById('contextPercent');
    const totalLabel = document.getElementById('totalTokens');
    const warning = document.getElementById('journeyWarning');

    // Hide all chat messages except user message
    chatSteps.forEach(el => {
        if (el.dataset.step !== '1') {
            el.classList.add('hidden');
        }
    });

    // Reset context items
    contextItems.forEach(el => {
        if (el.dataset.step !== '0') {
            el.classList.remove('active');
        }
    });

    // Reset bar
    if (fillBar) fillBar.style.width = '4%';
    if (percentLabel) percentLabel.textContent = '4%';
    if (totalLabel) totalLabel.textContent = '~8,000';
    if (warning) warning.classList.remove('show');
}

function showFinalState() {
    const slide = document.getElementById('slide-12');
    if (!slide) return;

    const chatSteps = slide.querySelectorAll('.chat-step');
    const contextItems = slide.querySelectorAll('.context-item');
    const fillBar = document.getElementById('contextJourneyFill');
    const percentLabel = document.getElementById('contextPercent');
    const totalLabel = document.getElementById('totalTokens');
    const warning = document.getElementById('journeyWarning');

    // Show all chat messages
    chatSteps.forEach(el => el.classList.remove('hidden'));

    // Activate all context items
    contextItems.forEach(el => el.classList.add('active'));

    // Set final values
    if (fillBar) fillBar.style.width = '54%';
    if (percentLabel) percentLabel.textContent = '54%';
    if (totalLabel) totalLabel.textContent = '~108,350';
    if (warning) warning.classList.add('show');

    dataJourneyPlaying = false;
}

// Initialize observer for slide 12
function initSlide12Observer() {
    const slide12 = document.getElementById('slide-12');
    if (!slide12) return;

    const observer = new MutationObserver((mutations) => {
        if (slide12.classList.contains('active')) {
            showFinalState();
        }
    });

    observer.observe(slide12, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(showFinalState, 500);
});
