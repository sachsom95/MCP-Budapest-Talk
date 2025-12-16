// Slide 16: "Sandbox vs Traditional" - Step-by-Step Animation
// ===========================================================

let slide16CurrentStep = 0;
const slide16TotalSteps = 5;

// Step definitions - what happens at each step
// Step 0: Initial state
// Step 1: Both start - API call (sandbox) / First inference (traditional)
// Step 2: Sandbox filters / Traditional gets 500 orders in context
// Step 3: Sandbox outputs / Traditional second inference
// Step 4: Sandbox done / Traditional third inference
// Step 5: Final comparison

const slide16StepData = [
    // Step 0: Initial
    {
        sandbox: { steps: [], timer: 'Ready', inferences: '-', tokens: '-', time: '-' },
        traditional: { steps: [], timer: 'Ready', inferences: '-', tokens: '-', time: '-' },
        showBanner: false
    },
    // Step 1: API Call / First Inference
    {
        sandbox: { steps: [1], dataFlows: [1], timer: '200ms', inferences: '0', tokens: '0', time: '200ms' },
        traditional: { steps: [1], dataFlows: [], timer: '800ms', inferences: '1', tokens: '~100', time: '800ms' },
        showBanner: false
    },
    // Step 2: Filter / API Result enters context
    {
        sandbox: { steps: [1, 2], dataFlows: [1, 2], timer: '201ms', inferences: '0', tokens: '0', time: '201ms' },
        traditional: { steps: [1, 2], dataFlows: [2], timer: '1s', inferences: '1', tokens: '50K+', time: '1s' },
        showBanner: false
    },
    // Step 3: Output / Second Inference (reading all orders)
    {
        sandbox: { steps: [1, 2, 3], dataFlows: [1, 2, 3], timer: '201ms', inferences: '1', tokens: '~500', time: '201ms' },
        traditional: { steps: [1, 2, 3], dataFlows: [2], timer: '2.5s', inferences: '2', tokens: '50K+', time: '2.5s' },
        showBanner: false
    },
    // Step 4: Sandbox DONE / Traditional third inference
    {
        sandbox: { steps: [1, 2, 3], dataFlows: [1, 2, 3], timer: 'DONE', inferences: '1', tokens: '~500', time: '~200ms', done: true },
        traditional: { steps: [1, 2, 3, 4], dataFlows: [2], timer: '3.5s', inferences: '3', tokens: '50K+', time: '3.5s' },
        showBanner: false
    },
    // Step 5: Final comparison
    {
        sandbox: { steps: [1, 2, 3], dataFlows: [1, 2, 3], timer: 'DONE', inferences: '1', tokens: '~500', time: '~200ms', done: true },
        traditional: { steps: [1, 2, 3, 4], dataFlows: [2], timer: 'DONE', inferences: '3', tokens: '50K+', time: '~3.5s', done: true },
        showBanner: true
    }
];

function slide16NextStep() {
    if (slide16CurrentStep < slide16TotalSteps) {
        slide16CurrentStep++;
        updateSlide16Display();
    }
}

function slide16PrevStep() {
    if (slide16CurrentStep > 0) {
        slide16CurrentStep--;
        updateSlide16Display();
    }
}

function updateSlide16Display() {
    const slide = document.getElementById('slide-16');
    if (!slide) return;

    const stepData = slide16StepData[slide16CurrentStep];

    // Update step label
    const stepLabel = document.getElementById('slide16StepLabel');
    if (stepLabel) {
        stepLabel.textContent = `Step ${slide16CurrentStep}/${slide16TotalSteps}`;
    }

    // Update button states
    const prevBtn = document.getElementById('slide16PrevBtn');
    const nextBtn = document.getElementById('slide16NextBtn');
    if (prevBtn) prevBtn.disabled = slide16CurrentStep === 0;
    if (nextBtn) nextBtn.disabled = slide16CurrentStep === slide16TotalSteps;

    // Update Sandbox side
    updateSandboxDisplay(stepData.sandbox);

    // Update Traditional side
    updateTraditionalDisplay(stepData.traditional);

    // Update comparison banner
    const banner = document.getElementById('comparisonBanner');
    if (banner) {
        if (stepData.showBanner) {
            banner.classList.add('show');
        } else {
            banner.classList.remove('show');
        }
    }
}

function updateSandboxDisplay(data) {
    // Update steps
    for (let i = 1; i <= 3; i++) {
        const step = document.getElementById(`sandbox-step-${i}`);
        const dataFlow = document.getElementById(`sandbox-data-${i}`);

        if (step) {
            if (data.steps.includes(i)) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        }

        if (dataFlow) {
            if (data.dataFlows && data.dataFlows.includes(i)) {
                dataFlow.classList.remove('hidden');
            } else {
                dataFlow.classList.add('hidden');
            }
        }
    }

    // Update timer
    const timer = document.getElementById('sandboxTimer');
    if (timer) {
        timer.textContent = data.timer;
        if (data.done) {
            timer.classList.add('text-ios-green');
        }
    }

    // Update stats
    const inferences = document.getElementById('sandbox-inferences');
    const tokens = document.getElementById('sandbox-tokens');
    const time = document.getElementById('sandbox-time');

    if (inferences) inferences.textContent = data.inferences;
    if (tokens) tokens.textContent = data.tokens;
    if (time) time.textContent = data.time;

    // Pulse effect
    const pulse = document.getElementById('sandboxPulse');
    if (pulse && data.steps.length > 0) {
        pulse.classList.add('active');
        setTimeout(() => pulse.classList.remove('active'), 1000);
    }
}

function updateTraditionalDisplay(data) {
    // Update steps
    for (let i = 1; i <= 4; i++) {
        const step = document.getElementById(`trad-step-${i}`);

        if (step) {
            if (data.steps.includes(i)) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        }
    }

    // Update data flow for step 2
    const dataFlow = document.getElementById('trad-data-2');
    if (dataFlow) {
        if (data.dataFlows && data.dataFlows.includes(2)) {
            dataFlow.classList.remove('hidden');
        } else {
            dataFlow.classList.add('hidden');
        }
    }

    // Update timer
    const timer = document.getElementById('traditionalTimer');
    if (timer) {
        timer.textContent = data.timer;
        if (data.done) {
            timer.classList.remove('text-ios-red');
            timer.classList.add('text-ios-orange');
        } else {
            timer.classList.add('text-ios-red');
            timer.classList.remove('text-ios-orange');
        }
    }

    // Update stats
    const inferences = document.getElementById('trad-inferences');
    const tokens = document.getElementById('trad-tokens');
    const time = document.getElementById('trad-time');

    if (inferences) inferences.textContent = data.inferences;
    if (tokens) tokens.textContent = data.tokens;
    if (time) time.textContent = data.time;

    // Pulse effect
    const pulse = document.getElementById('traditionalPulse');
    if (pulse && data.steps.length > 0) {
        pulse.classList.add('active');
        setTimeout(() => pulse.classList.remove('active'), 1000);
    }
}

function resetSlide16() {
    slide16CurrentStep = 0;
    updateSlide16Display();
}

// Initialize observer for slide 16
function initSlide16Observer() {
    const slide16 = document.getElementById('slide-16');
    if (!slide16) return;

    const observer = new MutationObserver((mutations) => {
        if (slide16.classList.contains('active')) {
            resetSlide16();
        }
    });

    observer.observe(slide16, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(resetSlide16, 100);
});
