// MCP Presentation - Core Navigation & Loading
// ============================================

let currentSlide = 0;
const totalSlides = 20;

// Theme Management
// ================

function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    html.setAttribute('data-theme', newTheme);
    updateThemeToggleUI(newTheme);

    // Save preference
    localStorage.setItem('presentation-theme', newTheme);
}

function updateThemeToggleUI(theme) {
    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');

    if (icon && label) {
        if (theme === 'light') {
            icon.textContent = '🌙';
            label.textContent = 'Dark';
        } else {
            icon.textContent = '☀️';
            label.textContent = 'Light';
        }
    }
}

function initializeTheme() {
    // Check for saved preference or default to dark
    const savedTheme = localStorage.getItem('presentation-theme') || 'dark';

    if (savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        updateThemeToggleUI('light');
    }

    // Also support keyboard shortcut 'T' for toggle
    document.addEventListener('keydown', (e) => {
        if (e.key === 't' || e.key === 'T') {
            // Don't toggle if typing in an input
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
            toggleTheme();
        }
    });
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', initializeTheme);

// Load all slides dynamically
async function loadSlides() {
    const container = document.getElementById('presentation');

    for (let i = 0; i <= 19; i++) {
        try {
            const response = await fetch(`slides/slide-${i}.html?t=${Date.now()}`);
            if (!response.ok) throw new Error(`Failed to load slide-${i}.html`);
            const html = await response.text();
            container.insertAdjacentHTML('beforeend', html);
        } catch (error) {
            console.error(`Error loading slide ${i}:`, error);
        }
    }
}

// Initialize the presentation after slides are loaded
function initializePresentation() {
    // Create indicator dots
    createIndicatorDots();

    // Set up keyboard navigation
    setupKeyboardNavigation();

    // Initialize first slide
    updateSlide();

    // Initialize slide-specific scripts
    initializeSlideScripts();
}

// Create navigation indicator dots
function createIndicatorDots() {
    const indicator = document.getElementById('indicator');
    indicator.innerHTML = '';

    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot-indicator';
        if (i === 0) dot.classList.add('active');
        dot.onclick = () => goToSlide(i);
        indicator.appendChild(dot);
    }
}

// Update slide display
function updateSlide() {
    document.querySelectorAll('.slide').forEach((slide, index) => {
        slide.classList.remove('active', 'prev');
        if (index < currentSlide) {
            slide.classList.add('prev');
        }
    });

    const activeSlide = document.getElementById(`slide-${currentSlide}`);
    if (activeSlide) {
        activeSlide.classList.add('active');

        // GSAP Animation for slide content
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(
                activeSlide.querySelectorAll('h1, h2, h3, p, .info-box, .chat-container, .glass, .glass-panel, button, .code-block, .flow-panel'),
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power3.out" }
            );
        }
    }

    // Update indicator dots
    document.querySelectorAll('.dot-indicator').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });

    // Update header indicator
    const slideNum = String(currentSlide + 1).padStart(2, '0');
    const totalNum = String(totalSlides).padStart(2, '0');
    const headerIndicator = document.getElementById('header-slide-indicator');
    if (headerIndicator) {
        headerIndicator.innerText = `${slideNum} / ${totalNum}`;
    }

    // Update navigation button states
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    if (prevBtn) prevBtn.disabled = currentSlide === 0;
    if (nextBtn) nextBtn.disabled = currentSlide === totalSlides - 1;
}

// Navigation functions
function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updateSlide();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlide();
    }
}

function goToSlide(index) {
    currentSlide = index;
    updateSlide();
}

// Keyboard navigation
function setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevSlide();
        }
    });
}

// Initialize slide-specific scripts (called after slides are loaded)
function initializeSlideScripts() {
    // Set up MutationObservers for slides that need them
    if (typeof initSlide1Observer === 'function') initSlide1Observer();
    if (typeof initSlide2Observer === 'function') initSlide2Observer();
    if (typeof initSlide5Observer === 'function') initSlide5Observer();
    if (typeof initSlide6Observer === 'function') initSlide6Observer();
    if (typeof initSlide7Observer === 'function') initSlide7Observer();
    if (typeof initSlide8Observer === 'function') initSlide8Observer();
    if (typeof initSlide9Observer === 'function') initSlide9Observer();
    if (typeof initSlide10Observer === 'function') initSlide10Observer();
    if (typeof initSlide11Observer === 'function') initSlide11Observer();
    if (typeof initSlide12Observer === 'function') initSlide12Observer();
    if (typeof initSlide16Observer === 'function') initSlide16Observer();
}
