const GLOSSARY_TERMS = [
    { name: "Ballot", cat: "Voting", def: "A process of voting, usually in secret; also the slip of paper used to register a vote.", detail: "Historically, a ballot was a small ball used to cast a secret vote. Today, it refers to either the paper you mark or the electronic screen you use to record your choice.", related: ["Spoilt Ballot", "Ballot Initiative"] },
    { name: "By-Election", cat: "Voting", def: "An election held to fill a political office that has become vacant between general elections.", detail: "This usually happens due to the resignation, death, or disqualification of the incumbent.", related: ["Incumbent", "General Election"] },
    { name: "Candidate", cat: "Legal", def: "A person who applies for a job or is nominated for election.", detail: "In an election, a candidate must meet specific eligibility criteria (like age and citizenship) and usually files nomination papers with the Returning Officer.", related: ["Nomination", "Incumbent"] },
    { name: "Constituency", cat: "Systems", def: "A body of voters in a specified area who elect a representative to a legislative body.", detail: "Also known as an electoral district or riding.", related: ["Redistricting", "Gerrymandering"] },
    { name: "Democracy", cat: "Systems", def: "A system of government by the whole population or all the eligible members of a state, typically through elected representatives.", detail: "Originates from the Greek words 'demos' (people) and 'kratos' (power).", related: ["Franchise"] },
    { name: "Electoral Roll", cat: "Legal", def: "A compiled list of persons who are eligible to vote in a particular electoral district.", detail: "You must be on this list to cast a vote. It is updated periodically to add new voters and remove deceased ones.", related: ["Voter Registration"] },
    { name: "Exit Poll", cat: "Voting", def: "A poll of voters taken immediately after they have exited the polling stations.", detail: "Media organizations use these to predict the result of an election before official counting concludes.", related: ["Opinion Poll"] },
    { name: "First Past the Post", cat: "Systems", def: "An electoral system where the candidate with the most votes wins, regardless of whether they have a majority.", detail: "Commonly used in India (Lok Sabha), the US, and the UK.", related: ["Majority", "Proportional Representation"] },
    { name: "Franchise", cat: "Legal", def: "The right to vote in public elections.", detail: "Also known as suffrage. Universal adult franchise means all adult citizens have the right to vote.", related: ["Suffrage", "Disenfranchisement"] },
    { name: "Gerrymandering", cat: "Systems", def: "The manipulation of the boundaries of an electoral constituency to favor one party or class.", detail: "Often involves drawing strange-shaped districts to group opposition voters together or spread them out.", related: ["Redistricting"] },
    { name: "Incumbent", cat: "Legal", def: "The current holder of a political office.", detail: "In an election, the incumbent is the person defending their seat against challengers.", related: ["Candidate"] },
    { name: "Manifesto", cat: "Legal", def: "A public declaration of policy and aims, especially one issued before an election by a political party or candidate.", detail: "It serves as a roadmap of what the party intends to do if elected to power.", related: ["Campaign"] },
    { name: "Polling Station", cat: "Voting", def: "A building where people go to cast their votes during an election.", detail: "Also known as a polling booth. Usually set up in schools or community halls.", related: ["Ballot"] },
    { name: "Returning Officer", cat: "Legal", def: "The official in each constituency or district who conducts an election and announces the result.", detail: "They are responsible for ensuring the election is free, fair, and follows all rules.", related: ["Scrutineer"] },
    { name: "Spoilt Ballot", cat: "Voting", def: "A ballot paper that has been filled in incorrectly and is therefore ignored when counting the votes.", detail: "Also called an invalid vote. This can happen if multiple candidates are selected or if the ballot is damaged.", related: ["Ballot"] },
    { name: "Voter Turnout", cat: "Voting", def: "The percentage of eligible voters who cast a ballot in an election.", detail: "High voter turnout is generally seen as a sign of a healthy democracy.", related: ["Franchise"] }
];

document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();
    
    const termsGrid = document.getElementById('terms-grid');
    const searchInput = document.getElementById('search-input');
    const filterBtns = document.querySelectorAll('.filter-pill');
    const resultCount = document.getElementById('result-count');
    const alphabetNav = document.getElementById('alphabet-nav');

    // Generate Alphabet
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    alphabet.forEach(letter => {
        const a = document.createElement('a');
        a.href = `#letter-${letter}`;
        a.className = 'letter-link';
        a.innerText = letter;
        a.addEventListener('click', (e) => {
            e.preventDefault();
            const el = document.getElementById(`letter-${letter}`);
            if (el) {
                const y = el.getBoundingClientRect().top + window.scrollY - 100;
                window.scrollTo({ top: y, behavior: 'smooth' });
                document.querySelectorAll('.letter-link').forEach(l => l.classList.remove('active'));
                a.classList.add('active');
            }
        });
        alphabetNav.appendChild(a);
    });

    // Sort alphabetically initially
    GLOSSARY_TERMS.sort((a, b) => a.name.localeCompare(b.name));

    function renderTerms(terms) {
        termsGrid.innerHTML = '';
        
        if (terms.length === 0) {
            termsGrid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1;">No terms found matching your criteria.</p>`;
            resultCount.innerText = `0 terms found`;
            return;
        }

        let currentLetter = '';

        terms.forEach(term => {
            const firstLetter = term.name.charAt(0).toUpperCase();
            
            if (firstLetter !== currentLetter) {
                currentLetter = firstLetter;
                // Add an anchor marker
                const marker = document.createElement('div');
                marker.id = `letter-${currentLetter}`;
                marker.style.gridColumn = '1 / -1';
                marker.innerHTML = `<h3 class="text-gold" style="margin-top: 24px; border-bottom: 1px solid var(--border-subtle); padding-bottom: 8px;">${currentLetter}</h3>`;
                termsGrid.appendChild(marker);
            }

            const card = document.createElement('div');
            card.className = 'term-card';
            
            const aiContext = encodeURIComponent(`Explain the civic term "${term.name}" in detail.`);

            card.innerHTML = `
                <div class="term-header">
                    <h3 class="term-name">${term.name}</h3>
                    <span class="term-cat">${term.cat}</span>
                </div>
                <div class="term-def">${term.def}</div>
                <div class="text-gold" style="font-size: 0.8rem; font-weight: bold;">+ Expand</div>
                
                <div class="term-expanded">
                    <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 16px;">${term.detail}</p>
                    
                    ${term.related ? `
                    <div style="margin-bottom: 16px;">
                        <strong style="font-size: 0.8rem; color: var(--text-muted);">RELATED:</strong><br>
                        <span style="font-size: 0.85rem; color: var(--blue-accent);">${term.related.join(', ')}</span>
                    </div>
                    ` : ''}

                    <a href="ai-guide.html?context=${aiContext}" class="btn btn-ghost" style="width: 100%; font-size: 0.85rem; padding: 8px;">Ask AI about this</a>
                </div>
            `;

            card.addEventListener('click', (e) => {
                if (e.target.tagName !== 'A') {
                    // Close others
                    document.querySelectorAll('.term-card.open').forEach(c => {
                        if (c !== card) c.classList.remove('open');
                    });
                    card.classList.toggle('open');
                }
            });

            termsGrid.appendChild(card);
        });

        resultCount.innerText = `Showing ${terms.length} of ${GLOSSARY_TERMS.length} terms`;
        if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();
    }

    renderTerms(GLOSSARY_TERMS);

    // Search and Filter Logic
    let currentFilter = 'All';

    function applyFilters() {
        const query = searchInput.value.toLowerCase();
        const filtered = GLOSSARY_TERMS.filter(term => {
            const matchesSearch = term.name.toLowerCase().includes(query) || term.def.toLowerCase().includes(query);
            const matchesCat = currentFilter === 'All' || term.cat === currentFilter;
            return matchesSearch && matchesCat;
        });
        renderTerms(filtered);
    }

    searchInput.addEventListener('input', applyFilters);

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-cat');
            applyFilters();
        });
    });
});
