// Slide 3: Tool Calling Demo - Dual Panel Animation
// ==================================================

// Animate step in the flow panel
async function animateStep(stepNum) {
    // Complete previous steps
    for (let i = 0; i < stepNum; i++) {
        const step = document.getElementById(`step-${i}`);
        if (step) {
            step.classList.remove('active');
            step.classList.add('completed', 'show');
        }
    }

    // Activate current step
    const currentStep = document.getElementById(`step-${stepNum}`);
    if (currentStep) {
        currentStep.classList.add('show', 'active');
        currentStep.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Run the tool calling demo
async function runToolCallingDemo() {
    const btn = document.getElementById('runToolDemo');
    if (btn) btn.disabled = true;

    // Clear chat
    const chatMessages = document.getElementById('chatMessages2');
    if (chatMessages) chatMessages.innerHTML = '';

    // Reset all steps
    for (let i = 0; i <= 6; i++) {
        const step = document.getElementById(`step-${i}`);
        if (step) step.classList.remove('show', 'active', 'completed');
    }

    // Step 0: User request
    await animateStep(0);
    addMessage('chatMessages2', "What's on my calendar today?", 'user');
    await delay(1000);

    // Step 1: Client sends to LLM with tools
    await animateStep(1);
    await delay(1500);

    // Step 2: LLM decides
    await animateStep(2);
    addTypingIndicator('chatMessages2');
    await delay(1500);

    // Step 3: LLM sends tool call
    await animateStep(3);
    removeTypingIndicator();
    addMessage('chatMessages2', 'Tool Call: get_calendar(date: "2025-11-10")', 'assistant');
    await delay(1500);

    // Step 4: Client executes
    await animateStep(4);
    await delay(1500);

    // Step 5: Client sends results
    await animateStep(5);
    addMessage('chatMessages2', 'Tool Result: [9am: Team Standup, 2pm: Design Review]', 'assistant');
    await delay(1500);

    // Step 6: LLM responds
    await animateStep(6);
    addTypingIndicator('chatMessages2');
    await delay(1000);
    removeTypingIndicator();
    addMessage('chatMessages2', 'You have 2 meetings today: Team Standup at 9am and Design Review at 2pm.', 'success');

    if (btn) btn.disabled = false;
}
