const API_URL = 'http://localhost:3000/api/placement-test';
let placementData = null;
let qIndex1 = 0;
let qIndex2 = 0;
let score = 0;
let isProcessing = false;

let currentTextToRead = "";

document.addEventListener('DOMContentLoaded', async function () {
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Backend error");
        placementData = await res.json();
        if (placementData.stage1 && placementData.stage1.questions.length > 0) loadStage1();
    } catch (error) { console.error(error); alert("Server Connection Error"); }
});

function speakQuestion() {
    if (!currentTextToRead) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(currentTextToRead);
    utterance.lang = 'en-US';

    const voices = window.speechSynthesis.getVoices();

    const femaleVoice = voices.find(voice =>
        (voice.lang === 'en-US' || voice.lang === 'en_US') &&
        (voice.name.includes('Google US English') ||
            voice.name.includes('Zira') ||
            voice.name.includes('Samantha'))
    );

    if (femaleVoice) {
        utterance.voice = femaleVoice;
    }

    utterance.rate = 0.9;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
}

window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
};

function loadStage1() {
    isProcessing = false;
    const data = placementData.stage1.questions[qIndex1];

    currentTextToRead = data.questionText + " " + data.highlightWord;

    document.getElementById('q1-title').innerHTML = `${data.questionText} <span class="text-primary underline decoration-4 underline-offset-4">${data.highlightWord}</span>?`;
    document.getElementById('p1-text').innerText = `${qIndex1 + 1} / ${placementData.stage1.questions.length}`;
    document.getElementById('p1-bar').style.width = `${((qIndex1 + 1) / placementData.stage1.questions.length) * 100}%`;

    const grid = document.getElementById('q1-grid');
    grid.innerHTML = '';
    data.options.forEach((opt) => {
        const card = document.createElement('div');
        card.className = "group relative cursor-pointer game-btn flex items-center justify-center bg-white dark:bg-surface-dark p-8 rounded-2xl shadow-button border-4 border-transparent transition-all h-48 md:h-64";
        card.onclick = () => handleAnswerStage1(card, opt.isCorrect);
        card.innerHTML = `<div class="w-full h-full bg-contain bg-center bg-no-repeat transition-transform group-hover:scale-110" style='background-image: url("${opt.image}");'></div>`;
        grid.appendChild(card);
    });
}

function handleAnswerStage1(element, isCorrect) {
    if (isProcessing) return;
    isProcessing = true;
    element.classList.add('border-primary');
    if (isCorrect) score++;
    setTimeout(() => {
        qIndex1++;
        if (qIndex1 < placementData.stage1.questions.length) loadStage1();
        else goToPhase(2);
    }, 500);
}

function loadStage2() {
    isProcessing = false;
    const data = placementData.stage2.questions[qIndex2];

    currentTextToRead = data.questionText + " " + data.highlightWord;

    document.getElementById('q2-title').innerHTML = `${data.questionText} <span class="text-primary underline decoration-4 underline-offset-4">${data.highlightWord}</span>?`;
    document.getElementById('p2-text').innerText = `${qIndex2 + 1} / ${placementData.stage2.questions.length}`;
    document.getElementById('p2-bar').style.width = `${((qIndex2 + 1) / placementData.stage2.questions.length) * 100}%`;

    const grid = document.getElementById('q2-grid');
    grid.innerHTML = '';
    data.options.forEach((opt) => {
        const btn = document.createElement('div');
        btn.className = "group relative cursor-pointer game-btn flex items-center justify-center bg-white dark:bg-surface-dark p-8 rounded-2xl shadow-button border-4 border-transparent transition-all h-48 md:h-64";
        btn.onclick = () => handleAnswerStage2(btn, opt.isCorrect);
        btn.innerHTML = `<div class="w-full h-full bg-contain bg-center bg-no-repeat transition-transform group-hover:scale-110" style='background-image: url("${opt.image}");'></div>`;
        grid.appendChild(btn);
    });
}

function handleAnswerStage2(element, isCorrect) {
    if (isProcessing) return;
    isProcessing = true;
    element.classList.add('border-primary');
    if (isCorrect) score++;
    setTimeout(() => {
        qIndex2++;
        if (qIndex2 < placementData.stage2.questions.length) loadStage2();
        else goToPhase(3);
    }, 500);
}

function goToPhase(phaseNum) {
    ['phase-1', 'phase-2', 'phase-3'].forEach(id => document.getElementById(id).classList.add('hidden-phase'));
    document.getElementById('phase-' + phaseNum).classList.remove('hidden-phase');
    if (phaseNum === 2) loadStage2();
}

async function finishTestAndPlay() {
    let redirectPage = "";
    let unlockedLevel = 1;
    let earnedStars = 0;

    if (score >= 8) {
        redirectPage = "../Levels/Flyers_Level/Flyers_Level.html";
        unlockedLevel = 3;
        earnedStars = 30;
    } else if (score >= 4) {
        redirectPage = "../Levels/Movers_Level/Movers_Level.html";
        unlockedLevel = 2;
        earnedStars = 15;
    } else {
        redirectPage = "../Levels/Starters_Level/Starters_Level.html";
        unlockedLevel = 1;
        earnedStars = 0;
    }

    const userId = localStorage.getItem('userId');
    if (userId) {
        let currentTotalStars = parseInt(localStorage.getItem('userStars') || '0', 10);
        let finalStars = Math.max(currentTotalStars, earnedStars);

        try {
            await fetch('http://localhost:3000/api/user/progress', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: userId,
                    level: unlockedLevel,
                    stars: finalStars
                })
            });
            localStorage.setItem('userLevel', unlockedLevel);
            localStorage.setItem('userStars', finalStars);
        } catch (e) { console.error("Error saving level to Database", e); }
    }

    window.location.href = redirectPage;
}
