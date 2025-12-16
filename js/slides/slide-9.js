// Slide 9: "What Goes Into Context?" - Interactive Hover Reveal
// =============================================================

function initSlide9Interactions() {
    const slide = document.getElementById('slide-9');
    if (!slide) return;

    const hoverItems = slide.querySelectorAll('.context-layer-hover');
    const defaultChat = document.getElementById('default-chat');
    const hiddenContents = slide.querySelectorAll('.hidden-content');

    hoverItems.forEach(item => {
        const revealId = item.dataset.reveal;
        const revealEl = document.getElementById(`reveal-${revealId}`);
        const chatEl = slide.querySelector(`[data-chat="${revealId}"]`);

        item.addEventListener('mouseenter', () => {
            // For hidden items (system-instructions, tool-definitions, tool-call, tool-result)
            // Show the expanded content and hide the default chat
            if (revealEl) {
                // Hide default chat
                if (defaultChat) defaultChat.classList.add('hidden');
                // Hide all other reveals
                hiddenContents.forEach(el => el.classList.add('hidden'));
                // Show this reveal
                revealEl.classList.remove('hidden');
            }

            // For visible items, just highlight them
            if (chatEl) {
                chatEl.classList.add('highlighted');
            }
        });

        item.addEventListener('mouseleave', () => {
            // Hide all reveals and show default chat
            if (revealEl) {
                revealEl.classList.add('hidden');
                if (defaultChat) defaultChat.classList.remove('hidden');
            }

            if (chatEl) {
                chatEl.classList.remove('highlighted');
            }
        });
    });
}

// Initialize observer for slide 9
function initSlide9Observer() {
    const slide9 = document.getElementById('slide-9');
    if (!slide9) return;

    // Initialize immediately if slide exists
    initSlide9Interactions();

    const observer = new MutationObserver((mutations) => {
        if (slide9.classList.contains('active')) {
            initSlide9Interactions();
        }
    });

    observer.observe(slide9, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        initSlide9Interactions();
    }, 500);
});
