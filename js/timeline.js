const TIMELINE_DATA = {
    "India": {
        "General": [
            { id: 1, title: "Election Announced", duration: "Day 1", icon: "megaphone", desc: "The Election Commission of India (ECI) announces the schedule. The Model Code of Conduct (MCC) comes into force immediately.", roles: "ECI, Political Parties" },
            { id: 2, title: "Nominations Open", duration: "Days 7-14", icon: "file-text", desc: "Candidates file their nomination papers along with affidavits detailing their assets, liabilities, and criminal records (if any).", roles: "Candidates, Returning Officer" },
            { id: 3, title: "Scrutiny & Withdrawal", duration: "Days 15-18", icon: "search", desc: "Nomination papers are scrutinized. Candidates are given a window to withdraw their nominations.", roles: "Returning Officer" },
            { id: 4, title: "Campaign Period", duration: "Days 18-35", icon: "mic", desc: "Intense political campaigning, rallies, and public meetings. Must end 48 hours before polling.", roles: "Candidates, Voters" },
            { id: 5, title: "Silence Period", duration: "48 Hours Pre-Poll", icon: "volume-x", desc: "No public campaigning is allowed. This gives voters a peaceful period to decide.", roles: "Voters" },
            { id: 6, title: "Election Day(s)", duration: "Polling Day", icon: "box-select", desc: "Voters cast their ballots using Electronic Voting Machines (EVMs) and VVPATs. Often held in multiple phases.", roles: "Voters, Polling Staff" },
            { id: 7, title: "Exit Polls", duration: "After Last Phase", icon: "bar-chart-2", desc: "Media organizations release exit poll data predicting the outcome (only allowed after the final phase of voting concludes).", roles: "Media" },
            { id: 8, title: "Counting Day", duration: "Scheduled Date", icon: "calculator", desc: "EVMs are opened in the presence of candidate representatives and votes are counted.", roles: "ECI, Candidates" },
            { id: 9, title: "Results Declared", duration: "Counting Day", icon: "check-circle", desc: "Official declaration of the winning candidates for each constituency.", roles: "Returning Officer" },
            { id: 10, title: "Government Formation", duration: "Post-Results", icon: "landmark", desc: "The party or coalition with a majority in the Lok Sabha is invited by the President to form the government.", roles: "President, MPs" }
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();
    
    const track = document.getElementById('timeline-track');
    const progressBar = document.getElementById('timeline-progress');
    const panel = document.getElementById('side-panel');
    const panelContent = document.getElementById('panel-content');
    const closeBtn = document.getElementById('close-panel');
    const generateBtn = document.getElementById('generate-tl-btn');

    let currentNodes = [];

    function renderTimeline(country, type) {
        // Fallback to India General if specific data not found
        const data = (TIMELINE_DATA[country] && TIMELINE_DATA[country][type]) || TIMELINE_DATA["India"]["General"];
        
        // Clear track except for line and progress
        const nodesToRemove = track.querySelectorAll('.timeline-node');
        nodesToRemove.forEach(n => n.remove());

        currentNodes = data;
        progressBar.style.width = '0%';

        data.forEach((phase, index) => {
            const node = document.createElement('div');
            node.className = 'timeline-node';
            node.style.marginLeft = index === 0 ? '0' : '60px'; // spacing
            node.dataset.id = phase.id;

            node.innerHTML = `
                <div class="node-point"></div>
                <div class="node-content">
                    <i data-lucide="${phase.icon}" style="color: var(--gold-primary); margin-bottom: 8px;"></i>
                    <div class="node-title">Phase ${phase.id}</div>
                    <div class="node-date">${phase.title}</div>
                </div>
            `;

            node.addEventListener('click', () => openPanel(phase, node));
            track.appendChild(node);
        });

        if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();

        // Animate line
        setTimeout(() => {
            progressBar.style.width = '100%';
            
            // Sequentially highlight nodes
            const nodeElements = track.querySelectorAll('.timeline-node');
            nodeElements.forEach((el, i) => {
                setTimeout(() => {
                    el.classList.add('past');
                    if (i === nodeElements.length - 1) {
                        el.classList.remove('past');
                        el.classList.add('active'); // Last one active just for show
                    }
                }, (i * 150)); // 1.5s total line anim / 10 nodes
            });
        }, 100);
    }

    function openPanel(phase, nodeElement) {
        // Update active states
        document.querySelectorAll('.timeline-node').forEach(n => n.classList.remove('active'));
        nodeElement.classList.add('active');

        const aiContext = encodeURIComponent(`Explain the "${phase.title}" phase of an election.`);

        panelContent.innerHTML = `
            <div class="panel-badge">Phase ${phase.id}</div>
            <h2 style="color: var(--gold-primary); margin-bottom: 16px; font-size: 2rem;">${phase.title}</h2>
            
            <div style="display: flex; gap: 8px; margin-bottom: 24px; color: var(--text-secondary); font-size: 0.9rem;">
                <i data-lucide="clock" style="width: 16px;"></i> ${phase.duration}
            </div>

            <p style="font-size: 1.1rem; line-height: 1.6; margin-bottom: 32px;">${phase.desc}</p>

            <div style="margin-bottom: 32px;">
                <h4 style="color: var(--text-secondary); text-transform: uppercase; font-size: 0.8rem; margin-bottom: 8px;">Key Roles</h4>
                <div style="background: var(--bg-elevated); padding: 12px; border-radius: 8px; border: 1px solid var(--border-subtle);">
                    ${phase.roles}
                </div>
            </div>

            <a href="ai-guide.html?context=${aiContext}" class="btn btn-gold" style="width: 100%;">
                <i data-lucide="bot"></i> Ask AI about this phase
            </a>
        `;
        
        if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();
        panel.classList.add('open');
    }

    closeBtn.addEventListener('click', () => {
        panel.classList.remove('open');
        document.querySelectorAll('.timeline-node').forEach(n => n.classList.remove('active'));
    });

    generateBtn.addEventListener('click', () => {
        const type = document.getElementById('tl-type').value;
        renderTimeline("India", type);
    });

    // Initial render
    renderTimeline("India", "General");
});
