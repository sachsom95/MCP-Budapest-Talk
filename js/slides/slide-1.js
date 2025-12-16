// Slide 1: "In the Beginning... Just Chat" - Interactive Demo
// ===========================================================

let currentExplanation = 0;
let hasStartedSlide2 = false;
let isAutoPlayRunning = false;

// Auto-playing Chat Demo conversation
const autoPlayConversation = [
    { type: 'user', text: 'What is the capital of France?', delay: 500 },
    { type: 'assistant', text: 'The capital of France is Paris.', delay: 1500 },
    { type: 'user', text: 'How do I make a good pasta carbonara?', delay: 1000 },
    { type: 'assistant', text: 'For a great carbonara: cook guanciale until crispy, mix eggs with pecorino, toss with hot pasta off heat. The key is the pasta heat cooking the eggs, not a pan!', delay: 2000 },
    { type: 'user', text: 'What is quantum computing?', delay: 1000 },
    { type: 'assistant', text: 'Quantum computing uses quantum mechanics principles like superposition and entanglement to process information in fundamentally different ways than classical computers, potentially solving certain problems exponentially faster.', delay: 2000 }
];

function transitionStep(hideId, showId) {
    const hideEl = document.getElementById(hideId);
    const showEl = document.getElementById(showId);

    if (hideEl) {
        // Fade out
        hideEl.style.opacity = '0';
        hideEl.style.transform = 'translateX(-20px)';
        setTimeout(() => {
            hideEl.style.display = 'none';
            if (showEl) {
                // Prepare show
                showEl.style.display = 'flex';
                // Force reflow
                void showEl.offsetWidth;
                // Fade in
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
async function nextExplanation() {
    console.log('nextExplanation called, current:', currentExplanation);
    const btn = document.getElementById('nextExplanationBtn');
    const btnText = btn.querySelector('span');
    
    // Transition
    transitionStep(`explanation-${currentExplanation}`, `explanation-${currentExplanation + 1}`);

    currentExplanation++;
    console.log('Moving to explanation:', currentExplanation);

    // Handle different stages
    if (currentExplanation === 1) {
        console.log('Stage 1: Preparing calendar question');
        if (btnText) btnText.textContent = 'Ask About Calendar';
    } else if (currentExplanation === 2) {
        console.log('Stage 2: Asking calendar question');
        btn.disabled = true;
        btn.style.opacity = '0.5';
        await triggerCalendarQuestion();
        if (btnText) btnText.textContent = 'Paste Calendar Data';
        btn.disabled = false;
        btn.style.opacity = '1';
    } else if (currentExplanation === 3) {
        console.log('Stage 3: Pasting calendar');
        btn.disabled = true;
        btn.style.opacity = '0.5';
        await pasteCalendar();
        // Fade out button
        btn.style.opacity = '0';
        setTimeout(() => btn.style.display = 'none', 500);
    }
}

// Trigger calendar question in chat
async function triggerCalendarQuestion() {
    console.log('Triggering calendar question');
    addMessage('chatMessages1', "What's on my calendar today?", 'user');

    await delay(800);
    addTypingIndicator('chatMessages1');

    await delay(1500);
    removeTypingIndicator();

    addMessage('chatMessages1', "I don't have access to your calendar. I can only respond based on information you provide in our conversation.", 'assistant');
}

// Paste calendar data into chat
async function pasteCalendar() {
    console.log('Pasting calendar data');
    await delay(800);

    const calendarData = `My calendar for today (Nov 10, 2025):
- 9:00 AM: Team Standup
- 2:00 PM: Design Review
- 4:00 PM: 1-on-1 with Manager`;

    addMessage('chatMessages1', calendarData, 'user');

    await delay(800);
    addTypingIndicator('chatMessages1');
    await delay(1500);
    removeTypingIndicator();

    addMessage('chatMessages1', "Thanks! Based on your calendar, you have 3 meetings today: Team Standup at 9am, Design Review at 2pm, and a 1-on-1 with your manager at 4pm.", 'success');
}

// Auto-play chat demonstration
async function startAutoPlayChat() {
    if (isAutoPlayRunning) return;
    isAutoPlayRunning = true;

    const messagesDiv = document.getElementById('chatMessages1');
    if (messagesDiv) {
        messagesDiv.innerHTML = '';
    }

    for (let i = 0; i < autoPlayConversation.length; i++) {
        const message = autoPlayConversation[i];

        await delay(message.delay);
        
        // Stop if we moved past initial explanation
        if (currentExplanation > 0) {
            isAutoPlayRunning = false;
            return;
        }

        if (message.type === 'assistant') {
            addTypingIndicator('chatMessages1');
            await delay(1000);
            removeTypingIndicator();
        }

        addMessage('chatMessages1', message.text, message.type);
    }

    isAutoPlayRunning = false;
}

// Initialize observer for slide 1
function initSlide1Observer() {
    const slide1 = document.getElementById('slide-1');
    if (!slide1) return;

    const observer = new MutationObserver((mutations) => {
        if (slide1.classList.contains('active')) {
            if (!hasStartedSlide2) {
                // Reset state
                currentExplanation = 0;
                
                // Reset visibility
                for (let i = 0; i <= 3; i++) {
                    const exp = document.getElementById(`explanation-${i}`);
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

                const btn = document.getElementById('nextExplanationBtn');
                if (btn) {
                    const btnText = btn.querySelector('span');
                    if (btnText) btnText.textContent = 'Next';
                    btn.style.display = 'flex';
                    btn.disabled = false;
                    btn.style.opacity = '1';
                }

                hasStartedSlide2 = true;

                // Start auto-play chat after a brief delay
                if (!isAutoPlayRunning) {
                    setTimeout(startAutoPlayChat, 800);
                }
            }
        } else {
            hasStartedSlide2 = false;
        }
    });

    observer.observe(slide1, {
        attributes: true,
        attributeFilter: ['class']
    });
}
