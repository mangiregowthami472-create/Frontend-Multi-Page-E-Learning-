let totalAnswered = 0;
let correctAnswers = 0;

let performance = {
  Easy: { correct: 0, total: 0 },
  Medium: { correct: 0, total: 0 },
  Hard: { correct: 0, total: 0 }
};

let currentQuestion = null;
let score = 0;
let time = 15;
let timer;

let totalQuestions = 4;
let answered = 0;

const questions = [
  {
    id: 1,
    question: "What is HTML?",
    options: ["Programming Language", "Database", "Markup language", "Server"],
    correct: 2,
    difficulty: "Easy",
    next: { correct: 2, wrong: 3 }
  },
  {
    id: 2,
    question: "What is CSS used for?",
    options: ["Styling", "Data storage","Backend", "Security"],
    correct: 0,
    difficulty: "Easy",
    next: { correct: 4, wrong: 3 }
  },
  {
    id: 3,
    question: "Which tag is used for paragraph?",
    options: ["<p>", "<h1>","<div>","<span>"],
    correct: 0,
    difficulty: "Medium",
    next: { correct: 4, wrong: null }
  },
  {
    id: 4,
    question: "Which is used to select ID in CSS?",
    options: [".class", "#id","*","tag"],
    correct: 1,
    difficulty: "Hard",
    next: { correct: null, wrong: null }
  }
];

function loadQuestion(q) {
  currentQuestion = q;

 document.getElementById("question").innerText =
  `Q${answered + 1}: ${q.question}`;
  
  let diffText = document.getElementById("difficulty");
  diffText.innerText = "Difficulty: " + q.difficulty;

  if (q.difficulty === "Easy") diffText.style.color = "green";
  else if (q.difficulty === "Medium") diffText.style.color = "orange";
  else diffText.style.color = "red";

  
  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((opt, i) => {
    let btn = document.createElement("button");
    btn.innerText = (i + 1) + ". " + opt;

    btn.onclick = () => handleAnswer(i);

    optionsDiv.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  time = 15;
  document.getElementById("timer").innerText = "Time: " + time;

  clearInterval(timer);

  timer = setInterval(() => {
    time--;
    document.getElementById("timer").innerText = "Time: " + time;

    if (time === 0) {
      clearInterval(timer);
      handleAnswer(-1);
    }
  }, 1000);
}

function handleAnswer(selected) {
  clearInterval(timer);

  totalAnswered++;
  answered++;
  updateProgress();

  let level = currentQuestion.difficulty;
  performance[level].total++;

  if (selected === currentQuestion.correct) {
    correctAnswers++;
    performance[level].correct++;

    nextQuestion(currentQuestion.next.correct);
  } else {
    nextQuestion(currentQuestion.next.wrong);
  }
}

function nextQuestion(nextId) {
  if (nextId === null) {
    showResult();
    return;
  }

  const nextQ = questions.find(q => q.id === nextId);

  if (!nextQ) {
    console.log("Question not found");
    return;
  }

  loadQuestion(nextQ);
}

function startQuiz() {
  score = 0;
  totalAnswered = 0;
  correctAnswers = 0;
  answered = 0;

  document.getElementById("progress").style.width = "0%";

  loadQuestion(questions[0]);
}

function updateProgress() {
  let percent = (answered / totalQuestions) * 100;
  document.getElementById("progress").style.width = percent + "%";
}

function showResult() {
  let accuracy = calculateAccuracy();
  let analysis = getPerformanceAnalysis();

  saveHistory(accuracy, analysis);

  document.querySelector(".container").innerHTML = `
    <h2>Interview Completed 🎉</h2>
    <p><b>Score:</b> ${correctAnswers} / ${totalAnswered}</p>
    <p><b>Accuracy:</b> ${accuracy}%</p>
    <p><b>Strength:</b> ${analysis.strength}</p>
    <p><b>Weak Area:</b> ${analysis.weakness}</p>

    <button onclick="showHistory()">View History</button>
    <button onclick="location.reload()">Restart</button>
  `;
}

function calculateAccuracy() {
  return totalAnswered === 0 ? 0 : ((correctAnswers / totalAnswered) * 100).toFixed(2);
}

function getPerformanceAnalysis() {
  let strength = "";
  let weakness = "";

  let max = 0;
  let min = 100;

  for (let level in performance) {
    let data = performance[level];

    if (data.total === 0) continue;

    let percent = (data.correct / data.total) * 100;

    if (percent > max) {
      max = percent;
      strength = level;
    }

    if (percent < min) {
      min = percent;
      weakness = level;
    }
  }

  return { strength, weakness };
}

document.addEventListener("keydown", function (e) {
  const buttons = document.querySelectorAll("#options button");

  if (e.key === "1") buttons[0]?.click();
  if (e.key === "2") buttons[1]?.click();
  if (e.key === "3") buttons[2]?.click();
  if (e.key === "4") buttons[3]?.click();
});
function saveHistory(accuracy, analysis) {
  let history = JSON.parse(localStorage.getItem("quizHistory")) || [];

  history.push({
    score: correctAnswers,
    total: totalAnswered,
    accuracy: accuracy,
    strength: analysis.strength,
    weakness: analysis.weakness,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("quizHistory", JSON.stringify(history));
}
function showHistory() {
  let history = JSON.parse(localStorage.getItem("quizHistory")) || [];

  let html = "<h2>Previous Attempts</h2>";

  if (history.length === 0) {
    html += "<p>No attempts yet</p>";
  } else {
    history.forEach((item, index) => {
      html += `
        <div style="margin:10px; padding:10px; border:1px solid #ccc;">
          <p><b>Attempt ${index + 1}</b></p>
          <p>Score: ${item.score}/${item.total}</p>
          <p>Accuracy: ${item.accuracy}%</p>
          <p>Strength: ${item.strength}</p>
          <p>Weakness: ${item.weakness}</p>
          <p>Date: ${item.date}</p>
        </div>
      `;
    });
  }

  html += `<button onclick="location.reload()">Back</button>`;

  document.querySelector(".container").innerHTML = html;
}