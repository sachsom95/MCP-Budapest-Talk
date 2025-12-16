// Slide 9: "What Goes Into Context?" - Interactive Hover Reveal
// =============================================================

function initSlide9Interactions() {
    const slide = document.getElementById('slide-9');
    if (!slide) return;

    const hoverItems = slide.querySelectorAll('.context-layer-hover');

    hoverItems.forEach(item => {
        const revealId = item.dataset.reveal;
        const revealEl = document.getElementById(`reveal-${revealId}`);
        const chatEl = slide.querySelector(`[data-chat="${revealId}"]`);

        // Remove any existing listeners first
        item.onmouseenter = null;
        item.onmouseleave = null;

        item.addEventListener('mouseenter', () => {
            // Show reveal overlay for hidden items
            if (revealEl) {
                revealEl.style.opacity = '1';
                revealEl.style.pointerEvents = 'auto';
            }
            // Highlight corresponding chat item
            if (chatEl) {
                chatEl.classList.add('highlighted');
            }
        });

        item.addEventListener('mouseleave', () => {
            if (revealEl) {
                revealEl.style.opacity = '0';
                revealEl.style.pointerEvents = 'none';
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
