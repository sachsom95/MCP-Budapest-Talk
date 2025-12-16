// MCP Presentation - Shared Animation Helpers
// ============================================

// Add a message to a chat container
function addMessage(container, text, type) {
    console.log('Adding message:', container, type, text.substring(0, 50));
    const messagesDiv = document.getElementById(container);
    if (!messagesDiv) {
        console.error('Messages div not found:', container);
        return;
    }
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${type}`;
    bubble.textContent = text;
    messagesDiv.appendChild(bubble);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    console.log('Message added, scroll height:', messagesDiv.scrollHeight);
}

// Add typing indicator to chat
function addTypingIndicator(container) {
    console.log('Adding typing indicator to:', container);
    const messagesDiv = document.getElementById(container);
    if (!messagesDiv) {
        console.error('Messages div not found:', container);
        return;
    }
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble assistant';
    bubble.innerHTML = '<div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>';
    bubble.id = 'typing-indicator';
    messagesDiv.appendChild(bubble);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    return bubble;
}

// Remove typing indicator
function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
        console.log('Removing typing indicator');
        indicator.remove();
    }
}

// Helper function for delays
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
