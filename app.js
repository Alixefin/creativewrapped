/**
 * Creative Wrapped 2025
 * Dynamic wrapped experience for creatives
 * Designed & Developed by Maxwell
 */

// =====================================================
// APPLICATION STATE
// =====================================================

const appState = {
    currentPage: 'loading',
    profession: null,
    currentQuestion: 0,
    answers: {},
    resultSlide: 0
};

// =====================================================
// PROFESSION-SPECIFIC QUESTIONS
// =====================================================

const questions = {
    'graphic-designer': [
        {
            id: 'name',
            label: "What's your name/brand name?",
            type: 'text',
            placeholder: 'e.g., designbyallen_'
        },
        {
            id: 'primaryTool',
            label: "What are your go-to design tools?",
            type: 'multi-choice',
            options: ['Photoshop', 'Illustrator', 'Figma', 'Canva', 'CorelDraw', 'Pixellab']
        },
        {
            id: 'toolUsage',
            label: "How many times do you think you opened your design tool this year?",
            type: 'text',
            placeholder: 'e.g., 2500'
        },
        {
            id: 'favoriteShortcut',
            label: "Your emotional support shortcut?",
            type: 'choice',
            options: ['Ctrl+Z (Undo)', 'Ctrl+S (Save)', 'Ctrl+C/V (Copy/Paste)', 'Ctrl+T (Transform)']
        },
        {
            id: 'drinkChoice',
            label: "What fuels your creativity?",
            type: 'choice',
            options: ['Coffee ☕', 'Energy Drinks ⚡', 'Tea 🍵', 'Water 💧', 'All of the above 🤪']
        },
        {
            id: 'coffeeCount',
            label: "How many cups/cans did you consume while designing?",
            type: 'text',
            placeholder: 'e.g., 365'
        },
        {
            id: 'socialMediaOpens',
            label: "How many times did you open Instagram/Pinterest for 'inspiration'?",
            type: 'text',
            placeholder: 'e.g., 4812'
        },
        {
            id: 'projectsCompleted',
            label: "How many projects did you complete this year?",
            type: 'text',
            placeholder: 'e.g., 50'
        },
        {
            id: 'topEmotion',
            label: "Your most used phrase this year?",
            type: 'choice',
            options: ['God Abeg 🥲', 'Omo!!! 🙌🏾', 'Just one client! 🙏🏾', 'Why am I in this industry? 🙃']
        },
        {
            id: 'subscriptionSpend',
            label: "What percentage of your profit went to subscriptions?",
            type: 'choice',
            options: ['5%', '10%', '20%', '30%+']
        },
        {
            id: 'proudestWork',
            label: "What type of work are you most proud of?",
            type: 'choice',
            options: ['Brand Identity', 'Social Media', 'Print Design', 'UI/UX Design']
        }
    ],
    'photographer': [
        {
            id: 'name',
            label: "What's your name/brand name?",
            type: 'text',
            placeholder: 'e.g., shotsbymike'
        },
        {
            id: 'primaryTool',
            label: "What cameras/gear do you use?",
            type: 'multi-choice',
            options: ['Canon', 'Sony', 'Nikon', 'Fujifilm', 'Phone Camera', 'Other']
        },
        {
            id: 'toolUsage',
            label: "How many photos did you take this year?",
            type: 'text',
            placeholder: 'e.g., 15000'
        },
        {
            id: 'favoriteShortcut',
            label: "Your go-to editing style?",
            type: 'choice',
            options: ['Moody & Dark', 'Bright & Airy', 'Film Look', 'Natural/Minimal']
        },
        {
            id: 'drinkChoice',
            label: "What fuels your editing sessions?",
            type: 'choice',
            options: ['Coffee ☕', 'Energy Drinks ⚡', 'Tea 🍵', 'Water 💧', 'All of the above 🤪']
        },
        {
            id: 'coffeeCount',
            label: "How many cups/cans during editing sessions?",
            type: 'text',
            placeholder: 'e.g., 500'
        },
        {
            id: 'socialMediaOpens',
            label: "Times you checked Instagram for engagement?",
            type: 'text',
            placeholder: 'e.g., 3000'
        },
        {
            id: 'projectsCompleted',
            label: "How many shoots did you complete?",
            type: 'text',
            placeholder: 'e.g., 80'
        },
        {
            id: 'topEmotion',
            label: "Your most common thought on set?",
            type: 'choice',
            options: ['God Abeg 🥲', 'The light is perfect! 📸', 'One more shot! 🙏🏾', 'Why is this client like this? 🙃']
        },
        {
            id: 'subscriptionSpend',
            label: "Percentage of earnings spent on gear?",
            type: 'choice',
            options: ['10%', '25%', '40%', '50%+']
        },
        {
            id: 'proudestWork',
            label: "What type of photography do you love most?",
            type: 'choice',
            options: ['Portraits', 'Events', 'Product', 'Street/Documentary']
        }
    ],
    'content-writer': [
        {
            id: 'name',
            label: "What's your pen name/brand?",
            type: 'text',
            placeholder: 'e.g., wordsbyjane'
        },
        {
            id: 'primaryTool',
            label: "What are your writing tools?",
            type: 'multi-choice',
            options: ['Google Docs', 'Notion', 'Microsoft Word', 'Obsidian', 'Notes App']
        },
        {
            id: 'toolUsage',
            label: "How many articles/pieces did you write?",
            type: 'text',
            placeholder: 'e.g., 200'
        },
        {
            id: 'favoriteShortcut',
            label: "Your writing superpower?",
            type: 'choice',
            options: ['Headlines', 'Storytelling', 'Research', 'SEO Magic']
        },
        {
            id: 'drinkChoice',
            label: "What keeps you writing?",
            type: 'choice',
            options: ['Coffee ☕', 'Energy Drinks ⚡', 'Tea 🍵', 'Water 💧', 'All of the above 🤪']
        },
        {
            id: 'coffeeCount',
            label: "How many cups/cans while writing?",
            type: 'text',
            placeholder: 'e.g., 730'
        },
        {
            id: 'socialMediaOpens',
            label: "Times you got distracted by social media?",
            type: 'text',
            placeholder: 'e.g., 5000'
        },
        {
            id: 'projectsCompleted',
            label: "Client projects delivered?",
            type: 'text',
            placeholder: 'e.g., 40'
        },
        {
            id: 'topEmotion',
            label: "Your most typed phrase?",
            type: 'choice',
            options: ['God Abeg 🥲', 'Writer\'s block again 😭', 'Just need quiet 🙏🏾', 'The deadline is when?! 🙃']
        },
        {
            id: 'subscriptionSpend',
            label: "Percentage spent on writing tools?",
            type: 'choice',
            options: ['5%', '10%', '15%', '20%+']
        },
        {
            id: 'proudestWork',
            label: "Your best content type?",
            type: 'choice',
            options: ['Blog Posts', 'Copywriting', 'Technical Writing', 'Social Media']
        }
    ],
    'programmer': [
        {
            id: 'name',
            label: "What's your dev handle/name?",
            type: 'text',
            placeholder: 'e.g., codemax_'
        },
        {
            id: 'primaryTool',
            label: "Your main programming languages?",
            type: 'multi-choice',
            options: ['JavaScript', 'Python', 'Java', 'C#', 'PHP', 'Go/Rust']
        },
        {
            id: 'toolUsage',
            label: "How many commits did you make?",
            type: 'text',
            placeholder: 'e.g., 1500'
        },
        {
            id: 'favoriteShortcut',
            label: "Your IDE of choice?",
            type: 'choice',
            options: ['VS Code', 'IntelliJ', 'Vim/Neovim', 'Sublime Text']
        },
        {
            id: 'drinkChoice',
            label: "What fuels your coding sessions?",
            type: 'choice',
            options: ['Coffee ☕', 'Energy Drinks ⚡', 'Tea 🍵', 'Water 💧', 'All of the above 🤪']
        },
        {
            id: 'coffeeCount',
            label: "How many cups/cans during coding?",
            type: 'text',
            placeholder: 'e.g., 1000'
        },
        {
            id: 'socialMediaOpens',
            label: "Stack Overflow visits this year?",
            type: 'text',
            placeholder: 'e.g., 2000'
        },
        {
            id: 'projectsCompleted',
            label: "Projects shipped this year?",
            type: 'text',
            placeholder: 'e.g., 12'
        },
        {
            id: 'topEmotion',
            label: "Your most common expression?",
            type: 'choice',
            options: ['God Abeg 🥲', 'It works! But why? 🤔', 'Just one more bug 🙏🏾', 'Who wrote this code?! 🙃']
        },
        {
            id: 'subscriptionSpend',
            label: "Percentage on dev tools/services?",
            type: 'choice',
            options: ['5%', '15%', '25%', '35%+']
        },
        {
            id: 'proudestWork',
            label: "Your favorite project type?",
            type: 'choice',
            options: ['Web Apps', 'Mobile Apps', 'Backend/APIs', 'DevOps/Infra']
        }
    ]
};

// =====================================================
// WITTY COMMENTS FOR RESULTS
// =====================================================

const wittyComments = {
    toolUsage: {
        low: "Taking it easy, I see! 😌",
        medium: "Consistent hustle! 💪",
        high: "Screen Time is in Shambles, Crazy & Embarrassing 😅",
        extreme: "Do you ever sleep?! 🤯"
    },
    coffee: {
        low: "How are you functioning? 🤔",
        medium: "Perfectly caffeinated ☕",
        high: "Your blood is basically espresso 😂",
        extreme: "Coffee - Because Ideas Sleep Without It ☕🥲"
    },
    socialMedia: {
        low: "Such discipline! 👏",
        medium: "Don't you ever drop your Phone? 📱",
        high: "Instagram should pay you rent 😅",
        extreme: "Chim o, God Abeg. 🥲"
    },
    subscriptions: {
        "5%": "Boosting Productivity innit? 💡",
        "10%": "Boosting Productivity innit? 💡",
        "15%": "Investment in yourself! 📈",
        "20%": "Supporting the ecosystem 🙌",
        "20%+": "Adobe thanks you for your service 😭",
        "25%": "Gear acquisition syndrome is real 📸",
        "30%+": "At this point, you're funding their R&D 😂",
        "35%+": "GitHub & AWS appreciate your loyalty 🫡",
        "40%": "Your gear costs more than your car 📷",
        "50%+": "Are you running a studio or a museum? 🏛️"
    }
};

// =====================================================
// PROFESSION DISPLAY NAMES
// =====================================================

const professionNames = {
    'graphic-designer': 'Graphic Design',
    'photographer': 'Photography',
    'content-writer': 'Content Writing',
    'programmer': 'Programming'
};

const professionTools = {
    'graphic-designer': ['Ctrl+Z', 'Align Center', 'Screenshot+Edit', 'Coffee'],
    'photographer': ['Adobe Lightroom', 'Lens Hood', 'SD Cards', 'Golden Hour'],
    'content-writer': ['Grammarly', 'Thesaurus', 'Deadline Panic', 'Dictionary'],
    'programmer': ['Stack Overflow', 'console.log', 'Git Blame', 'Ctrl+C/V']
};

// =====================================================
// DOM ELEMENTS
// =====================================================

const pages = {
    loading: document.getElementById('loading-page'),
    home: document.getElementById('home-page'),
    profession: document.getElementById('profession-page'),
    questions: document.getElementById('questions-page'),
    results: document.getElementById('results-page')
};

// =====================================================
// PAGE NAVIGATION
// =====================================================

function showPage(pageId) {
    // Fade out current page
    const currentPage = document.querySelector('.page.active');
    if (currentPage) {
        currentPage.classList.add('fade-out');
        setTimeout(() => {
            currentPage.classList.remove('active', 'fade-out');
        }, 400);
    }

    // Fade in new page
    setTimeout(() => {
        pages[pageId].classList.add('active', 'fade-in');
        setTimeout(() => {
            pages[pageId].classList.remove('fade-in');
        }, 400);
        appState.currentPage = pageId;
    }, 400);
}

// =====================================================
// LOADING PAGE
// =====================================================

function initLoading() {
    // Auto-transition after 5 seconds
    setTimeout(() => {
        showPage('home');
    }, 5000);
}

// =====================================================
// HOME PAGE
// =====================================================

function initHome() {
    const getWrappedBtn = document.getElementById('get-wrapped-btn');
    getWrappedBtn.addEventListener('click', () => {
        showPage('profession');
    });
}

// =====================================================
// PROFESSION SELECTION
// =====================================================

function initProfession() {
    const professionCards = document.querySelectorAll('.profession-card');

    professionCards.forEach(card => {
        card.addEventListener('click', () => {
            appState.profession = card.dataset.profession;
            appState.currentQuestion = 0;
            appState.answers = {};

            // Update total questions count
            document.getElementById('total-questions').textContent =
                questions[appState.profession].length;

            renderQuestion();
            showPage('questions');
        });
    });
}

// =====================================================
// QUESTIONS PAGE
// =====================================================

function renderQuestion() {
    const questionContent = document.getElementById('question-content');
    const currentQ = questions[appState.profession][appState.currentQuestion];
    const prevBtn = document.getElementById('prev-question');
    const nextBtn = document.getElementById('next-question');

    // Update progress
    document.getElementById('current-question').textContent = appState.currentQuestion + 1;

    // Update navigation buttons
    prevBtn.disabled = appState.currentQuestion === 0;
    nextBtn.textContent = appState.currentQuestion === questions[appState.profession].length - 1
        ? 'Get Results →'
        : 'Next →';

    let html = '<div class="question-wrapper">';
    html += `<label class="question-label">${currentQ.label}</label>`;

    if (currentQ.type === 'text') {
        const savedValue = appState.answers[currentQ.id] || '';
        html += `
            <input 
                type="text" 
                class="question-input" 
                id="question-input"
                placeholder="${currentQ.placeholder}"
                value="${savedValue}"
                autocomplete="off"
            >
        `;
    } else if (currentQ.type === 'choice') {
        html += '<div class="choice-grid">';
        currentQ.options.forEach(option => {
            const selected = appState.answers[currentQ.id] === option ? 'selected' : '';
            html += `
                <button class="choice-button ${selected}" data-value="${option}">
                    ${option}
                </button>
            `;
        });
        html += '</div>';
    } else if (currentQ.type === 'multi-choice') {
        html += '<p style="font-size: 0.85rem; color: var(--color-gray); margin-bottom: 1rem;">Select one or more</p>';
        html += '<div class="multi-choice-grid">';
        const savedSelections = appState.answers[currentQ.id] || [];
        currentQ.options.forEach(option => {
            const selected = savedSelections.includes(option) ? 'selected' : '';
            html += `
                <button class="multi-choice-button ${selected}" data-value="${option}">
                    ${option}
                </button>
            `;
        });
        html += '</div>';
    }

    html += '</div>';
    questionContent.innerHTML = html;

    // Add event listeners
    if (currentQ.type === 'text') {
        const input = document.getElementById('question-input');
        input.focus();
        input.addEventListener('input', (e) => {
            appState.answers[currentQ.id] = e.target.value;
        });
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleNextQuestion();
            }
        });
    } else if (currentQ.type === 'choice') {
        const buttons = document.querySelectorAll('.choice-button');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                appState.answers[currentQ.id] = btn.dataset.value;
            });
        });
    } else if (currentQ.type === 'multi-choice') {
        if (!appState.answers[currentQ.id]) {
            appState.answers[currentQ.id] = [];
        }
        const buttons = document.querySelectorAll('.multi-choice-button');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                const value = btn.dataset.value;
                const selections = appState.answers[currentQ.id];
                if (selections.includes(value)) {
                    // Remove from selection
                    appState.answers[currentQ.id] = selections.filter(v => v !== value);
                    btn.classList.remove('selected');
                } else {
                    // Add to selection
                    selections.push(value);
                    btn.classList.add('selected');
                }
            });
        });
    }
}

function handleNextQuestion() {
    const currentQ = questions[appState.profession][appState.currentQuestion];

    // Validate answer - handle arrays for multi-choice
    const answer = appState.answers[currentQ.id];
    const isEmpty = !answer || (Array.isArray(answer) && answer.length === 0);

    if (isEmpty) {
        // Shake animation for validation
        const wrapper = document.querySelector('.question-wrapper');
        wrapper.style.animation = 'none';
        setTimeout(() => {
            wrapper.style.animation = 'shake 0.5s ease';
        }, 10);
        return;
    }

    if (appState.currentQuestion < questions[appState.profession].length - 1) {
        appState.currentQuestion++;
        renderQuestion();
    } else {
        // Generate and show results
        generateResults();
        showPage('results');
    }
}

function handlePrevQuestion() {
    if (appState.currentQuestion > 0) {
        appState.currentQuestion--;
        renderQuestion();
    }
}

function initQuestions() {
    document.getElementById('next-question').addEventListener('click', handleNextQuestion);
    document.getElementById('prev-question').addEventListener('click', handlePrevQuestion);
}

// =====================================================
// RESULTS GENERATION
// =====================================================

function generateResults() {
    const slidesContainer = document.getElementById('results-slides');
    const indicatorsContainer = document.getElementById('slide-indicators');

    const slides = [];
    const answers = appState.answers;
    const profession = professionNames[appState.profession];

    // Calculate "design age" based on stress factors
    const baseAge = 25;
    const toolUsage = parseInt(answers.toolUsage) || 0;
    const coffeeCount = parseInt(answers.coffeeCount) || 0;
    const socialMedia = parseInt(answers.socialMediaOpens) || 0;
    const stressAge = baseAge + Math.floor(toolUsage / 100) + Math.floor(coffeeCount / 50) + Math.floor(socialMedia / 200);

    // Slide 1: Title Card
    slides.push(`
        <div class="result-slide slide-light active">
            <div class="decorative-arc top-left"></div>
            <div class="decorative-dots top-right"></div>
            <p style="font-size: 0.9rem; color: var(--color-gray);">${answers.name || 'Creative'}</p>
            <h2 class="slide-title">My ${profession}<br>Wrapped.</h2>
            <p class="slide-number red">2025</p>
            <div class="checkered-pattern" style="position: absolute; bottom: 50px; left: -30px;"></div>
        </div>
    `);

    // Slide 2: Tool Usage Stats (handle multi-select tools)
    const toolUsageComment = getToolUsageComment(toolUsage);
    const toolsDisplay = Array.isArray(answers.primaryTool)
        ? answers.primaryTool.join(' & ')
        : answers.primaryTool;
    slides.push(`
        <div class="result-slide slide-dark">
            <div class="checkered-top"></div>
            <p class="slide-title">You opened ${toolsDisplay}</p>
            <p class="slide-number green count-up">${formatNumber(toolUsage)}+</p>
            <p class="slide-subtitle">times this year</p>
            <p class="slide-caption">${toolUsageComment}</p>
            <span class="slide-tag">Do not Judge Me 😊</span>
        </div>
    `);

    // Slide 3: Social Media Stats
    const socialComment = getSocialMediaComment(socialMedia);
    slides.push(`
        <div class="result-slide slide-dark">
            <div class="checkered-top"></div>
            <span class="slide-emoji">🥲</span>
            <p class="slide-title">You Opened Instagram</p>
            <p class="slide-number green count-up">${formatNumber(socialMedia)}</p>
            <p class="slide-subtitle">times this year</p>
            <p class="slide-caption">${socialComment}</p>
            <span class="slide-tag">Chim o, God Abeg.</span>
        </div>
    `);

    // Slide 4: Favorite Tools
    slides.push(`
        <div class="result-slide slide-light">
            <div class="decorative-dots top-right" style="top: 20px;"></div>
            <div class="decorative-lines top-left"></div>
            <h2 class="slide-title">Favourite Tools</h2>
            <div class="tools-grid">
                ${professionTools[appState.profession].map(tool => `
                    <div class="tool-item">
                        <span class="tool-name">${tool}</span>
                    </div>
                `).join('')}
            </div>
            <p style="margin-top: 2rem; font-size: 2rem;">🙌🏾🥲</p>
            <p class="slide-number purple" style="font-size: 3rem;">OMO!</p>
        </div>
    `);

    // Slide 5: Top Emotions
    slides.push(`
        <div class="result-slide slide-dark">
            <div class="decorative-lines top-left" style="background: repeating-linear-gradient(-45deg, #fff, #fff 2px, transparent 2px, transparent 8px);"></div>
            <h2 class="slide-title" style="text-align: left; width: 100%; max-width: 350px;">Your Top Emotions/ Design Phrases</h2>
            <div class="emotions-list">
                <div class="emotion-item">
                    <span class="emotion-emoji">🥲</span>
                    <span class="emotion-text">God Abeg🥲</span>
                </div>
                <div class="emotion-item">
                    <span class="emotion-emoji">🙌🏾</span>
                    <span class="emotion-text">omo!!!!</span>
                </div>
                <div class="emotion-item">
                    <span class="emotion-emoji">🙏🏾</span>
                    <span class="emotion-text">just one client!, just one.</span>
                </div>
                <div class="emotion-item">
                    <span class="emotion-emoji">🙃</span>
                    <span class="emotion-text">Why am I in this industry again?</span>
                </div>
            </div>
            <div class="wavy-bottom"></div>
        </div>
    `);

    // Slide 6: Subscription Spending
    const subSpend = answers.subscriptionSpend || '10%';
    const subComment = wittyComments.subscriptions[subSpend] || "Boosting Productivity innit? 💡";
    slides.push(`
        <div class="result-slide slide-dark">
            <div class="checkered-top"></div>
            <p class="slide-title">You've spent<br><span style="font-size: 2.5rem;">${subSpend}</span> of your profit on<br>subscriptions this year</p>
            <span class="slide-tag">${subComment}</span>
        </div>
    `);

    // Slide 7: Design Age
    slides.push(`
        <div class="result-slide slide-light">
            <div class="decorative-spiral bottom-right"></div>
            <h2 class="slide-title">Your ${profession}<br>Real Age is</h2>
            <p class="slide-number red count-up">${stressAge}</p>
            <p class="slide-subtitle">Even if your real age is ${baseAge}, you aged up because of clients back & forth & stress</p>
        </div>
    `);

    // Slide 8: Hours Wondering
    const wonderHours = Math.floor(Math.random() * 500) + 200;
    slides.push(`
        <div class="result-slide slide-light">
            <div class="decorative-lines top-left"></div>
            <p class="slide-title">You spent</p>
            <p class="slide-number purple count-up">${wonderHours}</p>
            <p class="slide-title">HOURS</p>
            <p class="slide-subtitle">hours wondering why you are still a ${profession.toLowerCase().replace(' ', '')} 🥲🙌🏾</p>
            <div class="wavy-bottom" style="opacity: 0.1;"></div>
        </div>
    `);

    // Slide 9: Sponsored By (Final Slide with Maxwell credit and Start Over)
    slides.push(`
        <div class="result-slide slide-dark">
            <div class="decorative-arc top-left" style="border-color: rgba(255,255,255,0.3);"></div>
            <div class="decorative-arc" style="top: -100px; left: -50px; border-color: rgba(255,255,255,0.2);"></div>
            <h2 class="slide-title" style="font-size: 1.8rem;">Sponsored by:<br>Coffee, Stress &<br>Ctrl+Z.</h2>
            <p class="finale-name">${answers.name || 'Creative'}'25</p>
            <div class="finale-footer">
                <p class="author-credit" style="color: rgba(255,255,255,0.6);">Designed by Maxwell</p>
                <button class="restart-button finale-restart" onclick="restartApp()">Start Over</button>
            </div>
        </div>
    `);

    // Render slides
    slidesContainer.innerHTML = slides.join('');

    // Render indicators
    indicatorsContainer.innerHTML = slides.map((_, i) =>
        `<div class="slide-indicator ${i === 0 ? 'active' : ''}" data-slide="${i}"></div>`
    ).join('');

    // Add click handlers to indicators
    document.querySelectorAll('.slide-indicator').forEach(indicator => {
        indicator.addEventListener('click', () => {
            goToSlide(parseInt(indicator.dataset.slide));
        });
    });

    // Add tap navigation to slides (tap left = prev, tap right = next)
    document.querySelectorAll('.result-slide').forEach((slide, index) => {
        slide.addEventListener('click', (e) => {
            // Don't trigger if clicking on buttons or interactive elements
            if (e.target.closest('button') || e.target.closest('.slide-nav') || e.target.closest('.slide-indicator')) {
                return;
            }

            const slideWidth = slide.offsetWidth;
            const clickX = e.clientX - slide.getBoundingClientRect().left;
            const totalSlides = document.querySelectorAll('.result-slide').length;

            if (clickX < slideWidth / 3) {
                // Tapped on left third - go to previous
                if (appState.resultSlide > 0) {
                    goToSlide(appState.resultSlide - 1);
                }
            } else {
                // Tapped on middle or right - go to next
                if (appState.resultSlide < totalSlides - 1) {
                    goToSlide(appState.resultSlide + 1);
                }
            }
        });
    });

    appState.resultSlide = 0;

    // Show restart button on last slide
    updateRestartButton();
}

function formatNumber(num) {
    return new Intl.NumberFormat().format(num);
}

function getToolUsageComment(count) {
    if (count < 500) return wittyComments.toolUsage.low;
    if (count < 1500) return wittyComments.toolUsage.medium;
    if (count < 3000) return wittyComments.toolUsage.high;
    return wittyComments.toolUsage.extreme;
}

function getSocialMediaComment(count) {
    if (count < 1000) return wittyComments.socialMedia.low;
    if (count < 3000) return wittyComments.socialMedia.medium;
    if (count < 5000) return wittyComments.socialMedia.high;
    return wittyComments.socialMedia.extreme;
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.result-slide');
    const indicators = document.querySelectorAll('.slide-indicator');

    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });

    indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === index);
    });

    appState.resultSlide = index;
    updateRestartButton();
}

function updateRestartButton() {
    // Hide the old restart button - we now have it integrated in the finale slide
    const restartBtn = document.getElementById('restart-btn');
    restartBtn.style.display = 'none';
}

// Global function for restart button in finale slide
function restartApp() {
    appState.profession = null;
    appState.currentQuestion = 0;
    appState.answers = {};
    appState.resultSlide = 0;
    showPage('home');
}

function initResults() {
    document.getElementById('prev-slide').addEventListener('click', () => {
        const slides = document.querySelectorAll('.result-slide');
        if (appState.resultSlide > 0) {
            goToSlide(appState.resultSlide - 1);
        }
    });

    document.getElementById('next-slide').addEventListener('click', () => {
        const slides = document.querySelectorAll('.result-slide');
        if (appState.resultSlide < slides.length - 1) {
            goToSlide(appState.resultSlide + 1);
        }
    });

    document.getElementById('restart-btn').addEventListener('click', () => {
        // Reset state
        appState.profession = null;
        appState.currentQuestion = 0;
        appState.answers = {};
        appState.resultSlide = 0;

        showPage('home');
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (appState.currentPage !== 'results') return;

        const slides = document.querySelectorAll('.result-slide');
        if (e.key === 'ArrowRight' && appState.resultSlide < slides.length - 1) {
            goToSlide(appState.resultSlide + 1);
        } else if (e.key === 'ArrowLeft' && appState.resultSlide > 0) {
            goToSlide(appState.resultSlide - 1);
        }
    });
}

// =====================================================
// SHAKE ANIMATION FOR VALIDATION
// =====================================================

const shakeKeyframes = `
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-10px); }
    75% { transform: translateX(10px); }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = shakeKeyframes;
document.head.appendChild(styleSheet);

// =====================================================
// INITIALIZATION
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    initLoading();
    initHome();
    initProfession();
    initQuestions();
    initResults();
});
