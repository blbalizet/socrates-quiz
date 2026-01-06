const questions = [
    {
        question: "When facing a difficult problem, you prefer to:",
        options: [
            { text: "Analyze it logically and systematically", type: "T" },
            { text: "Trust your gut feeling", type: "F" },
            { text: "Seek advice from experienced people", type: "J" },
            { text: "Try multiple creative solutions", type: "P" }
        ]
    },
    {
        question: "In group settings, you usually:",
        options: [
            { text: "Take charge and organize things", type: "E" },
            { text: "Observe and contribute when needed", type: "I" },
            { text: "Mediate conflicts and ensure harmony", type: "F" },
            { text: "Question assumptions and debate ideas", type: "T" }
        ]
    },
    {
        question: "Your ideal learning environment is:",
        options: [
            { text: "Structured with clear objectives", type: "J" },
            { text: "Flexible and self-directed", type: "P" },
            { text: "Collaborative and discussion-based", type: "E" },
            { text: "Independent and reflective", type: "I" }
        ]
    },
    {
        question: "When starting a new project, you:",
        options: [
            { text: "Create a detailed plan first", type: "J" },
            { text: "Jump in and figure it out as you go", type: "P" },
            { text: "Research similar projects extensively", type: "I" },
            { text: "Brainstorm with others", type: "E" }
        ]
    },
    {
        question: "What motivates you most?",
        options: [
            { text: "Achieving excellence and mastery", type: "T" },
            { text: "Helping and inspiring others", type: "F" },
            { text: "Discovering new knowledge", type: "I" },
            { text: "Creating and innovating", type: "P" }
        ]
    },
    {
        question: "Your approach to disagreements:",
        options: [
            { text: "Debate with logic and evidence", type: "T" },
            { text: "Seek compromise and understanding", type: "F" },
            { text: "Stand firm on your principles", type: "J" },
            { text: "Stay flexible and adapt", type: "P" }
        ]
    },
    {
        question: "You recharge by:",
        options: [
            { text: "Being around energetic people", type: "E" },
            { text: "Having quiet time alone", type: "I" },
            { text: "Engaging in meaningful conversations", type: "F" },
            { text: "Working on challenging problems", type: "T" }
        ]
    },
    {
        question: "Your ideal weekend involves:",
        options: [
            { text: "Social gatherings and activities", type: "E" },
            { text: "Reading and personal projects", type: "I" },
            { text: "Organized plans and goals", type: "J" },
            { text: "Spontaneous adventures", type: "P" }
        ]
    },
    {
        question: "When making decisions, you prioritize:",
        options: [
            { text: "What makes logical sense", type: "T" },
            { text: "How it affects people", type: "F" },
            { text: "Proven methods and traditions", type: "J" },
            { text: "New possibilities", type: "P" }
        ]
    },
    {
        question: "Your greatest strength is:",
        options: [
            { text: "Strategic thinking", type: "T" },
            { text: "Empathy and compassion", type: "F" },
            { text: "Reliability and organization", type: "J" },
            { text: "Creativity and adaptability", type: "P" }
        ]
    }
];

const greekPersonas = [
    { name: "Aristotle", type: "TJ", description: "Logical, systematic, brilliant analyst" },
    { name: "Socrates", type: "TP", description: "Questioning, philosophical, wise questioner" },
    { name: "Plato", type: "IJ", description: "Visionary, idealistic, deep thinker" },
    { name: "Homer", type: "EP", description: "Storyteller, creative, engaging narrator" },
    { name: "Sappho", type: "FP", description: "Poetic, emotional, expressive artist" },
    { name: "Pericles", type: "EJ", description: "Leader, organized, inspiring speaker" },
    { name: "Pythagoras", type: "IT", description: "Mathematical, mystical, innovative" },
    { name: "Herodotus", type: "EP", description: "Curious, adventurous, cultural explorer" },
    { name: "Euripides", type: "FI", description: "Empathetic, questioning, psychological" },
    { name: "Thucydides", type: "TJ", description: "Analytical, factual, strategic historian" },
    { name: "Aeschylus", type: "FJ", description: "Moral, dramatic, justice-focused" },
    { name: "Sophocles", type: "FJ", description: "Balanced, thoughtful, human-focused" },
    { name: "Aristophanes", type: "EP", description: "Witty, satirical, socially aware" },
    { name: "Hippocrates", type: "TI", description: "Scientific, observant, methodical" },
    { name: "Epicurus", type: "PI", description: "Pleasure-seeking, philosophical, balanced" },
    { name: "Zeno", type: "TJ", description: "Stoic, disciplined, virtue-focused" },
    { name: "Diogenes", type: "TP", description: "Unconventional, honest, challenging" },
    { name: "Hypatia", type: "TI", description: "Mathematical, teaching, pioneering" },
    { name: "Aspasia", type: "EF", description: "Intellectual, rhetorical, influential" },
    { name: "Phryne", type: "EP", description: "Bold, charismatic, independent" },
    { name: "Themistocles", type: "EJ", description: "Strategic, naval, visionary leader" },
    { name: "Leonidas", type: "TJ", description: "Brave, disciplined, warrior king" },
    { name: "Alexander", type: "EJ", description: "Ambitious, conquering, legendary" },
    { name: "Odysseus", type: "TP", description: "Clever, adaptable, resourceful" },
    { name: "Penelope", type: "IJ", description: "Patient, loyal, strategic thinker" }
];

let currentQuestion = 0;
let answers = { E: 0, I: 0, T: 0, F: 0, J: 0, P: 0 };
let selectedOption = null;

function renderQuestion() {
    const q = questions[currentQuestion];
    const content = document.getElementById('quizContent');
    
    content.innerHTML = `
        <h2>Question ${currentQuestion + 1} of ${questions.length}</h2>
        <div class="question">
            <p style="font-size: 1.2em; margin-bottom: 20px;">${q.question}</p>
            <div class="options">
                ${q.options.map((opt, i) => `
                    <div class="option" onclick="selectOption(${i}, '${opt.type}')">${opt.text}</div>
                `).join('')}
            </div>
        </div>
    `;
    
    document.getElementById('progressBar').style.width = `${(currentQuestion / questions.length) * 100}%`;
    document.getElementById('nextBtn').disabled = true;
    selectedOption = null;
}

function selectOption(index, type) {
    document.querySelectorAll('.option').forEach((opt, i) => {
        opt.classList.toggle('selected', i === index);
    });
    selectedOption = type;
    document.getElementById('nextBtn').disabled = false;
}

function nextQuestion() {
    if (selectedOption) {
        answers[selectedOption]++;
        currentQuestion++;
        
        if (currentQuestion < questions.length) {
            renderQuestion();
        } else {
            calculateResult();
        }
    }
}

async function calculateResult() {
    const studentName = localStorage.getItem('studentName');
    const isAdmin = studentName.toLowerCase().includes('_admin_');
    
    let personalityType = '';
    personalityType += answers.E >= answers.I ? 'E' : 'I';
    personalityType += answers.T >= answers.F ? 'T' : 'F';
    personalityType += answers.J >= answers.P ? 'J' : 'P';
    
    const matches = greekPersonas.filter(p => {
        const typeChars = p.type.split('');
        return typeChars.every(char => personalityType.includes(char));
    });
    
    const persona = matches.length > 0 
        ? matches[Math.floor(Math.random() * matches.length)]
        : greekPersonas[Math.floor(Math.random() * greekPersonas.length)];
    
    await sendEmail(studentName, persona.name, personalityType);
    
    localStorage.setItem('persona', JSON.stringify(persona));
    window.location.href = 'result.html';
}

async function sendEmail(studentName, personaName, personalityType) {
    try {
        await emailjs.send('service_nm36t4b', 'template_j966d6w', {
            to_email: 'blborganize@gmail.com',
            student_name: studentName,
            persona_name: personaName,
            personality_type: personalityType,
            timestamp: new Date().toLocaleString()
        });
    } catch (error) {
        console.error('Email failed:', error);
    }
}

renderQuestion();