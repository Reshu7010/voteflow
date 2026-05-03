import { Utils } from './utils.js';
import { Auth } from './auth.js';

const JOURNEY_STEPS = [
    {
        id: 'eligibility',
        title: 'Am I Eligible?',
        icon: 'user-check',
        content: `
            <h2>Check Your Eligibility</h2>
            <p>Before registering, ensure you meet the basic criteria to be a voter in India.</p>
            <div class="fact-box">
                <strong>Did You Know?</strong> The voting age in India was reduced from 21 to 18 years in 1989 through the 61st Amendment Act.
            </div>
        `,
        checklist: [
            { id: 'age', text: 'I am 18 years of age or older.' },
            { id: 'citizen', text: 'I am a citizen of India.' },
            { id: 'resident', text: 'I am an ordinary resident of the polling area.' }
        ]
    },
    {
        id: 'register',
        title: 'Register to Vote',
        icon: 'clipboard-list',
        content: `
            <h2>Get on the Electoral Roll</h2>
            <p>You must be registered to vote. This means your name must appear on the voter list (Electoral Roll).</p>
            <div class="fact-box">
                <strong>Important:</strong> You can apply online via the Voter Portal or using Form 6 offline.
            </div>
        `,
        checklist: [
            { id: 'form6', text: 'I have filled out Form 6 (for new voters).' },
            { id: 'id_proof', text: 'I have submitted my age and address proof.' },
            { id: 'epic_rcvd', text: 'I have received my EPIC (Voter ID card) or checked my name online.' }
        ]
    },
    {
        id: 'polling_station',
        title: 'Find Polling Station',
        icon: 'map-pin',
        content: `
            <h2>Locate Your Booth</h2>
            <p>You can only vote at the specific polling booth assigned to your residential address.</p>
        `,
        checklist: [
            { id: 'check_app', text: 'I have checked my booth location on the Voter Helpline App or NVSP.' },
            { id: 'slip', text: 'I have received my official Voter Information Slip.' }
        ]
    },
    {
        id: 'voting_day',
        title: 'Casting Your Vote',
        icon: 'box-select',
        content: `
            <h2>At the Polling Station</h2>
            <p>Voting in India is done via Electronic Voting Machines (EVMs) equipped with VVPAT for verification.</p>
        `,
        checklist: [
            { id: 'bring_id', text: 'I know to bring my Voter ID or an approved alternate photo ID.' },
            { id: 'evm', text: 'I understand how to press the blue button next to my candidate on the EVM.' },
            { id: 'vvpat', text: 'I know to look at the VVPAT slip for 7 seconds to verify my vote.' }
        ]
    },
    {
        id: 'completion',
        title: 'Journey Complete',
        icon: 'award',
        content: `
            <div id="completion-screen">
                <h2 class="text-gold" style="font-size: 3rem; margin-bottom: 16px;">You're Ready to Vote! 🗳️</h2>
                <p style="font-size: 1.2rem; margin-bottom: 40px;">You've completed all the preparatory steps. Democracy relies on informed citizens like you.</p>
                
                <div class="certificate-card">
                    <i data-lucide="shield-check" style="width: 64px; height: 64px; color: var(--gold-primary); margin-bottom: 16px;"></i>
                    <h3 style="font-family: var(--font-hero); font-size: 2rem; margin-bottom: 8px;">VoteFlow Civic Ready Badge</h3>
                    <p class="text-secondary">Issued to informed citizens.</p>
                </div>

                <button class="btn btn-gold" onclick="window.print()"><i data-lucide="printer"></i> Print Checklist</button>
            </div>
        `,
        checklist: []
    }
];

document.addEventListener('DOMContentLoaded', () => {
    if (!Auth.requireAuth()) return;

    const onboardingScreen = document.getElementById('onboarding-screen');
    const startBtn = document.getElementById('start-journey-btn');
    const stepperNav = document.getElementById('stepper-nav');
    const stepContainer = document.getElementById('step-container');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');

    let currentStepIndex = 0;
    
    // Load state
    const hasOnboarded = Utils.getLocalData('journey_onboarded', false);
    const savedChecks = Utils.getLocalData('journey_checks', {});

    if (hasOnboarded) {
        onboardingScreen.classList.add('hidden');
        initJourney();
    }

    startBtn.addEventListener('click', () => {
        Utils.saveLocalData('voteflow_country', "India");
        Utils.saveLocalData('journey_onboarded', true);
        onboardingScreen.classList.add('hidden');
        initJourney();
    });

    function initJourney() {
        renderSidebar();
        renderStep(currentStepIndex);
        updateProgress();
    }

    function renderSidebar() {
        stepperNav.innerHTML = '';
        JOURNEY_STEPS.forEach((step, index) => {
            const link = document.createElement('div');
            link.className = `step-link ${index === currentStepIndex ? 'active' : ''}`;
            
            // Check if all checklist items for this step are done
            let isCompleted = false;
            if (step.checklist.length > 0) {
                isCompleted = step.checklist.every(item => savedChecks[item.id]);
            }
            if (isCompleted) link.classList.add('completed');

            link.innerHTML = `
                <div class="step-dot"></div>
                <span style="font-weight: 500;">${step.title}</span>
            `;
            link.addEventListener('click', () => {
                currentStepIndex = index;
                renderSidebar();
                renderStep(index);
            });
            stepperNav.appendChild(link);
        });
    }

    function renderStep(index) {
        const step = JOURNEY_STEPS[index];
        
        let checklistHTML = '';
        if (step.checklist.length > 0) {
            checklistHTML = `<div class="checklist">`;
            step.checklist.forEach(item => {
                const isChecked = savedChecks[item.id] ? 'checked' : '';
                checklistHTML += `
                    <label class="checklist-item ${isChecked}">
                        <input type="checkbox" data-id="${item.id}" ${isChecked ? 'checked' : ''}>
                        <span>${item.text}</span>
                    </label>
                `;
            });
            checklistHTML += `</div>`;
        }

        let navButtons = '<div class="step-nav-buttons">';
        if (index > 0) {
            navButtons += `<button class="btn btn-ghost" id="prev-step-btn">&larr; Previous</button>`;
        } else {
            navButtons += `<div></div>`;
        }
        if (index < JOURNEY_STEPS.length - 1) {
            navButtons += `<button class="btn btn-gold" id="next-step-btn">Next Step &rarr;</button>`;
        }
        navButtons += '</div>';

        const aiContext = encodeURIComponent(`I am currently on the "${step.title}" step of my voting journey.`);

        stepContainer.innerHTML = `
            <div class="step-view active">
                <div class="step-header">
                    <span class="badge" style="margin-bottom: 16px;">Step ${index + 1} of ${JOURNEY_STEPS.length}</span>
                    <h1 class="text-gold"><i data-lucide="${step.icon}" style="vertical-align: middle; margin-right: 12px; width: 36px; height: 36px;"></i>${step.title}</h1>
                </div>
                ${step.content}
                ${checklistHTML}
                
                ${index !== JOURNEY_STEPS.length - 1 ? `
                <div style="margin-top: 24px;">
                    <a href="ai-guide.html?context=${aiContext}" class="btn btn-ghost" style="font-size: 0.9rem;">
                        <i data-lucide="bot"></i> Ask AI about this step
                    </a>
                </div>
                ` : ''}

                ${navButtons}
            </div>
        `;

        if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();

        // Bind Checkboxes
        document.querySelectorAll('.checklist-item input').forEach(input => {
            input.addEventListener('change', (e) => {
                const id = e.target.getAttribute('data-id');
                savedChecks[id] = e.target.checked;
                Utils.saveLocalData('journey_checks', savedChecks);
                
                const label = e.target.closest('.checklist-item');
                if (e.target.checked) {
                    label.classList.add('checked');
                } else {
                    label.classList.remove('checked');
                }
                
                updateProgress();
                renderSidebar();
            });
        });

        // Bind Nav Buttons
        const nextBtn = document.getElementById('next-step-btn');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentStepIndex++;
                renderSidebar();
                renderStep(currentStepIndex);
                window.scrollTo(0,0);
            });
        }
        const prevBtn = document.getElementById('prev-step-btn');
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentStepIndex--;
                renderSidebar();
                renderStep(currentStepIndex);
                window.scrollTo(0,0);
            });
        }
    }

    function updateProgress() {
        let totalItems = 0;
        let checkedItems = 0;

        JOURNEY_STEPS.forEach(step => {
            step.checklist.forEach(item => {
                totalItems++;
                if (savedChecks[item.id]) checkedItems++;
            });
        });

        const percent = totalItems === 0 ? 0 : Math.round((checkedItems / totalItems) * 100);
        progressBar.style.width = `${percent}%`;
        progressText.innerText = `${percent}%`;
    }
});
