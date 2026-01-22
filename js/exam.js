let index = 0;
let answers = {};

const name = localStorage.getItem("student");
document.getElementById("studentName").innerText = name;

function loadQuestion() {
  const q = QUESTIONS[index];
  document.getElementById("questionText").innerText = q.q;
  
  const optBox = document.getElementById("optionsContainer");
  optBox.innerHTML = "";

  q.options.forEach((opt, i) => {
    const div = document.createElement("div");
    div.innerText = opt;

    if (answers[index] === i) div.classList.add("selected");

    div.onclick = () => {
      answers[index] = i;
      loadQuestion();
    };

    optBox.appendChild(div);
  });
}

document.getElementById("nextBtn").onclick = () => {
  if (index < QUESTIONS.length - 1) {
    index++;
    loadQuestion();
  }
};

document.getElementById("prevBtn").onclick = () => {
  if (index > 0) {
    index--;
    loadQuestion();
  }
};

document.getElementById("submitBtn").onclick = () => {
  localStorage.setItem("answers", JSON.stringify(answers));
  window.location.href = "result.html";
};

window.onload = () => {
  enableFullscreen();
  startTimer();
  loadQuestion();
};
