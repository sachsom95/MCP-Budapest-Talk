// Slide 5: MCP Solution Animation
// ================================

let currentMcpExplanation = 0;
let isMcpAnimationPlaying = false;
let hasPlayedMcp = false;

// Progress through MCP explanations
async function nextMcpExplanation() {
    const btn = document.getElementById('nextMcpBtn');

    // Hide current explanation
    const currentStep = document.getElementById(`mcp-explanation-${currentMcpExplanation}`);
    if (currentStep) {
        currentStep.style.display = 'none';
    }

    currentMcpExplanation++;

    // Show next explanation
    const nextStep = document.getElementById(`mcp-explanation-${currentMcpExplanation}`);
    if (nextStep) {
        nextStep.style.display = 'block';
    }

    // Handle final step
    if (currentMcpExplanation >= 3) {
        if (btn) btn.style.display = 'none';
    }
}

// Play the MCP architecture animation
async function playMcpAnimation() {
    if (isMcpAnimationPlaying) return;
    isMcpAnimationPlaying = true;

    const btn = document.getElementById('playMcpBtn');
    if (btn) btn.disabled = true;

    const appConnections = ['line-app1', 'line-app2', 'line-app3', 'line-app4'];
    const resourceConnections = ['line-res1', 'line-res2', 'line-res3', 'line-res4'];
    const apps = ['app-claude', 'app-chatgpt', 'app-custom', 'app-more'];
    const resources = ['resource-calendar', 'resource-files', 'resource-database', 'resource-api'];

    // Reset opacities
    appConnections.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.setAttribute('opacity', '0');
    });
    resourceConnections.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.setAttribute('opacity', '0');
    });

    const mcpBox = document.getElementById('mcp-box');
    const mcpText = document.getElementById('mcp-text');
    const mcpSubtext = document.getElementById('mcp-subtext');
    if (mcpBox) mcpBox.setAttribute('opacity', '0');
    if (mcpText) mcpText.setAttribute('opacity', '0');
    if (mcpSubtext) mcpSubtext.setAttribute('opacity', '0');

    // Step 1: Highlight AI Apps (600ms)
    await delay(600);
    for (let i = 0; i < apps.length; i++) {
        await delay(200);
        const app = document.getElementById(apps[i]);
        if (app) {
            app.setAttribute('opacity', '1');
            app.style.transition = 'opacity 0.3s ease';
        }
    }

    // Step 2: Show MCP Layer (1000ms)
    await delay(800);
    if (mcpBox) {
        mcpBox.setAttribute('opacity', '1');
        mcpBox.style.transition = 'opacity 0.5s ease';
    }

    await delay(200);
    if (mcpText) {
        mcpText.setAttribute('opacity', '1');
        mcpText.style.transition = 'opacity 0.5s ease';
    }
    if (mcpSubtext) {
        mcpSubtext.setAttribute('opacity', '1');
        mcpSubtext.style.transition = 'opacity 0.5s ease';
    }

    // Highlight benefit 1
    const benefit1 = document.getElementById('benefit-1');
    if (benefit1) benefit1.style.opacity = '1';

    // Step 3: Connect Apps to MCP (800ms)
    await delay(800);
    for (let i = 0; i < appConnections.length; i++) {
        await delay(200);
        const conn = document.getElementById(appConnections[i]);
        if (conn) {
            conn.setAttribute('opacity', '1');
            conn.style.transition = 'opacity 0.3s ease';
        }
    }

    // Step 4: Highlight Resources (600ms)
    await delay(600);
    for (let i = 0; i < resources.length; i++) {
        await delay(150);
        const resource = document.getElementById(resources[i]);
        if (resource) {
            resource.setAttribute('opacity', '1');
            resource.style.transition = 'opacity 0.3s ease';
        }
    }

    // Highlight benefit 2
    const benefit2 = document.getElementById('benefit-2');
    if (benefit2) benefit2.style.opacity = '1';

    // Step 5: Connect MCP to Resources (800ms)
    await delay(800);
    for (let i = 0; i < resourceConnections.length; i++) {
        await delay(200);
        const conn = document.getElementById(resourceConnections[i]);
        if (conn) {
            conn.setAttribute('opacity', '1');
            conn.style.transition = 'opacity 0.3s ease';
        }
    }

    // Highlight benefit 3
    await delay(400);
    const benefit3 = document.getElementById('benefit-3');
    if (benefit3) benefit3.style.opacity = '1';

    await delay(1000);
    if (btn) {
        btn.disabled = false;
        btn.textContent = '🔄 Replay Animation';
    }
    isMcpAnimationPlaying = false;
}

// Initialize observer for slide 5
function initSlide5Observer() {
    const slide5 = document.getElementById('slide-5');
    if (!slide5) return;

    const observer = new MutationObserver((mutations) => {
        if (slide5.classList.contains('active')) {
            if (!hasPlayedMcp) {
                hasPlayedMcp = true;

                // Reset MCP explanation state
                currentMcpExplanation = 0;
                const exp0 = document.getElementById('mcp-explanation-0');
                if (exp0) exp0.style.display = 'block';

                const btn = document.getElementById('nextMcpBtn');
                if (btn) {
                    btn.textContent = 'Next →';
                    btn.style.display = 'block';
                }

                // Hide other explanations
                for (let i = 1; i <= 3; i++) {
                    const step = document.getElementById(`mcp-explanation-${i}`);
                    if (step) step.style.display = 'none';
                }

                // Reset benefits opacity
                const benefits = ['benefit-1', 'benefit-2', 'benefit-3'];
                benefits.forEach(id => {
                    const el = document.getElementById(id);
                    if (el) el.style.opacity = '0.3';
                });

                // Auto-play animation after a delay
                setTimeout(playMcpAnimation, 1000);
            }
        } else {
            hasPlayedMcp = false;
        }
    });

    observer.observe(slide5, {
        attributes: true,
        attributeFilter: ['class']
    });
}
