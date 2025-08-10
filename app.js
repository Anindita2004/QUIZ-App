
const QUESTIONS = [
  
  { category: "js", question: "Who invented JavaScript?", answers: ["Douglas Crockford", "Sheryl Sandberg", "Brendan Eich"], correctIndex: 2 },
  { category: "js", question: "Which is a JS package manager?", answers: ["Node.js", "TypeScript", "npm"], correctIndex: 2 },
  { category: "js", question: "Which company developed JavaScript?", answers: ["Netscape", "Microsoft", "Sun Microsystems"], correctIndex: 0 },
  { category: "js", question: "What does 'typeof' return for an array?", answers: ["'array'", "'object'", "'undefined'"], correctIndex: 1 },
  { category: "js", question: "How do you declare a constant variable?", answers: ["var", "let", "const"], correctIndex: 2 },
  { category: "js", question: "What does '===' check in JavaScript?", answers: ["Value only", "Type only", "Both value and type"], correctIndex: 2 },
  { category: "js", question: "Which method adds an element to the end of an array?", answers: ["push()", "pop()", "shift()"], correctIndex: 0 },
  { category: "js", question: "What is a closure in JavaScript?", answers: ["A loop", "A function with access to outer scope", "A data type"], correctIndex: 1 },
  { category: "js", question: "How do you create a comment in JavaScript?", answers: ["/* */", "//", "Both"], correctIndex: 2 },
  { category: "js", question: "What does 'null' represent?", answers: ["Nothing", "Zero", "Intentional absence of value"], correctIndex: 2 },

  
  { category: "html", question: "Which element is used for the largest heading?", answers: ["<h6>", "<h1>", "<header>"], correctIndex: 1 },
  { category: "html", question: "What does HTML stand for?", answers: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"], correctIndex: 0 },
  { category: "html", question: "Which tag is used to define an image?", answers: ["<image>", "<img>", "<pic>"], correctIndex: 1 },
  { category: "html", question: "Which attribute specifies a link's destination?", answers: ["href", "src", "link"], correctIndex: 0 },
  { category: "html", question: "How do you create a numbered list?", answers: ["<ul>", "<ol>", "<list>"], correctIndex: 1 },
  { category: "html", question: "Which tag defines a paragraph?", answers: ["<p>", "<paragraph>", "<text>"], correctIndex: 0 },
  { category: "html", question: "What is the correct HTML for a line break?", answers: ["<break>", "<br>", "<lb>"], correctIndex: 1 },
  { category: "html", question: "Which attribute specifies alternative text for an image?", answers: ["title", "alt", "text"], correctIndex: 1 },
  { category: "html", question: "How do you create a hyperlink?", answers: ["<a href='url'>", "<link to='url'>", "<url>"], correctIndex: 0 },
  { category: "html", question: "Which tag is used for emphasis?", answers: ["<strong>", "<em>", "<bold>"], correctIndex: 1 },

  
  { category: "css", question: "Which property controls text size?", answers: ["font-weight", "font-size", "text-style"], correctIndex: 1 },
  { category: "css", question: "What does CSS stand for?", answers: ["Cascading Style Sheets", "Creative Style Sheets", "Computer Style Sheets"], correctIndex: 0 },
  { category: "css", question: "How do you select an element with id 'demo'?", answers: [".demo", "#demo", "demo"], correctIndex: 1 },
  { category: "css", question: "Which property is used to change the background color?", answers: ["color", "bgcolor", "background-color"], correctIndex: 2 },
  { category: "css", question: "How do you make text bold?", answers: ["font-weight: bold;", "text-style: bold;", "font: bold;"], correctIndex: 0 },
  { category: "css", question: "Which property controls text color?", answers: ["text-color", "color", "font-color"], correctIndex: 1 },
  { category: "css", question: "How do you center text?", answers: ["text-align: center;", "align: center;", "center: text;"], correctIndex: 0 },
  { category: "css", question: "Which property adds space around an element's content?", answers: ["margin", "padding", "border"], correctIndex: 1 },
  { category: "css", question: "How do you select all <p> elements?", answers: ["p", ".p", "#p"], correctIndex: 0 },
  { category: "css", question: "Which property controls the space between lines?", answers: ["line-spacing", "line-height", "text-spacing"], correctIndex: 1 },
];


const $ = (selector) => document.querySelector(selector);
const startSection = $("#start"), quizSection = $("#quiz"), resultSection = $("#result"), reviewSection = $("#review");
const startBtn = $("#startBtn"), nextBtn = $("#nextBtn"), playAgainBtn = $("#playAgainBtn"), reviewBtn = $("#reviewBtn"), backToStartBtn = $("#backToStartBtn"), saveScoreBtn = $("#saveScoreBtn"), clearScoresBtn = $("#clearScoresBtn");
const homeBtn = $("#homeBtn"), playAgainFromReviewBtn = $("#playAgainFromReviewBtn"); // Added new buttons
const categorySel = $("#category"), questionCountSel = $("#questionCount"), timeLimitSel = $("#timeLimit"), immediateFeedbackCheck = $("#immediateFeedback");
const progressEl = $("#progress"), timerEl = $("#timer"), progressBar = $("#progressBar");
const questionText = $("#questionText"), answersEl = $("#answers"), resultText = $("#resultText"), highscoresList = $("#highscoresList");
const playerName = $("#playerName"), reviewContent = $("#reviewContent");


const state = {
  questions: [], currentIndex: 0, score: 0, timeLeft: 90, timerId: null,
  userAnswers: [], immediateFeedback: true
};


function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}
function getHighscores() { return JSON.parse(localStorage.getItem("highscores") || "[]"); }
function setHighscores(list) { localStorage.setItem("highscores", JSON.stringify(list)); }
function showScreen(screen) {
    [startSection, quizSection, resultSection, reviewSection].forEach(s => s.hidden = true);
    screen.hidden = false;
}


function renderHighscores() {
  const list = getHighscores();
  highscoresList.innerHTML = "";
  clearScoresBtn.style.display = list.length > 0 ? 'block' : 'none';
  if (list.length === 0) {
      highscoresList.innerHTML = "<li>No scores yet. Be the first!</li>";
      return;
  }
  list.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} — ${item.scoreText}`;
    highscoresList.appendChild(li);
  });
}

function clearHighscores() {
    if (confirm("Are you sure you want to delete all high scores? This cannot be undone.")) {
        localStorage.removeItem("highscores");
        renderHighscores();
    }
}

function saveScore() {
    const name = playerName.value.trim() || "Anonymous";
    const newScore = {
        name,
        score: state.score,
        scoreText: `${state.score}/${state.questions.length}`,
        timestamp: Date.now()
    };
    
    const highscores = getHighscores();
    highscores.push(newScore);
    highscores.sort((a, b) => b.score - a.score || b.timestamp - a.timestamp);
    
    setHighscores(highscores.slice(0, 5));
    renderHighscores();
    
    saveScoreBtn.textContent = "Saved!";
    saveScoreBtn.disabled = true;
}


function startQuiz() {
    state.currentIndex = 0;
    state.score = 0;
    state.userAnswers = [];
    state.timeLeft = Number(timeLimitSel.value);
    state.immediateFeedback = immediateFeedbackCheck.checked;
    
    const category = categorySel.value;
    const requestedCount = Number(questionCountSel.value); 
    const availableQuestions = (category === "all") ? [...QUESTIONS] : QUESTIONS.filter(q => q.category === category);
    
    if (availableQuestions.length < requestedCount) {
        alert(`Sorry, only ${availableQuestions.length} questions are available for the "${category}" category. Please select fewer questions or choose "All Topics".`);
        return;
    }
    
    shuffle(availableQuestions);
    state.questions = availableQuestions.slice(0, requestedCount); 
    
    
    saveScoreBtn.textContent = "Save Score";
    saveScoreBtn.disabled = false;
    
    showScreen(quizSection);
    renderQuestion();
    startTimer();
}

function renderQuestion() {
    updateProgress();
    const q = state.questions[state.currentIndex];
    questionText.textContent = q.question;
    answersEl.innerHTML = "";
    
    q.answers.forEach((text, idx) => {
        const id = `q${state.currentIndex}-a${idx}`;
        const label = document.createElement("label");
        label.className = "answer";
        label.htmlFor = id;
        
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "answer";
        input.id = id;
        input.value = idx;

        const span = document.createElement("span");
        span.textContent = text;
        
        label.append(input, span);
        answersEl.appendChild(label);
    });

    answersEl.addEventListener("change", onAnswerSelect, { once: true });
}

function onAnswerSelect(e) {
    const selectedLabel = e.target.parentElement;
    const chosenIndex = Number(e.target.value);
    const correctIndex = state.questions[state.currentIndex].correctIndex;
    
    state.userAnswers[state.currentIndex] = chosenIndex;
    
    if (state.immediateFeedback) {
        Array.from(answersEl.children).forEach((label, idx) => {
            if (idx === correctIndex) label.classList.add("correct");
            else if (idx === chosenIndex) label.classList.add("incorrect");
        });
    } else {
        selectedLabel.classList.add("selected");
    }
    
    if (chosenIndex === correctIndex) state.score++;
}

function nextQuestion() {
    if (state.userAnswers[state.currentIndex] === undefined) return;

    if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex++;
        renderQuestion();
    } else {
        endQuiz();
    }
}

function updateProgress() {
    progressEl.textContent = `Q ${state.currentIndex + 1}/${state.questions.length}`;
    progressBar.style.width = `${((state.currentIndex + 1) / state.questions.length) * 100}%`;
}

function startTimer() {
  clearInterval(state.timerId);
  timerEl.textContent = `Time: ${state.timeLeft}`;
  state.timerId = setInterval(() => {
    state.timeLeft--;
    timerEl.textContent = `Time: ${state.timeLeft}`;
    if (state.timeLeft <= 0) {
      endQuiz();
    }
  }, 1000);
}

function endQuiz() {
    clearInterval(state.timerId);
    resultText.textContent = `Your score: ${state.score}/${state.questions.length}`;
    showScreen(resultSection);
}

function reviewAnswers() {
    reviewContent.innerHTML = "";
    state.questions.forEach((q, i) => {
        const item = document.createElement("div");
        item.className = "review-item";
        
        const userAnswerIndex = state.userAnswers[i];
        const userAnswerText = userAnswerIndex !== undefined ? q.answers[userAnswerIndex] : "Not answered";
        const isCorrect = userAnswerIndex === q.correctIndex;
        
        item.innerHTML = `
            <p class="review-question">${i + 1}. ${q.question}</p>
            <p style="color: ${isCorrect ? 'var(--correct)' : 'var(--incorrect)'};">Your answer: ${userAnswerText}</p>
            ${!isCorrect ? `<p style="color: var(--correct);">Correct answer: ${q.answers[q.correctIndex]}</p>` : ''}
        `;
        reviewContent.appendChild(item);
    });
    showScreen(reviewSection);
}

function goHome() {
    clearInterval(state.timerId);
    showScreen(startSection);
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
playAgainBtn.addEventListener("click", startQuiz);
playAgainFromReviewBtn.addEventListener("click", startQuiz); 
reviewBtn.addEventListener("click", reviewAnswers);
backToStartBtn.addEventListener("click", goHome);
homeBtn.addEventListener("click", goHome); 
saveScoreBtn.addEventListener("click", saveScore);
clearScoresBtn.addEventListener("click", clearHighscores);


showScreen(startSection);
renderHighscores();
