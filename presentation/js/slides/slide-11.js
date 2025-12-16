// Slide 11: "Anatomy of a Tool Definition" - Interactive
// ======================================================

// Tool definition data for different services
const toolDefinitions = {
    gdrive: {
        name: "gdrive.getDocument",
        icon: "ph-google-drive-logo",
        color: "ios-blue",
        tokens: "~150 tokens",
        code: [
            { type: 'key', text: 'name:', value: '"gdrive.getDocument"', valueColor: 'ios-green' },
            { type: 'key', text: 'description:', value: '"Retrieves a document' },
            { type: 'cont', text: '  from Google Drive by its unique' },
            { type: 'cont', text: '  identifier. Returns full content..."' },
            { type: 'key', text: 'parameters:', value: '' },
            { type: 'param', text: '  documentId:', value: '' },
            { type: 'sub', text: '    type:', value: 'string', valueColor: 'ios-orange' },
            { type: 'sub', text: '    required:', value: 'true', valueColor: 'ios-green' },
            { type: 'sub', text: '    description:', value: '"The unique ID"' },
            { type: 'param', text: '  fields:', value: '' },
            { type: 'sub', text: '    type:', value: 'string', valueColor: 'ios-orange' },
            { type: 'sub', text: '    required:', value: 'false', valueColor: 'ios-red' },
            { type: 'sub', text: '    description:', value: '"Fields to return"' },
            { type: 'key', text: 'returns:', value: '"Document object with' },
            { type: 'cont', text: '  title, body, metadata, sharing..."' }
        ]
    },
    salesforce: {
        name: "salesforce.updateRecord",
        icon: "ph-cloud",
        color: "ios-purple",
        tokens: "~200 tokens",
        code: [
            { type: 'key', text: 'name:', value: '"salesforce.updateRecord"', valueColor: 'ios-green' },
            { type: 'key', text: 'description:', value: '"Updates a record in' },
            { type: 'cont', text: '  Salesforce CRM. Supports all' },
            { type: 'cont', text: '  standard and custom objects..."' },
            { type: 'key', text: 'parameters:', value: '' },
            { type: 'param', text: '  objectType:', value: '' },
            { type: 'sub', text: '    type:', value: 'string', valueColor: 'ios-orange' },
            { type: 'sub', text: '    required:', value: 'true', valueColor: 'ios-green' },
            { type: 'sub', text: '    enum:', value: '["Account", "Contact", "Lead"...]' },
            { type: 'param', text: '  recordId:', value: '' },
            { type: 'sub', text: '    type:', value: 'string', valueColor: 'ios-orange' },
            { type: 'sub', text: '    required:', value: 'true', valueColor: 'ios-green' },
            { type: 'param', text: '  data:', value: '' },
            { type: 'sub', text: '    type:', value: 'object', valueColor: 'ios-orange' },
            { type: 'sub', text: '    description:', value: '"Fields to update"' },
            { type: 'key', text: 'returns:', value: '"Updated record with ID..."' }
        ]
    },
    slack: {
        name: "slack.sendMessage",
        icon: "ph-slack-logo",
        color: "ios-green",
        tokens: "~120 tokens",
        code: [
            { type: 'key', text: 'name:', value: '"slack.sendMessage"', valueColor: 'ios-green' },
            { type: 'key', text: 'description:', value: '"Sends a message to a' },
            { type: 'cont', text: '  Slack channel or direct message."' },
            { type: 'key', text: 'parameters:', value: '' },
            { type: 'param', text: '  channel:', value: '' },
            { type: 'sub', text: '    type:', value: 'string', valueColor: 'ios-orange' },
            { type: 'sub', text: '    required:', value: 'true', valueColor: 'ios-green' },
            { type: 'sub', text: '    description:', value: '"Channel ID or name"' },
            { type: 'param', text: '  text:', value: '' },
            { type: 'sub', text: '    type:', value: 'string', valueColor: 'ios-orange' },
            { type: 'sub', text: '    required:', value: 'true', valueColor: 'ios-green' },
            { type: 'param', text: '  thread_ts:', value: '' },
            { type: 'sub', text: '    type:', value: 'string', valueColor: 'ios-orange' },
            { type: 'sub', text: '    required:', value: 'false', valueColor: 'ios-red' },
            { type: 'key', text: 'returns:', value: '"Message timestamp and ID"' }
        ]
    },
    github: {
        name: "github.createPullRequest",
        icon: "ph-github-logo",
        color: "white",
        tokens: "~180 tokens",
        code: [
            { type: 'key', text: 'name:', value: '"github.createPullRequest"', valueColor: 'ios-green' },
            { type: 'key', text: 'description:', value: '"Creates a new pull' },
            { type: 'cont', text: '  request in a GitHub repository."' },
            { type: 'key', text: 'parameters:', value: '' },
            { type: 'param', text: '  repo:', value: '' },
            { type: 'sub', text: '    type:', value: 'string', valueColor: 'ios-orange' },
            { type: 'sub', text: '    required:', value: 'true', valueColor: 'ios-green' },
            { type: 'sub', text: '    description:', value: '"owner/repo format"' },
            { type: 'param', text: '  title:', value: '' },
            { type: 'sub', text: '    type:', value: 'string', valueColor: 'ios-orange' },
            { type: 'sub', text: '    required:', value: 'true', valueColor: 'ios-green' },
            { type: 'param', text: '  head:', value: '' },
            { type: 'sub', text: '    type:', value: 'string', valueColor: 'ios-orange' },
            { type: 'sub', text: '    description:', value: '"Source branch"' },
            { type: 'param', text: '  base:', value: '' },
            { type: 'sub', text: '    type:', value: 'string', valueColor: 'ios-orange' },
            { type: 'sub', text: '    default:', value: '"main"' },
            { type: 'key', text: 'returns:', value: '"PR number and URL"' }
        ]
    },
    postgres: {
        name: "postgres.query",
        icon: "ph-database",
        color: "ios-orange",
        tokens: "~100 tokens",
        code: [
            { type: 'key', text: 'name:', value: '"postgres.query"', valueColor: 'ios-green' },
            { type: 'key', text: 'description:', value: '"Executes a SQL query' },
            { type: 'cont', text: '  on the PostgreSQL database."' },
            { type: 'key', text: 'parameters:', value: '' },
            { type: 'param', text: '  sql:', value: '' },
            { type: 'sub', text: '    type:', value: 'string', valueColor: 'ios-orange' },
            { type: 'sub', text: '    required:', value: 'true', valueColor: 'ios-green' },
            { type: 'sub', text: '    description:', value: '"SQL query to execute"' },
            { type: 'param', text: '  params:', value: '' },
            { type: 'sub', text: '    type:', value: 'array', valueColor: 'ios-orange' },
            { type: 'sub', text: '    required:', value: 'false', valueColor: 'ios-red' },
            { type: 'sub', text: '    description:', value: '"Query parameters"' },
            { type: 'key', text: 'returns:', value: '"Query results as array"' }
        ]
    }
};

let currentToolDef = 'gdrive';

// Select a tool definition
function selectToolDef(serviceId) {
    currentToolDef = serviceId;
    const def = toolDefinitions[serviceId];

    // Update button states
    document.querySelectorAll('.tool-def-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.style.borderWidth = '1px';
        btn.style.borderColor = 'rgba(255,255,255,0.1)';
        btn.style.backgroundColor = 'rgba(255,255,255,0.05)';
        btn.style.color = 'var(--secondary)';
    });

    const activeBtn = document.getElementById(`toolbtn-${serviceId}`);
    if (activeBtn) {
        activeBtn.classList.add('active');
        activeBtn.style.borderWidth = '2px';
        const colorVar = def.color === 'white' ? 'rgba(255,255,255,0.5)' : `var(--${def.color})`;
        activeBtn.style.borderColor = colorVar;
        activeBtn.style.backgroundColor = def.color === 'white' ? 'rgba(255,255,255,0.2)' : `var(--${def.color})20`;
        activeBtn.style.color = def.color === 'white' ? 'white' : `var(--${def.color})`;
    }

    // Update icon
    const toolDefIcon = document.getElementById('toolDefIcon');
    const toolDefIconInner = document.getElementById('toolDefIconInner');
    if (toolDefIcon && toolDefIconInner) {
        toolDefIcon.style.backgroundColor = def.color === 'white' ? 'rgba(255,255,255,0.2)' : `var(--${def.color})20`;
        toolDefIcon.style.borderColor = def.color === 'white' ? 'rgba(255,255,255,0.3)' : `var(--${def.color})30`;
        toolDefIconInner.className = `ph ${def.icon} text-xl`;
        toolDefIconInner.style.color = def.color === 'white' ? 'white' : `var(--${def.color})`;
    }

    // Update name
    const toolDefName = document.getElementById('toolDefName');
    if (toolDefName) {
        toolDefName.textContent = def.name;
    }

    // Update token badge
    const tokenBadge = document.getElementById('tokenBadge');
    if (tokenBadge) {
        tokenBadge.textContent = def.tokens;
    }

    // Update code display with animation
    const codeDisplay = document.getElementById('codeDisplay');
    if (codeDisplay) {
        codeDisplay.innerHTML = '';

        def.code.forEach((line, index) => {
            const lineDiv = document.createElement('div');
            lineDiv.className = 'code-line';
            lineDiv.style.animationDelay = `${index * 0.03}s`;

            let html = '';
            const textColor = def.color === 'white' ? 'text-white' : `text-${def.color}`;

            if (line.type === 'key') {
                html = `<span class="text-ios-purple">${line.text}</span> <span class="${line.valueColor ? `text-${line.valueColor}` : 'text-secondary'}">${line.value}</span>`;
            } else if (line.type === 'cont') {
                html = `<span class="text-secondary">${line.text}</span>`;
            } else if (line.type === 'param') {
                html = `<span class="${textColor}">${line.text}</span>`;
            } else if (line.type === 'sub') {
                html = `<span class="text-tertiary">${line.text}</span> <span class="${line.valueColor ? `text-${line.valueColor}` : 'text-secondary'}">${line.value}</span>`;
            }

            lineDiv.innerHTML = html;
            codeDisplay.appendChild(lineDiv);
        });
    }
}

// Initialize observer for slide 11
function initSlide11Observer() {
    const slide11 = document.getElementById('slide-11');
    if (!slide11) return;

    const observer = new MutationObserver((mutations) => {
        if (slide11.classList.contains('active')) {
            selectToolDef('gdrive');
        }
    });

    observer.observe(slide11, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => selectToolDef('gdrive'), 100);
});
