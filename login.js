// Toggle between Login and Sign Up, save accounts, validate login, and handle logout
const loggedInBox = document.getElementById("loggedInBox");
const loggedInInfo = document.getElementById("loggedInInfo");
const goDashboardLink = document.getElementById("goDashboardLink");
const logoutBtn = document.getElementById("logoutBtn");

const loginBox = document.getElementById("loginBox");
const signupBox = document.getElementById("signupBox");
const showSignupLink = document.getElementById("showSignupLink");
const showLoginLink = document.getElementById("showLoginLink");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const loginMsg = document.getElementById("loginMsg");
const signupMsg = document.getElementById("signupMsg");

const defaultAccounts = [
  { name: "Demo Student", email: "student@college.edu", password: "123456", role: "Student / Attendee" },
  { name: "Demo Organiser", email: "organiser@college.edu", password: "123456", role: "Event Organiser" }
];

// If already logged in, show current user + Log out option
const currentUserRaw = localStorage.getItem("eventiq_user_v2");
if (currentUserRaw) {
  const currentUser = JSON.parse(currentUserRaw);
  loginBox.style.display = "none";
  loggedInBox.style.display = "block";
  loggedInInfo.innerText = "Signed in as " + currentUser.name + " (" + currentUser.role + ")";
  if (currentUser.role === "Event Organiser") {
    goDashboardLink.href = "organiser.html";
    goDashboardLink.innerText = "Go to Organiser Dashboard";
  } else {
    goDashboardLink.href = "dashboard.html";
    goDashboardLink.innerText = "Go to My Tickets";
  }
}

logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("eventiq_user_v2");
  loggedInBox.style.display = "none";
  loginBox.style.display = "block";
  loginMsg.innerText = "";
});

showSignupLink.addEventListener("click", function (event) {
  event.preventDefault();
  loginMsg.innerText = "";
  loginBox.style.display = "none";
  signupBox.style.display = "block";
});

showLoginLink.addEventListener("click", function (event) {
  event.preventDefault();
  signupMsg.innerText = "";
  signupBox.style.display = "none";
  loginBox.style.display = "block";
});

function getAccounts() {
  const saved = localStorage.getItem("eventiq_accounts_v2");
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem("eventiq_accounts_v2", JSON.stringify(defaultAccounts));
  return defaultAccounts;
}

signupForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const password = document.getElementById("signupPass").value;
  const role = document.getElementById("signupRole").value;

  const accounts = getAccounts();
  for (let i = 0; i < accounts.length; i++) {
    if (accounts[i].email === email) {
      signupMsg.style.color = "red";
      signupMsg.innerText = "An account with this email already exists. Please log in.";
      return;
    }
  }

  accounts.push({ name: name, email: email, password: password, role: role });
  localStorage.setItem("eventiq_accounts_v2", JSON.stringify(accounts));

  signupMsg.style.color = "#166534";
  signupMsg.innerText = "Account created for " + name + "! Please log in now.";

  document.getElementById("loginEmail").value = email;
  setTimeout(function () {
    signupBox.style.display = "none";
    loginBox.style.display = "block";
  }, 800);
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPass").value;
  const accounts = getAccounts();

  let matchedUser = null;
  for (let i = 0; i < accounts.length; i++) {
    if (accounts[i].email === email && accounts[i].password === password) {
      matchedUser = accounts[i];
      break;
    }
  }

  if (matchedUser === null) {
    loginMsg.style.color = "red";
    loginMsg.innerText = "Invalid email or password. Please sign up first.";
    return;
  }

  localStorage.setItem("eventiq_user_v2", JSON.stringify({
    name: matchedUser.name,
    email: matchedUser.email,
    role: matchedUser.role
  }));

  loginMsg.style.color = "#166534";
  loginMsg.innerText = "Logged in as " + matchedUser.name + "! Redirecting...";

  setTimeout(function () {
    if (matchedUser.role === "Event Organiser") {
      window.location.href = "organiser.html";
    } else {
      window.location.href = "dashboard.html";
    }
  }, 600);
});
