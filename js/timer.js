let duration = 60 * 5; // 5 mins for demo

function startTimer() {
  const timer = document.getElementById("timer");
  
  let interval = setInterval(() => {
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;

    timer.innerHTML = `${minutes}:${seconds < 10 ? '0'+seconds : seconds}`;
    duration--;

    if (duration < 0) {
      clearInterval(interval);
      alert("Time is up! Auto-submitting.");
      window.location.href = "result.html";
    }
  }, 1000);
}
