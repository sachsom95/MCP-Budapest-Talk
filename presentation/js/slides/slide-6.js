// Slide 6: Protex MCP Example Animation
// ======================================

let currentProtexExplanation = 0;
let isProtexAnimationPlaying = false;
let hasPlayedProtex = false;

// Progress through Protex explanations
async function nextProtexExplanation() {
    const btn = document.getElementById('nextProtexBtn');

    // Hide current explanation
    const currentStep = document.getElementById(`protex-explanation-${currentProtexExplanation}`);
    if (currentStep) {
        currentStep.style.display = 'none';
    }

    currentProtexExplanation++;

    // Show next explanation
    const nextStep = document.getElementById(`protex-explanation-${currentProtexExplanation}`);
    if (nextStep) {
        nextStep.style.display = 'block';
    }

    // Handle final step
    if (currentProtexExplanation >= 3) {
        if (btn) btn.style.display = 'none';
    }
}

// Play the Protex connection animation
async function playProtexAnimation() {
    if (isProtexAnimationPlaying) return;
    isProtexAnimationPlaying = true;

    const btn = document.getElementById('playProtexBtn');
    if (btn) btn.disabled = true;

    const servers = ['server-device-doctor', 'server-hasura'];
    const clients = ['client-protex-intel', 'client-vscode', 'client-cursor', 'client-claude-code'];
    const ddConnections = ['line-dd-pi', 'line-dd-vscode', 'line-dd-cursor', 'line-dd-claude'];
    const hasuraConnections = ['line-hasura-pi', 'line-hasura-vscode', 'line-hasura-cursor', 'line-hasura-claude'];

    // Reset opacities
    servers.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.setAttribute('opacity', '0');
    });
    clients.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.setAttribute('opacity', '0');
    });
    [...ddConnections, ...hasuraConnections].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.setAttribute('opacity', '0');
    });

    // Step 1: Show MCP Servers (left side)
    await delay(600);

    // Show Device Doctor
    const ddServer = document.getElementById('server-device-doctor');
    if (ddServer) {
        ddServer.setAttribute('opacity', '1');
        ddServer.style.transition = 'opacity 0.5s ease';
    }

    await delay(400);

    // Show Hasura
    const hasuraServer = document.getElementById('server-hasura');
    if (hasuraServer) {
        hasuraServer.setAttribute('opacity', '1');
        hasuraServer.style.transition = 'opacity 0.5s ease';
    }

    // Highlight benefit 1
    const benefit1 = document.getElementById('protex-benefit-1');
    if (benefit1) benefit1.style.opacity = '1';

    // Step 2: Show all AI clients (right side)
    await delay(800);
    for (let i = 0; i < clients.length; i++) {
        await delay(250);
        const client = document.getElementById(clients[i]);
        if (client) {
            client.setAttribute('opacity', '1');
            client.style.transition = 'opacity 0.4s ease';
        }
    }

    // Highlight benefit 2
    await delay(400);
    const benefit2 = document.getElementById('protex-benefit-2');
    if (benefit2) benefit2.style.opacity = '1';

    // Step 3: Show Device Doctor connections
    await delay(800);
    for (let i = 0; i < ddConnections.length; i++) {
        await delay(200);
        const conn = document.getElementById(ddConnections[i]);
        if (conn) {
            conn.setAttribute('opacity', '1');
            conn.style.transition = 'opacity 0.4s ease';
        }
    }

    // Highlight benefit 3
    await delay(400);
    const benefit3 = document.getElementById('protex-benefit-3');
    if (benefit3) benefit3.style.opacity = '1';

    // Step 4: Show Hasura connections
    await delay(600);
    for (let i = 0; i < hasuraConnections.length; i++) {
        await delay(200);
        const conn = document.getElementById(hasuraConnections[i]);
        if (conn) {
            conn.setAttribute('opacity', '1');
            conn.style.transition = 'opacity 0.4s ease';
        }
    }

    // Highlight benefit 4
    await delay(400);
    const benefit4 = document.getElementById('protex-benefit-4');
    if (benefit4) benefit4.style.opacity = '1';

    await delay(1000);
    if (btn) {
        btn.disabled = false;
        btn.textContent = '🔄 Replay Connections';
    }
    isProtexAnimationPlaying = false;
}

// Initialize observer for slide 6
function initSlide6Observer() {
    const slide6 = document.getElementById('slide-6');
    if (!slide6) return;

    const observer = new MutationObserver((mutations) => {
        if (slide6.classList.contains('active')) {
            if (!hasPlayedProtex) {
                hasPlayedProtex = true;

                // Reset Protex explanation state
                currentProtexExplanation = 0;
                const exp0 = document.getElementById('protex-explanation-0');
                if (exp0) exp0.style.display = 'block';

                const btn = document.getElementById('nextProtexBtn');
                if (btn) {
                    btn.textContent = 'Next →';
                    btn.style.display = 'block';
                }

                // Hide other explanations
                for (let i = 1; i <= 3; i++) {
                    const step = document.getElementById(`protex-explanation-${i}`);
                    if (step) step.style.display = 'none';
                }

                // Reset benefits opacity
                const benefits = ['protex-benefit-1', 'protex-benefit-2', 'protex-benefit-3', 'protex-benefit-4'];
                benefits.forEach(id => {
                    const el = document.getElementById(id);
                    if (el) el.style.opacity = '0.3';
                });

                // Auto-play animation after a delay
                setTimeout(playProtexAnimation, 1000);
            }
        } else {
            hasPlayedProtex = false;
        }
    });

    observer.observe(slide6, {
        attributes: true,
        attributeFilter: ['class']
    });
}
