const student = localStorage.getItem("student");
const answers = JSON.parse(localStorage.getItem("answers")) || {};

let totalQ = QUESTIONS.length;
let attempted = Object.keys(answers).length;
let correct = 0;

QUESTIONS.forEach((q, idx) => {
  if (answers[idx] === q.answer) correct++;
});

let accuracy = ((correct / totalQ) * 100).toFixed(2);
let status = correct >= Math.ceil(totalQ * 0.5) ? "PASS" : "FAIL";

// Update UI
document.getElementById("studentName").innerText = student;
document.getElementById("totalQ").innerText = totalQ;
document.getElementById("attempted").innerText = attempted;
document.getElementById("correct").innerText = correct;
document.getElementById("accuracy").innerText = accuracy + "%";
document.getElementById("status").innerText = status;

// Save result history
let history = JSON.parse(localStorage.getItem("history")) || [];

history.push({
  student,
  totalQ,
  attempted,
  correct,
  accuracy,
  status,
  timestamp: new Date().toLocaleString()
});

localStorage.setItem("history", JSON.stringify(history));

// Back button
document.getElementById("backHome").onclick = () => {
  window.location.href = "index.html";
};
