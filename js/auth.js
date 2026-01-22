// SIMPLE STUDENT LOGIN (NO PASSWORD VALIDATION FOR DEMO)
document.getElementById('studentLoginBtn').onclick = () => {
  const roll = document.getElementById('roll').value.trim();

  if (!roll) {
    alert("Enter Roll Number");
    return;
  }

  localStorage.setItem("student", roll);
  window.location.href = "exam.html";
};


// SIMPLE ADMIN LOGIN
document.getElementById('adminLoginBtn').onclick = () => {
  const user = document.getElementById('roll').value.trim();
  const pass = document.getElementById('password').value.trim();

  if (user === "admin" && pass === "admin123") {
    localStorage.setItem("admin", "true");
    window.location.href = "admin.html";
  } else {
    alert("Invalid admin credentials!");
  }
};
