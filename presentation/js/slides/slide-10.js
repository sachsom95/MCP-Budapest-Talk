// Slide 10: "The Token Math" - Animated Reveal
// ==============================================

let tokenMathPlaying = false;

function playTokenMath() {
    if (tokenMathPlaying) return;
    tokenMathPlaying = true;

    const slide = document.getElementById('slide-10');
    if (!slide) return;

    const rows = slide.querySelectorAll('.token-math-row');
    const warning = slide.querySelector('.token-warning');
    const impacts = slide.querySelector('.token-impacts');
    const btn = document.getElementById('playTokenMathBtn');

    // Disable button during animation
    if (btn) {
        btn.style.opacity = '0.5';
        btn.style.pointerEvents = 'none';
    }

    // Hide all elements first
    rows.forEach(row => {
        row.classList.add('hidden-row');
        row.classList.remove('show-row');
        const total = row.querySelector('.token-total');
        if (total) total.textContent = '0';
    });
    if (warning) {
        warning.classList.add('hidden-row');
        warning.classList.remove('show-row');
    }
    if (impacts) {
        impacts.classList.add('hidden-row');
        impacts.classList.remove('show-row');
    }

    // Animate rows one by one
    const totals = [3750, 11250, 22500, 75000];
    const delays = [300, 800, 1300, 1800, 2500, 3000];

    rows.forEach((row, index) => {
        setTimeout(() => {
            row.classList.remove('hidden-row');
            row.classList.add('show-row');

            // Animate the total counting up
            const totalEl = row.querySelector('.token-total');
            if (totalEl) {
                animateNumber(totalEl, 0, totals[index], 400);
            }
        }, delays[index]);
    });

    // Show warning banner
    setTimeout(() => {
        if (warning) {
            warning.classList.remove('hidden-row');
            warning.classList.add('show-row');
        }
    }, delays[4]);

    // Show impact cards
    setTimeout(() => {
        if (impacts) {
            impacts.classList.remove('hidden-row');
            impacts.classList.add('show-row');
        }

        // Re-enable button
        if (btn) {
            btn.style.opacity = '1';
            btn.style.pointerEvents = 'auto';
        }
        tokenMathPlaying = false;
    }, delays[5]);
}

function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    element.classList.add('counting');

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (end - start) * easeProgress);

        element.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.classList.remove('counting');
        }
    }

    requestAnimationFrame(update);
}

// Initialize observer for slide 10
function initSlide10Observer() {
    const slide10 = document.getElementById('slide-10');
    if (!slide10) return;

    const observer = new MutationObserver((mutations) => {
        if (slide10.classList.contains('active')) {
            // Reset to initial state when slide becomes active
            resetTokenMath();
        }
    });

    observer.observe(slide10, {
        attributes: true,
        attributeFilter: ['class']
    });
}

function resetTokenMath() {
    const slide = document.getElementById('slide-10');
    if (!slide) return;

    const rows = slide.querySelectorAll('.token-math-row');
    const warning = slide.querySelector('.token-warning');
    const impacts = slide.querySelector('.token-impacts');

    // Show all elements in final state
    rows.forEach((row, index) => {
        row.classList.remove('hidden-row');
        row.classList.add('show-row');
        const totals = [3750, 11250, 22500, 75000];
        const totalEl = row.querySelector('.token-total');
        if (totalEl) totalEl.textContent = totals[index].toLocaleString();
    });

    if (warning) {
        warning.classList.remove('hidden-row');
        warning.classList.add('show-row');
    }
    if (impacts) {
        impacts.classList.remove('hidden-row');
        impacts.classList.add('show-row');
    }

    tokenMathPlaying = false;
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(resetTokenMath, 500);
});
