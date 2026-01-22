let warnings = 0;

document.addEventListener("visibilitychange", () => {
  if (document.hidden) cheatingDetected("Tab Switching Detected!");
});

document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) cheatingDetected("Fullscreen Exit Detected!");
});

function cheatingDetected(msg) {
  warnings++;
  document.getElementById("warningBox").innerText = msg + ` (Warnings: ${warnings})`;
  
  if (warnings >= 3) {
    alert("Multiple violations detected. Auto-submitting exam.");
    window.location.href = "result.html";
  }
}

function enableFullscreen() {
  document.documentElement.requestFullscreen();
}
