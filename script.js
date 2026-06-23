let currentUser = null;
let prompts = [];
let historyFilter = "all";

// USERS
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || {};
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// SIGNUP
function doSignup() {
  let name = document.getElementById("signup-name").value;
  let email = document.getElementById("signup-email").value;
  let pass = document.getElementById("signup-pass").value;

  let users = getUsers();

  if (users[email]) {
    alert("User already exists");
    return;
  }

  users[email] = { name, pass };
  saveUsers(users);

  alert("Signup successful! Now login.");
}

// LOGIN
function doLogin() {
  let email = document.getElementById("login-email").value;
  let pass = document.getElementById("login-pass").value;

  let users = getUsers();

  if (!users[email] || users[email].pass !== pass) {
    alert("Invalid login");
    return;
  }

  currentUser = { email, name: users[email].name };

  document.getElementById("auth-screen").style.display = "none";
  document.getElementById("main-screen").style.display = "block";

  document.getElementById("greeting").innerText =
    "Welcome, " + currentUser.name + "";

  loadPrompts();
}

// STORAGE
function getKey() {
  return "prompts_" + currentUser.email;
}

function loadPrompts() {
  prompts = JSON.parse(localStorage.getItem(getKey())) || [];
}

function savePrompts() {
  localStorage.setItem(getKey(), JSON.stringify(prompts));
}

// ADD PROMPT
function addPrompt() {
  let text = document.getElementById("prompt-input").value;
  let cat = document.getElementById("cat-select").value;

  if (!text) return;

  prompts.push({ text, cat });
  savePrompts();

  document.getElementById("prompt-input").value = "";
}

// SEARCH
function renderPrompts() {
  let search = document.getElementById("search-box").value.toLowerCase();
  let list = document.getElementById("prompt-list");

  list.innerHTML = "";

  if (!search) return;

  prompts.forEach(p => {
    if (p.text.toLowerCase().includes(search)) {
      let div = document.createElement("div");
      div.className = "prompt";
      div.innerText = p.text;
      list.appendChild(div);
    }
  });
}

// HISTORY FILTER
function setHistoryFilter(cat) {
  historyFilter = cat;
  renderHistory();
}

// HISTORY
function renderHistory() {
  let list = document.getElementById("history-list");
  list.innerHTML = "";

  prompts.forEach(p => {
    if (historyFilter !== "all" && p.cat !== historyFilter) return;

    let div = document.createElement("div");
    div.className = "prompt";
    div.innerText = p.text;
    list.appendChild(div);
  });
}

// VIEW SWITCH
function showView(view) {
  document.getElementById("home-view").style.display =
    view === "home" ? "block" : "none";

  document.getElementById("history-view").style.display =
    view === "history" ? "block" : "none";

  if (view === "history") renderHistory();
}

// LOGOUT
function doLogout() {
  location.reload();
}

// TAB SWITCH
function switchTab(tab) {
  document.getElementById("login-form").style.display =
    tab === "login" ? "block" : "none";

  document.getElementById("signup-form").style.display =
    tab === "signup" ? "block" : "none";
}// THEME TOGGLE
function toggleTheme() {
  document.body.classList.toggle("dark");

  let isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

// LOAD THEME
(function () {
  let saved = localStorage.getItem("theme");
  if (saved === "dark") {
    document.body.classList.add("dark");
  }
})();