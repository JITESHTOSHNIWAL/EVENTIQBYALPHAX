// Live Polls and Q&A: Students vote once per poll; Organisers add new polls while keeping all previous polls
const pollHeading = document.getElementById("pollHeading");
const organiserPollPanel = document.getElementById("organiserPollPanel");
const createPollForm = document.getElementById("createPollForm");
const organiserPollMsg = document.getElementById("organiserPollMsg");
const pollsContainer = document.getElementById("pollsContainer");

const qaHeading = document.getElementById("qaHeading");
const qaForm = document.getElementById("qaForm");
const questionInput = document.getElementById("questionInput");
const questionList = document.getElementById("questionList");

const defaultPolls = [
  {
    id: "poll-1",
    question: "Should we continue the event or take a break?",
    options: [
      "Keep the event going non-stop!",
      "Take a chai & samosa break first",
      "Your wish, just give free attendance!"
    ],
    votes: [12, 8, 5],
    hasVoted: false
  }
];

const defaultQuestions = [
  "Will we get participation certificates?",
  "Can first-year students join the hackathon?"
];

function isOrganiser() {
  const savedUser = localStorage.getItem("eventiq_user_v2");
  if (!savedUser) {
    return false;
  }
  const userObj = JSON.parse(savedUser);
  return userObj.role === "Event Organiser";
}

function getPolls() {
  const saved = localStorage.getItem("eventiq_polls_list_v5");
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem("eventiq_polls_list_v5", JSON.stringify(defaultPolls));
  return defaultPolls;
}

function renderPolls() {
  const polls = getPolls();
  const organiserMode = isOrganiser();

  pollsContainer.innerHTML = "";

  for (let i = 0; i < polls.length; i++) {
    const p = polls[i];
    const card = document.createElement("div");
    card.className = "poll-card";

    const qTitle = document.createElement("p");
    const strong = document.createElement("strong");
    strong.innerText = p.question;
    qTitle.appendChild(strong);
    card.appendChild(qTitle);

    if (organiserMode || p.hasVoted) {
      // Show live results (Organisers see all polls' results; Students see results after voting)
      const resultsDiv = document.createElement("div");
      resultsDiv.className = "results-box";

      const resHeading = document.createElement("h4");
      resHeading.innerText = "Live Results:";
      resultsDiv.appendChild(resHeading);

      for (let j = 0; j < p.options.length; j++) {
        const line = document.createElement("p");
        line.innerText = p.options[j] + ": " + p.votes[j] + " votes";
        resultsDiv.appendChild(line);
      }

      if (!organiserMode && p.hasVoted) {
        const msg = document.createElement("p");
        msg.className = "poll-msg";
        msg.innerText = "Thank you! Your vote has been recorded.";
        card.appendChild(msg);
      }

      card.appendChild(resultsDiv);
    } else {
      // Student voting form for this poll
      const form = document.createElement("form");
      for (let j = 0; j < p.options.length; j++) {
        const label = document.createElement("label");
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "poll_" + p.id;
        radio.value = String(j);
        radio.required = true;

        const textSpan = document.createElement("span");
        textSpan.innerText = " " + p.options[j];

        label.appendChild(radio);
        label.appendChild(textSpan);
        form.appendChild(label);
      }

      const voteBtn = document.createElement("button");
      voteBtn.type = "submit";
      voteBtn.className = "btn";
      voteBtn.innerText = "Submit Vote";
      form.appendChild(voteBtn);

      form.addEventListener("submit", function (event) {
        event.preventDefault();
        const selected = form.querySelector('input[type="radio"]:checked');
        if (selected) {
          const optIdx = Number(selected.value);
          polls[i].votes[optIdx] = polls[i].votes[optIdx] + 1;
          polls[i].hasVoted = true;
          localStorage.setItem("eventiq_polls_list_v5", JSON.stringify(polls));
          renderPolls();
        }
      });

      card.appendChild(form);
    }

    pollsContainer.appendChild(card);
  }
}

if (isOrganiser()) {
  pollHeading.innerText = "Manage Live Polls (Organiser)";
  organiserPollPanel.style.display = "block";
  qaHeading.innerText = "Audience Questions (Organiser View)";
  qaForm.style.display = "none";
}

createPollForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const newQ = document.getElementById("newPollQuestion").value.trim();
  const opt0 = document.getElementById("newOpt0").value.trim();
  const opt1 = document.getElementById("newOpt1").value.trim();
  const opt2 = document.getElementById("newOpt2").value.trim();

  const polls = getPolls();
  polls.unshift({
    id: "poll-" + Date.now(),
    question: newQ,
    options: [opt0, opt1, opt2],
    votes: [0, 0, 0],
    hasVoted: false
  });

  localStorage.setItem("eventiq_polls_list_v5", JSON.stringify(polls));
  organiserPollMsg.innerText = "New poll added! Previous polls are still saved below.";
  createPollForm.reset();
  renderPolls();
});

function getQuestions() {
  const saved = localStorage.getItem("eventiq_questions_v2");
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem("eventiq_questions_v2", JSON.stringify(defaultQuestions));
  return defaultQuestions;
}

function renderQuestions() {
  const questions = getQuestions();
  questionList.innerHTML = "";

  for (let i = 0; i < questions.length; i++) {
    const li = document.createElement("li");
    li.innerText = questions[i];
    questionList.appendChild(li);
  }
}

qaForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const newQ = questionInput.value.trim();
  if (newQ !== "") {
    const questions = getQuestions();
    questions.unshift(newQ);
    localStorage.setItem("eventiq_questions_v2", JSON.stringify(questions));
    questionInput.value = "";
    renderQuestions();
  }
});

renderPolls();
renderQuestions();
