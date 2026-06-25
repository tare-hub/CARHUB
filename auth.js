// ── STORAGE HELPERS ──────────────────────────────────────────────────────────

function getUsers() {
  return JSON.parse(localStorage.getItem("carhub_users") || "[]");
}

function saveUsers(users) {
  localStorage.setItem("carhub_users", JSON.stringify(users));
}

function setSession(user) {
  sessionStorage.setItem("carhub_user", JSON.stringify({
    username: user.username,
    fullname: user.fullname,
    email: user.email
  }));
}

function getSession() {
  return JSON.parse(sessionStorage.getItem("carhub_user") || "null");
}

// ── REDIRECT IF ALREADY LOGGED IN ────────────────────────────────────────────
if (getSession()) {
  window.location.href = "master.html";
}

// ── OPEN REGISTER FORM IF HASH IS #register ───────────────────────────────────
window.addEventListener("DOMContentLoaded", () => {
  if (window.location.hash === "#register") {
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("registerForm").classList.remove("hidden");
  }
});

// ── TOGGLE FORMS ─────────────────────────────────────────────────────────────
const loginForm    = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

document.getElementById("goToRegister").addEventListener("click", e => {
  e.preventDefault();
  loginForm.classList.add("hidden");
  registerForm.classList.remove("hidden");
  clearErrors();
});

document.getElementById("goToLogin").addEventListener("click", e => {
  e.preventDefault();
  registerForm.classList.add("hidden");
  loginForm.classList.remove("hidden");
  clearErrors();
});

function clearErrors() {
  document.getElementById("loginError").textContent = "";
  document.getElementById("registerError").textContent = "";
}

// ── PASSWORD VISIBILITY TOGGLE ────────────────────────────────────────────────
document.querySelectorAll(".toggle-pw").forEach(btn => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.target);
    const icon  = btn.querySelector("i");
    if (input.type === "password") {
      input.type = "text";
      icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
      input.type = "password";
      icon.classList.replace("fa-eye-slash", "fa-eye");
    }
  });
});

// ── PASSWORD STRENGTH ─────────────────────────────────────────────────────────
document.getElementById("regPassword").addEventListener("input", function () {
  const val = this.value;
  const fill  = document.getElementById("strengthFill");
  const label = document.getElementById("strengthLabel");

  let score = 0;
  if (val.length >= 6)                   score++;
  if (val.length >= 10)                  score++;
  if (/[A-Z]/.test(val))                 score++;
  if (/[0-9]/.test(val))                 score++;
  if (/[^A-Za-z0-9]/.test(val))          score++;

  const levels = [
    { pct: "0%",   color: "#eee",    text: "" },
    { pct: "20%",  color: "#e53935", text: "Very weak" },
    { pct: "40%",  color: "#fb8c00", text: "Weak" },
    { pct: "60%",  color: "#fdd835", text: "Fair" },
    { pct: "80%",  color: "#43a047", text: "Strong" },
    { pct: "100%", color: "#1b5e20", text: "Very strong" },
  ];

  const lvl = levels[score] || levels[0];
  fill.style.width = lvl.pct;
  fill.style.background = lvl.color;
  label.textContent = lvl.text;
  label.style.color = lvl.color;
});

// ── REGISTER ─────────────────────────────────────────────────────────────────
document.getElementById("registerBtn").addEventListener("click", () => {
  const fullname = document.getElementById("regFullname").value.trim();
  const username = document.getElementById("regUsername").value.trim().toLowerCase();
  const email    = document.getElementById("regEmail").value.trim().toLowerCase();
  const password = document.getElementById("regPassword").value;
  const confirm  = document.getElementById("regConfirm").value;
  const errEl    = document.getElementById("registerError");

  errEl.textContent = "";

  if (!fullname || !username || !email || !password || !confirm) {
    errEl.textContent = "Please fill in all fields.";
    return;
  }

  if (username.length < 3) {
    errEl.textContent = "Username must be at least 3 characters.";
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    errEl.textContent = "Please enter a valid email.";
    return;
  }

  if (password.length < 6) {
    errEl.textContent = "Password must be at least 6 characters.";
    return;
  }

  if (password !== confirm) {
    errEl.textContent = "Passwords do not match.";
    return;
  }

  const users = getUsers();

  if (users.find(u => u.username === username)) {
    errEl.textContent = "That username is already taken.";
    return;
  }

  if (users.find(u => u.email === email)) {
    errEl.textContent = "An account with that email already exists.";
    return;
  }

  const newUser = { fullname, username, email, password };
  users.push(newUser);
  saveUsers(users);
  setSession(newUser);

  window.location.href = "master.html";
});

// ── LOGIN ─────────────────────────────────────────────────────────────────────
document.getElementById("loginBtn").addEventListener("click", () => {
  const username = document.getElementById("loginUsername").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  const remember = document.getElementById("rememberMe").checked;
  const errEl    = document.getElementById("loginError");

  errEl.textContent = "";

  if (!username || !password) {
    errEl.textContent = "Please enter your username and password.";
    return;
  }

  const users = getUsers();
  const user  = users.find(u => u.username === username && u.password === password);

  if (!user) {
    errEl.textContent = "Incorrect username or password.";
    return;
  }

  setSession(user);
  if (remember) {
    localStorage.setItem("carhub_remember", user.username);
  } else {
    localStorage.removeItem("carhub_remember");
  }

  window.location.href = "master.html";
});

// ── AUTO-FILL REMEMBERED USERNAME ────────────────────────────────────────────
const remembered = localStorage.getItem("carhub_remember");
if (remembered) {
  document.getElementById("loginUsername").value = remembered;
  document.getElementById("rememberMe").checked = true;
}

// ── ENTER KEY SUPPORT ────────────────────────────────────────────────────────
document.getElementById("loginForm").addEventListener("keydown", e => {
  if (e.key === "Enter") document.getElementById("loginBtn").click();
});

document.getElementById("registerForm").addEventListener("keydown", e => {
  if (e.key === "Enter") document.getElementById("registerBtn").click();
});
