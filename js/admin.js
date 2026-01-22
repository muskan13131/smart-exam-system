// Admin session check
if (!localStorage.getItem("admin")) {
  alert("Unauthorized! Login as Admin.");
  window.location.href = "index.html";
}

let localQuestions = JSON.parse(localStorage.getItem("questions")) || QUESTIONS;
let history = JSON.parse(localStorage.getItem("history")) || [];

document.getElementById("viewQuestionsBtn").onclick = () => {
  toggleSection("questionsSection");
  renderQuestions();
};

document.getElementById("viewResultsBtn").onclick = () => {
  toggleSection("resultsSection");
  renderResults();
};

document.getElementById("logoutBtn").onclick = () => {
  localStorage.removeItem("admin");
  window.location.href = "index.html";
};

// Toggle function
function toggleSection(id) {
  document.querySelectorAll(".section").forEach(sec => sec.style.display = "none");
  document.getElementById(id).style.display = "block";
}

// Render question list
function renderQuestions() {
  let box = document.getElementById("questionList");
  box.innerHTML = "";

  localQuestions.forEach((q, i) => {
    let div = document.createElement("div");
    div.className = "question-item";
    div.innerHTML = `
      ${i+1}. ${q.q}
      <button onclick="deleteQuestion(${i})">Delete</button>
    `;
    box.appendChild(div);
  });
}

// Delete Question
function deleteQuestion(i) {
  localQuestions.splice(i, 1);
  localStorage.setItem("questions", JSON.stringify(localQuestions));
  renderQuestions();
}

// Add New Question
document.getElementById("addQBtn").onclick = () => {
  let q = document.getElementById("newQ").value;
  let opt1 = document.getElementById("opt1").value;
  let opt2 = document.getElementById("opt2").value;
  let opt3 = document.getElementById("opt3").value;
  let opt4 = document.getElementById("opt4").value;
  let ans = parseInt(document.getElementById("ansIndex").value);

  if (!q || ans < 0 || ans > 3) {
    alert("Invalid data!");
    return;
  }

  localQuestions.push({
    q,
    options: [opt1, opt2, opt3, opt4],
    answer: ans
  });

  localStorage.setItem("questions", JSON.stringify(localQuestions));
  renderQuestions();
};

// Render Results
function renderResults() {
  let box = document.getElementById("resultList");
  box.innerHTML = "";

  history.forEach((r, i) => {
    let div = document.createElement("div");
    div.className = "result-item";
    div.innerHTML = `
      ${r.student} | ${r.correct}/${r.totalQ} | ${r.accuracy}% | ${r.status} | ${r.timestamp}
    `;
    box.appendChild(div);
  });
}
