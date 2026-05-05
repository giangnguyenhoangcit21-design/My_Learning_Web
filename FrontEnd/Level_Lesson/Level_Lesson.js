const API_URL = 'http://localhost:3000/api/lessons';

let currentLevel = parseInt(localStorage.getItem('currentPlayingLevel')) || 1;
let levelProgress = parseInt(localStorage.getItem('levelProgress')) || 0;
let levelData = [];
let remainingQuestions = [];
let currentTextToRead = "";

let timerInterval = null;
const TOTAL_TIME = 600;
let timeRemaining = parseInt(localStorage.getItem('levelTimeRemaining')) || TOTAL_TIME;

document.addEventListener('DOMContentLoaded', () => {
    fetchLevelData();
    renderProgressStars();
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
    if (femaleVoice) utterance.voice = femaleVoice;
    utterance.rate = 0.9;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
}
window.speechSynthesis.onvoiceschanged = () => { window.speechSynthesis.getVoices(); };

async function saveProgressToDB(levelToSave, playedLevelToSave, starsToSave, timeToSave = 0) {
    const userId = localStorage.getItem('userId');
    if (!userId) return;

    try {
        fetch('http://localhost:3000/api/user/progress', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId: userId,
                level: levelToSave,
                playedLevel: playedLevelToSave,
                stars: starsToSave,
                timeTaken: timeToSave
            })
        });
        console.log("Syncing stars/time to Server:", starsToSave, timeToSave);
    } catch (error) {
        console.error("Sync Error:", error);
    }
}

async function fetchLevelData() {
    try {
        const res = await fetch(`${API_URL}/${currentLevel}`);
        if (!res.ok) throw new Error("Server Connection Error");
        levelData = await res.json();

        let storedRemaining = localStorage.getItem('remainingQuestions');
        if (storedRemaining && levelProgress > 0) {
            try { remainingQuestions = JSON.parse(storedRemaining); } catch (e) { }
        }

        if (!remainingQuestions || remainingQuestions.length === 0 || remainingQuestions.length !== (levelData.length - levelProgress)) {
            remainingQuestions = levelData.map((_, idx) => idx);
            remainingQuestions.sort(() => Math.random() - 0.5);
            levelProgress = 0;
            timeRemaining = TOTAL_TIME;
            localStorage.setItem('levelProgress', 0);
            localStorage.setItem('remainingQuestions', JSON.stringify(remainingQuestions));
            localStorage.setItem('levelTimeRemaining', timeRemaining);
        }

        if (levelData.length > 0) {
            loadQuestion();
            startTimer();
        } else { document.getElementById('question-text').innerText = "Level Empty!"; alert("No Data Available!"); }
    } catch (error) { console.error(error); alert("Server Connection Error!"); }
}

function loadQuestion() {
    if (remainingQuestions.length === 0) { finishLevel(); return; }
    const currentIdx = remainingQuestions[0];
    const data = levelData[currentIdx];
    currentTextToRead = data.q;
    document.getElementById('level-title').innerText = `Level ${currentLevel} - Question ${levelProgress + 1}/${levelData.length}`;
    document.getElementById('question-text').innerText = data.q;
    document.getElementById('question-image').src = data.img;

    let answers = [data.correct, ...data.wrongs];
    answers.sort(() => Math.random() - 0.5);
    const container = document.getElementById('answers-container');
    container.innerHTML = '';

    answers.forEach(ans => {
        const isCorrect = (ans === data.correct);
        const btn = document.createElement('button');
        btn.className = `group relative flex flex-col items-center bg-white dark:bg-surface-dark p-6 rounded-xl shadow-button border-2 border-transparent hover:border-primary/50 transition-all hover:-translate-y-1 game-btn w-full`;
        btn.onclick = () => handleAnswer(isCorrect, btn);
        btn.innerHTML = `<span class="text-xl font-bold text-gray-500 group-hover:text-primary transition-colors">${ans}</span>`;
        container.appendChild(btn);
    });
}

function renderProgressStars() {
    const container = document.getElementById('progress-stars');
    container.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const star = document.createElement('div');
        star.className = i < levelProgress ? "bg-primary text-white p-1.5 rounded-full shadow-lg" : "bg-gray-200 dark:bg-gray-700 p-1.5 rounded-full text-gray-400";
        star.innerHTML = '<span class="material-symbols-outlined text-[20px]">stars</span>';
        container.appendChild(star);
    }
}

function handleAnswer(isCorrect, btn) {
    if (isCorrect) {
        btn.classList.remove('border-transparent');
        btn.classList.add('ring-4', 'ring-green-400', 'bg-green-50', 'border-green-500');
        const allBtns = document.querySelectorAll('#answers-container button');
        allBtns.forEach(b => b.disabled = true);

        let userMaxLevel = parseInt(localStorage.getItem('userLevel')) || 1;
        const starText = document.getElementById('star-reward-text');
        if (starText) {
            starText.innerText = (currentLevel >= userMaxLevel) ? "+3 Stars" : "Practice Mode";
        }

        document.getElementById('success-modal').classList.remove('hidden');
    } else {
        btn.classList.add('bg-red-100', 'border-red-500', 'shake-animation');
        const allBtns = document.querySelectorAll('#answers-container button');
        allBtns.forEach(b => b.disabled = true);

        setTimeout(() => {
            btn.classList.remove('bg-red-100', 'border-red-500', 'shake-animation');
            if (remainingQuestions.length > 1) {
                const current = remainingQuestions.shift();
                remainingQuestions.push(current);
                localStorage.setItem('remainingQuestions', JSON.stringify(remainingQuestions));
                loadQuestion();
            } else {
                allBtns.forEach(b => b.disabled = false);
            }
        }, 800);
    }
}

function nextQuestion() {
    document.getElementById('success-modal').classList.add('hidden');

    remainingQuestions.shift();
    levelProgress++;

    localStorage.setItem('levelProgress', levelProgress);
    localStorage.setItem('remainingQuestions', JSON.stringify(remainingQuestions));

    if (remainingQuestions.length === 0) {
        finishLevel();
    } else {
        loadQuestion();
        renderProgressStars();
    }
}

function finishLevel() {
    if (timerInterval) clearInterval(timerInterval);

    let userMaxLevel = parseInt(localStorage.getItem('userLevel')) || 1;
    let currentStars = parseInt(localStorage.getItem('userStars')) || 0;

    if (currentLevel >= userMaxLevel) {
        userMaxLevel += 1;
        localStorage.setItem('userLevel', userMaxLevel);

        currentStars += (levelData.length * 3);
        localStorage.setItem('userStars', currentStars);
    }

    let timeTaken = TOTAL_TIME - timeRemaining;
    let levelHistory = JSON.parse(localStorage.getItem('levelHistoryLeaderboard')) || [];
    levelHistory.push({ level: currentLevel, timeTaken: timeTaken, date: new Date().toISOString() });
    localStorage.setItem('levelHistoryLeaderboard', JSON.stringify(levelHistory));

    const timeTakenElement = document.getElementById('level-time-taken');
    if (timeTakenElement) {
        const mins = Math.floor(timeTaken / 60);
        const secs = timeTaken % 60;
        timeTakenElement.innerText = `Time: ${mins}m ${secs}s`;
    }

    localStorage.setItem('levelProgress', 0);
    localStorage.removeItem('remainingQuestions');
    localStorage.removeItem('levelTimeRemaining');

    saveProgressToDB(userMaxLevel, currentLevel, currentStars, timeTaken);

    document.getElementById('level-complete-modal').classList.remove('hidden');
}

function startTimer() {
    updateTimerDisplay();
    if (timerInterval) clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        if (!document.getElementById('success-modal').classList.contains('hidden') ||
            !document.getElementById('level-complete-modal').classList.contains('hidden') ||
            !document.getElementById('time-up-modal').classList.contains('hidden')) {
            return;
        }

        timeRemaining--;
        localStorage.setItem('levelTimeRemaining', timeRemaining);
        updateTimerDisplay();

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            handleTimeUp();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    document.getElementById('timer-display').innerText = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

    const timerContainer = document.getElementById('timer-display').parentElement;
    const timerIcon = timerContainer.querySelector('.material-symbols-outlined');

    if (timeRemaining <= 60 && timeRemaining > 0) {
        if (!timerContainer.classList.contains('text-red-500')) {
            timerContainer.classList.replace('text-primary', 'text-red-500');
            timerIcon.classList.add('text-red-500');
        }
    } else if (timeRemaining > 60) {
        if (timerContainer.classList.contains('text-red-500')) {
            timerContainer.classList.replace('text-red-500', 'text-primary');
            timerIcon.classList.remove('text-red-500');
        }
    }
}

function handleTimeUp() {
    const allBtns = document.querySelectorAll('#answers-container button');
    allBtns.forEach(b => b.disabled = true);
    document.getElementById('time-up-modal').classList.remove('hidden');
}

function restartLevel() {
    document.getElementById('time-up-modal').classList.add('hidden');
    timeRemaining = TOTAL_TIME;
    levelProgress = 0;
    remainingQuestions = levelData.map((_, idx) => idx);
    remainingQuestions.sort(() => Math.random() - 0.5);

    localStorage.setItem('levelProgress', 0);
    localStorage.setItem('remainingQuestions', JSON.stringify(remainingQuestions));
    localStorage.setItem('levelTimeRemaining', timeRemaining);

    startTimer();
    loadQuestion();
    renderProgressStars();
}

function backToMenu() {
    window.location.href = "../Main_Menu/Main_Menu.html";
}
