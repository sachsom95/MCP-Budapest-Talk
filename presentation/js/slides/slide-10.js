// Slide 10: "MCP Servers Expose Tools" - Interactive
// ===================================================

// Service data with tools
const serviceData = {
    gdrive: {
        name: "Google Drive MCP Server",
        icon: "ph-google-drive-logo",
        color: "ios-blue",
        toolCount: 25,
        moreCount: 17,
        tools: [
            { icon: "ph-file", name: "getDocument" },
            { icon: "ph-magnifying-glass", name: "searchFiles" },
            { icon: "ph-plus", name: "createFile" },
            { icon: "ph-trash", name: "deleteFile" },
            { icon: "ph-share", name: "shareFile" },
            { icon: "ph-lock", name: "getPermissions" },
            { icon: "ph-folder", name: "listFolders" },
            { icon: "ph-arrows-left-right", name: "moveFile" }
        ]
    },
    salesforce: {
        name: "Salesforce MCP Server",
        icon: "ph-cloud",
        color: "ios-purple",
        toolCount: 32,
        moreCount: 24,
        tools: [
            { icon: "ph-user", name: "getContact" },
            { icon: "ph-users", name: "listAccounts" },
            { icon: "ph-currency-dollar", name: "getOpportunity" },
            { icon: "ph-chart-line", name: "queryReports" },
            { icon: "ph-pencil", name: "updateRecord" },
            { icon: "ph-plus-circle", name: "createLead" },
            { icon: "ph-magnifying-glass", name: "searchSOQL" },
            { icon: "ph-note", name: "addNote" }
        ]
    },
    slack: {
        name: "Slack MCP Server",
        icon: "ph-slack-logo",
        color: "ios-green",
        toolCount: 18,
        moreCount: 10,
        tools: [
            { icon: "ph-chat", name: "sendMessage" },
            { icon: "ph-chats", name: "getChannels" },
            { icon: "ph-user", name: "getUserInfo" },
            { icon: "ph-upload", name: "uploadFile" },
            { icon: "ph-bell", name: "setReminder" },
            { icon: "ph-magnifying-glass", name: "searchMessages" },
            { icon: "ph-at", name: "mentionUser" },
            { icon: "ph-smiley", name: "addReaction" }
        ]
    },
    github: {
        name: "GitHub MCP Server",
        icon: "ph-github-logo",
        color: "white",
        toolCount: 28,
        moreCount: 20,
        tools: [
            { icon: "ph-git-pull-request", name: "createPR" },
            { icon: "ph-git-branch", name: "listBranches" },
            { icon: "ph-bug", name: "createIssue" },
            { icon: "ph-code", name: "getFileContent" },
            { icon: "ph-git-commit", name: "getCommits" },
            { icon: "ph-users", name: "listCollaborators" },
            { icon: "ph-star", name: "starRepo" },
            { icon: "ph-git-merge", name: "mergePR" }
        ]
    },
    postgres: {
        name: "PostgreSQL MCP Server",
        icon: "ph-database",
        color: "ios-orange",
        toolCount: 15,
        moreCount: 7,
        tools: [
            { icon: "ph-magnifying-glass", name: "query" },
            { icon: "ph-table", name: "listTables" },
            { icon: "ph-rows", name: "describeTable" },
            { icon: "ph-plus", name: "insertRow" },
            { icon: "ph-pencil", name: "updateRows" },
            { icon: "ph-trash", name: "deleteRows" },
            { icon: "ph-database", name: "createTable" },
            { icon: "ph-chart-bar", name: "getStats" }
        ]
    }
};

let currentService = 'gdrive';

// Select a service and update the display
function selectService(serviceId) {
    currentService = serviceId;
    const service = serviceData[serviceId];

    // Update button states
    document.querySelectorAll('.service-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.style.borderWidth = '1px';
        btn.style.borderColor = 'rgba(255,255,255,0.1)';
    });

    const activeBtn = document.getElementById(`btn-${serviceId}`);
    if (activeBtn) {
        activeBtn.classList.add('active');
        activeBtn.style.borderWidth = '2px';
        const colorVar = service.color === 'white' ? 'rgba(255,255,255,0.5)' : `var(--${service.color})`;
        activeBtn.style.borderColor = colorVar;
    }

    // Update header
    const serverIcon = document.getElementById('serverIcon');
    const serverIconInner = document.getElementById('serverIconInner');
    const serverName = document.getElementById('serverName');

    if (serverIcon && serverIconInner && serverName) {
        // Update icon background
        serverIcon.className = `w-12 h-12 rounded-xl flex items-center justify-center border`;
        serverIcon.style.backgroundColor = service.color === 'white' ? 'rgba(255,255,255,0.2)' : `var(--${service.color})20`;
        serverIcon.style.borderColor = service.color === 'white' ? 'rgba(255,255,255,0.3)' : `var(--${service.color})30`;

        // Update icon
        serverIconInner.className = `ph ${service.icon} text-2xl`;
        serverIconInner.style.color = service.color === 'white' ? 'white' : `var(--${service.color})`;

        // Update name
        serverName.textContent = service.name;
    }

    // Update tool grid with animation
    const toolGrid = document.getElementById('toolGrid');
    if (toolGrid) {
        toolGrid.innerHTML = '';

        service.tools.forEach((tool, index) => {
            const toolDiv = document.createElement('div');
            toolDiv.className = 'tool-item p-2 rounded-lg bg-white/5 border border-white/10 flex items-center gap-2';
            toolDiv.style.animationDelay = `${index * 0.05}s`;

            const iconColor = service.color === 'white' ? 'text-white' : `text-${service.color}`;
            toolDiv.innerHTML = `
                <i class="ph ${tool.icon} ${iconColor} text-sm"></i>
                <span class="text-xs text-secondary font-mono">${tool.name}</span>
            `;

            toolGrid.appendChild(toolDiv);
        });
    }

    // Update more tools indicator
    const moreTools = document.getElementById('moreTools');
    const moreToolsText = document.getElementById('moreToolsText');
    if (moreTools && moreToolsText) {
        moreTools.style.backgroundColor = service.color === 'white' ? 'rgba(255,255,255,0.1)' : `var(--${service.color})10`;
        moreTools.style.borderColor = service.color === 'white' ? 'rgba(255,255,255,0.2)' : `var(--${service.color})20`;
        moreToolsText.textContent = `+ ${service.moreCount} more tools...`;
        moreToolsText.style.color = service.color === 'white' ? 'white' : `var(--${service.color})`;
    }

    // Update tool count
    const toolCount = document.getElementById('toolCount');
    if (toolCount) {
        toolCount.textContent = service.toolCount;
    }
}

// Initialize slide 10 when it becomes active
function initSlide10Observer() {
    const slide10 = document.getElementById('slide-10');
    if (!slide10) return;

    const observer = new MutationObserver((mutations) => {
        if (slide10.classList.contains('active')) {
            // Initialize with Google Drive selected
            selectService('gdrive');
        }
    });

    observer.observe(slide10, {
        attributes: true,
        attributeFilter: ['class']
    });

    // Also initialize immediately if already loaded
    if (slide10.classList.contains('active')) {
        selectService('gdrive');
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    // Initial render
    setTimeout(() => selectService('gdrive'), 100);
});
