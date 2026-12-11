// Organiser Dashboard: restricted to Event Organisers; manages registrations, event times, and speakers
const accessDeniedBox = document.getElementById("accessDeniedBox");
const organiserContent = document.getElementById("organiserContent");
const organiserSubtitle = document.getElementById("organiserSubtitle");
const logoutBtn = document.getElementById("logoutBtn");

const eventsLiveCount = document.getElementById("eventsLiveCount");
const regTotalCount = document.getElementById("regTotalCount");
const checkedPercent = document.getElementById("checkedPercent");
const studentSearch = document.getElementById("studentSearch");
const regTableBody = document.getElementById("regTableBody");

const timeForm = document.getElementById("timeForm");
const timeEventSelect = document.getElementById("timeEventSelect");
const eventTimeRangeInput = document.getElementById("eventTimeRangeInput");
const eventDurationInput = document.getElementById("eventDurationInput");
const timeMsg = document.getElementById("timeMsg");

const orgSpeakerForm = document.getElementById("orgSpeakerForm");
const orgSpeakerEventSelect = document.getElementById("orgSpeakerEventSelect");
const orgSpeakerName = document.getElementById("orgSpeakerName");
const orgSpeakerRole = document.getElementById("orgSpeakerRole");
const orgSpeakerStart = document.getElementById("orgSpeakerStart");
const orgSpeakerEnd = document.getElementById("orgSpeakerEnd");
const orgSpeakerBio = document.getElementById("orgSpeakerBio");
const orgSpeakerMsg = document.getElementById("orgSpeakerMsg");

const defaultEvents = [
  { title: "Spandan Cultural Night", type: "Fest", dateTime: "14 Dec, 6:00 PM to 9:00 PM", duration: "3 hours", venue: "Main Auditorium", description: "Music, dance, and a late-night food street for all students.", organiserEmail: "organiser@college.edu" },
  { title: "CodeClash 24h", type: "Hackathon", dateTime: "20 Dec, 9:00 AM to 6:00 PM", duration: "9 hours", venue: "Computer Lab 2", description: "Teams of up to four build something useful overnight.", organiserEmail: "organiser@college.edu" },
  { title: "Intro to Web Design", type: "Workshop", dateTime: "5 Jan, 11:00 AM to 2:00 PM", duration: "3 hours", venue: "Seminar Hall", description: "A hands-on session on HTML, CSS, and basic JavaScript.", organiserEmail: "organiser@college.edu" }
];

const defaultBookings = [
  { id: "EIQ-0021", event: "Spandan Cultural Night", type: "Fest", date: "14 Dec", ticketType: "Student Pass", qty: 1, total: 150, name: "Demo Student", email: "student@college.edu", status: "Booked" },
  { id: "EIQ-0042", event: "CodeClash 24h", type: "Hackathon", date: "20 Dec", ticketType: "Student", qty: 1, total: 100, name: "Sanjana", email: "sanjana@college.edu", status: "Booked" },
  { id: "EIQ-0089", event: "Intro to Web Design", type: "Workshop", date: "5 Jan", ticketType: "General", qty: 1, total: 250, name: "Pragnya", email: "pragnya@college.edu", status: "Booked" },
  { id: "EIQ-0104", event: "CodeClash 24h", type: "Hackathon", date: "20 Dec", ticketType: "Team of 4", qty: 1, total: 350, name: "Charitha", email: "charitha@college.edu", status: "Checked in" }
];

let currentOrganiserEmail = "";

function isOrganiser() {
  const savedUser = localStorage.getItem("eventiq_user_v2");
  if (!savedUser) {
    return false;
  }
  const userObj = JSON.parse(savedUser);
  if (userObj.role === "Event Organiser") {
    currentOrganiserEmail = userObj.email.toLowerCase();
    organiserSubtitle.innerText = "Welcome, " + userObj.name + " (" + userObj.email + ")";
    return true;
  }
  return false;
}

function getAllEvents() {
  const saved = localStorage.getItem("eventiq_events_v2");
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem("eventiq_events_v2", JSON.stringify(defaultEvents));
  return defaultEvents;
}

function getMyEvents() {
  const allEvents = getAllEvents();
  const mine = [];
  for (let i = 0; i < allEvents.length; i++) {
    const owner = (allEvents[i].organiserEmail || "organiser@college.edu").toLowerCase();
    if (owner === currentOrganiserEmail) {
      mine.push(allEvents[i]);
    }
  }
  return mine;
}

function getAllBookings() {
  const saved = localStorage.getItem("eventiq_bookings_v2");
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem("eventiq_bookings_v2", JSON.stringify(defaultBookings));
  return defaultBookings;
}

function getMyBookings() {
  const myEvents = getMyEvents();
  const allBookings = getAllBookings();
  const mine = [];

  for (let i = 0; i < allBookings.length; i++) {
    for (let j = 0; j < myEvents.length; j++) {
      if (allBookings[i].event === myEvents[j].title) {
        mine.push(allBookings[i]);
        break;
      }
    }
  }
  return mine;
}

function populateEventSelects() {
  const events = getMyEvents();
  timeEventSelect.innerHTML = "";
  orgSpeakerEventSelect.innerHTML = "";

  for (let i = 0; i < events.length; i++) {
    const opt1 = document.createElement("option");
    opt1.value = events[i].title;
    opt1.innerText = events[i].title;
    timeEventSelect.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = events[i].title;
    opt2.innerText = events[i].title;
    orgSpeakerEventSelect.appendChild(opt2);
  }
}

function updateStats(bookings) {
  eventsLiveCount.innerText = getMyEvents().length;

  let activeCount = 0;
  let checkedCount = 0;

  for (let i = 0; i < bookings.length; i++) {
    if (bookings[i].status !== "Cancelled") {
      activeCount = activeCount + 1;
      if (bookings[i].status === "Checked in") {
        checkedCount = checkedCount + 1;
      }
    }
  }

  regTotalCount.innerText = activeCount;
  if (activeCount === 0) {
    checkedPercent.innerText = "0%";
  } else {
    checkedPercent.innerText = Math.round((checkedCount / activeCount) * 100) + "%";
  }
}

function renderTable() {
  const allBookings = getAllBookings();
  const myBookings = getMyBookings();
  const query = studentSearch.value.trim().toLowerCase();

  updateStats(myBookings);
  regTableBody.innerHTML = "";

  for (let i = 0; i < myBookings.length; i++) {
    const b = myBookings[i];
    const matchesSearch =
      b.name.toLowerCase().includes(query) ||
      b.event.toLowerCase().includes(query) ||
      b.id.toLowerCase().includes(query);

    if (!matchesSearch) {
      continue;
    }

    const row = document.createElement("tr");

    const idCell = document.createElement("td");
    idCell.innerText = b.id;

    const nameCell = document.createElement("td");
    nameCell.innerText = b.name;

    const eventCell = document.createElement("td");
    eventCell.innerText = b.event;

    const ticketCell = document.createElement("td");
    ticketCell.innerText = b.ticketType;

    const statusCell = document.createElement("td");
    statusCell.innerText = b.status;

    const actionCell = document.createElement("td");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "small-btn";

    if (b.status === "Booked") {
      btn.innerText = "Check In";
      btn.addEventListener("click", function () {
        for (let j = 0; j < allBookings.length; j++) {
          if (allBookings[j].id === b.id) {
            allBookings[j].status = "Checked in";
          }
        }
        localStorage.setItem("eventiq_bookings_v2", JSON.stringify(allBookings));
        renderTable();
      });
    } else if (b.status === "Checked in") {
      btn.innerText = "Done";
      btn.disabled = true;
    } else {
      btn.innerText = "Cancelled";
      btn.disabled = true;
    }

    actionCell.appendChild(btn);

    row.appendChild(idCell);
    row.appendChild(nameCell);
    row.appendChild(eventCell);
    row.appendChild(ticketCell);
    row.appendChild(statusCell);
    row.appendChild(actionCell);
    regTableBody.appendChild(row);
  }
}

timeForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const chosenTitle = timeEventSelect.value;
  const newTimeRange = eventTimeRangeInput.value.trim();
  const hoursVal = eventDurationInput.value.trim();
  const durationLabel = hoursVal + " hours";

  const events = getAllEvents();
  for (let i = 0; i < events.length; i++) {
    if (events[i].title === chosenTitle) {
      const existingDate = String(events[i].dateTime || "").split(",")[0].trim() || "Upcoming";
      events[i].dateTime = existingDate + ", " + newTimeRange;
      events[i].duration = durationLabel;
      break;
    }
  }

  localStorage.setItem("eventiq_events_v2", JSON.stringify(events));
  timeMsg.innerText = "Updated " + chosenTitle + ": " + newTimeRange + " (" + durationLabel + ").";
  timeForm.reset();
});

const defaultSchedules = {
  "Spandan Cultural Night": {
    speakers: [
      { name: "Ritesh", role: "Cultural Secretary", startTime: "06:00 PM", endTime: "07:30 PM", bio: "Opens the evening showcase with the college music and dance group." },
      { name: "Jitesh", role: "Guest Performer", startTime: "08:00 PM", endTime: "09:00 PM", bio: "Leads the outdoor amphitheatre finale from 8:00 PM onwards." }
    ]
  },
  "CodeClash 24h": {
    speakers: [
      { name: "Karthik", role: "Software Mentor", startTime: "09:30 AM", endTime: "11:30 AM", bio: "Guides student teams on API design and project architecture." },
      { name: "Meera", role: "Jury Lead", startTime: "04:00 PM", endTime: "06:00 PM", bio: "Evaluates final demos on usability and real-world impact." }
    ]
  },
  "Intro to Web Design": {
    speakers: [
      { name: "Ananya", role: "Front-end Developer", startTime: "11:00 AM", endTime: "12:30 PM", bio: "Walks through basic webpage structure using clean HTML tags." },
      { name: "Vikram", role: "UI Designer", startTime: "12:30 PM", endTime: "02:00 PM", bio: "Shows how CSS turns plain pages into neat student-friendly layouts." }
    ]
  }
};

orgSpeakerForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const chosenTitle = orgSpeakerEventSelect.value;
  const nameVal = orgSpeakerName.value.trim();
  const roleVal = orgSpeakerRole.value.trim();
  const startVal = orgSpeakerStart.value.trim();
  const endVal = orgSpeakerEnd.value.trim();
  const bioVal = orgSpeakerBio.value.trim();

  let schedules = {};
  const savedSchedules = localStorage.getItem("eventiq_schedules_v4");
  if (savedSchedules) {
    schedules = JSON.parse(savedSchedules);
  }

  if (!schedules[chosenTitle]) {
    if (defaultSchedules[chosenTitle]) {
      const copied = [];
      const list = defaultSchedules[chosenTitle].speakers;
      for (let i = 0; i < list.length; i++) {
        copied.push(list[i]);
      }
      schedules[chosenTitle] = { speakers: copied };
    } else {
      schedules[chosenTitle] = { speakers: [] };
    }
  }

  schedules[chosenTitle].speakers.push({
    name: nameVal,
    role: roleVal,
    startTime: startVal,
    endTime: endVal,
    bio: bioVal
  });

  localStorage.setItem("eventiq_schedules_v4", JSON.stringify(schedules));
  orgSpeakerMsg.innerText = "Added speaker " + nameVal + " to " + chosenTitle + "!";
  orgSpeakerForm.reset();
});

logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("eventiq_user_v2");
  window.location.href = "login.html";
});

if (isOrganiser()) {
  organiserContent.style.display = "block";
  populateEventSelects();
  studentSearch.addEventListener("input", renderTable);
  renderTable();
} else {
  accessDeniedBox.style.display = "block";
}
