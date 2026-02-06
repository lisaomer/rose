/**
 * APP: Language Learning (Full Version)
 * Author: Aisha Omer
 */

// 1. CSS STYLING
const style = document.createElement('style');
style.textContent = `
    body { font-family: 'Segoe UI', sans-serif; margin: 0; background: #f3f4f5ff; text-align: center; display: flex; flex-direction: column; min-height: 100vh; }
    header { background: #2c3e50; color: white; padding: 20px; }
    nav { background: #34495e; padding: 10px; display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; }
    nav button { background: transparent; border: 1px solid white; padding: 8px 15px; border-radius: 5px; cursor: pointer; color: white; }
    nav button:hover { background: white; color: #2c3e50; }
    .container { background: white; padding: 30px; border-radius: 15px; display: inline-block; width: 90%; max-width: 500px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); margin: 30px auto; flex: 1; }
    .section { display: none; }
    .active { display: block; }
    button.main-btn { padding: 12px 25px; cursor: pointer; border: none; border-radius: 8px; background: #1abc9c; color: white; font-weight: bold; margin: 10px; }
    input { padding: 12px; border: 2px solid #ddd; border-radius: 8px; width: 80%; margin: 10px 0; }
    #timer { color: #e74c3c; font-size: 24px; font-weight: bold; }
    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
    th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
    th { background: #f4f4f4; }
    footer { background: #2c3e50; color: white; padding: 15px; margin-top: auto; }
`;
document.head.appendChild(style);

// 2. DATA
const words = [
    { w: "Apple", m: "Tufaax" }, { w: "Book", m: "Buug" },
    { w: "Cat", m: "Bisad" }, { w: "Dog", m: "Ey" },
    { w: "Water", m: "Biyo" }, { w: "School", m: "Dugsi" },
    { w: "Teacher", m: "Macalin" }, { w: "Student", m: "Arday" },
    { w: "Milk", m: "Caano" }, { w: "House", m: "Guri" }
];

let currentIndex = 0;
let score = 0;
let timeLeft = 30;
let timerInterval;

// 3. HTML STRUCTURE
document.body.innerHTML = `
    <header><h1>Barashada Luuqadda</h1></header>
    <nav>
        <button onclick="showSection('home')">Home</button>
        <button onclick="showSection('about')">About</button>
        <button onclick="showSection('flashcards')">Vocabulary</button>
        <button onclick="showSection('leaderboard')">Leaderboard</button>
    </nav>
    
    <main class="container">
        <div id="home" class="section active">
            <h2>Ku soo dhawaaw Abka!</h2>
            <p>Baro 10 erey oo muhiim ah ka dibna isku tijaabi imtixaan degdeg ah.</p>
            <button class="main-btn" onclick="showSection('flashcards')">Bilow Barashada</button>
        </div>

        <div id="about" class="section">
            <h2>About This App</h2>
            <p>Abkan waxaa loogu talagalay in lagu fududeeyo barashada ereyada luuqadda cusub.</p>
            <p>Waxaa dhisay: <b>Aisha Omer</b></p>
            <p>Technology: HTML, CSS, iyo Pure JavaScript.</p>
        </div>

        <div id="flashcards" class="section">
            <h2>Vocabulary</h2>
            <div style="background: #b2bfecff; padding: 30px; border-radius: 10px; border: 2px solid #eee;">
                <h3 id="cardWord" style="font-size: 30px;"></h3>
                <p id="cardMeaning" style="display:none; color: #facef7ff; font-size: 24px; font-weight: bold;"></p>
            </div>
            <button class="main-btn" onclick="toggleMeaning()">Show Meaning</button>
            <button id="nextBtn" class="main-btn" onclick="nextCard()">Next</button>
            <div id="goQuiz" style="display:none; margin-top:15px;">
                <button class="main-btn" style="background:#f39c12" onclick="startQuiz()">Gudub Quiz-ka</button>
            </div>
        </div>

        <div id="quiz" class="section">
            <h2>Imtixaanka</h2>
            <p>Wakhtiga: <span id="timer">30</span>s</p>
            <h3 id="quizQuestion"></h3>
            <input type="text" id="quizInput" placeholder="Micnaha qor...">
            <button class="main-btn" onclick="checkAnswer()">Gudbi</button>
            <p id="feedback"></p>
        </div>

        <div id="leaderboard" class="section">
            <h2>Leaderboard</h2>
            <table>
                <thead><tr><th>Taariikhda</th><th>Dhibcaha</th></tr></thead>
                <tbody id="leaderboardBody"></tbody>
            </table>
            <button class="main-btn" style="background:#e74c3c" onclick="clearScores()">Tirtir Scores</button>
        </div>
    </main>

    <footer><p>&copy; 2026 Aisha Omer | Language Learning App</p></footer>
`;

// 4. LOGIC FUNCTIONS
window.showSection = (id) => {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if(id === 'leaderboard') displayLeaderboard();
    if(timerInterval) clearInterval(timerInterval); // Jooji haddii laga baxay quiz
};

window.toggleMeaning = () => {
    const m = document.getElementById('cardMeaning');
    m.style.display = (m.style.display === 'none') ? 'block' : 'none';
};

window.nextCard = () => {
    if (currentIndex < words.length - 1) {
        currentIndex++;
        updateFlashcard();
    } else {
        document.getElementById('goQuiz').style.display = 'block';
        document.getElementById('nextBtn').disabled = true;
    }
};

function updateFlashcard() {
    document.getElementById('cardWord').textContent = words[currentIndex].w;
    document.getElementById('cardMeaning').textContent = words[currentIndex].m;
    document.getElementById('cardMeaning').style.display = 'none';
}

window.startQuiz = () => {
    currentIndex = 0; score = 0; timeLeft = 30;
    showSection('quiz');
    loadQuestion();
    startTimer();
};

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').textContent = timeLeft;
        if (timeLeft <= 0) endQuiz();
    }, 1000);
}

function loadQuestion() {
    if (currentIndex < words.length) {
        document.getElementById('quizQuestion').textContent = `Waa maxay: ${words[currentIndex].w}?`;
        document.getElementById('quizInput').value = "";
    } else {
        endQuiz();
    }
}

window.checkAnswer = () => {
    const userAns = document.getElementById('quizInput').value.trim().toLowerCase();
    const correctAns = words[currentIndex].m.toLowerCase();
    const fb = document.getElementById('feedback');

    if (userAns === correctAns) {
        score++;
        fb.innerHTML = "<span style='color:green'>SAX!</span>";
        setTimeout(() => { currentIndex++; loadQuestion(); fb.textContent=""; }, 600);
    } else {
        fb.innerHTML = `<span style='color:red'>QALDAN! Jawaabta: ${words[currentIndex].m}</span>`;
        setTimeout(() => { currentIndex++; loadQuestion(); fb.textContent=""; }, 2000);
    }
};

function endQuiz() {
    clearInterval(timerInterval);
    saveScore(score);
    alert(`Quiz-ka wuu dhammaaday! Dhibcahaagu waa: ${score}/${words.length}`);
    showSection('leaderboard');
}

function saveScore(s) {
    let scores = JSON.parse(localStorage.getItem('langScores')) || [];
    scores.push({ score: s, date: new Date().toLocaleString() });
    localStorage.setItem('langScores', JSON.stringify(scores));
}

function displayLeaderboard() {
    const list = document.getElementById('leaderboardBody');
    list.innerHTML = "";
    let scores = JSON.parse(localStorage.getItem('langScores')) || [];
    scores.reverse().forEach(item => {
        list.innerHTML += `<tr><td>${item.date}</td><td>${item.score}/${words.length}</td></tr>`;
    });
}

window.clearScores = () => {
    localStorage.removeItem('langScores');
    displayLeaderboard();
};

// Initial Start
updateFlashcard();