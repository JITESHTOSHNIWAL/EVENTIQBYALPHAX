// Speakers and Schedule: show all upcoming events; only an event's owner Organiser can add/remove its speakers
const eventSelect = document.getElementById("eventSelect");
const allSchedulesContainer = document.getElementById("allSchedulesContainer");

const organiserScheduleBox = document.getElementById("organiserScheduleBox");
const addSpeakerForm = document.getElementById("addSpeakerForm");
const speakerEventSelect = document.getElementById("speakerEventSelect");
const spNameInput = document.getElementById("spNameInput");
const spRoleInput = document.getElementById("spRoleInput");
const spStartInput = document.getElementById("spStartInput");
const spEndInput = document.getElementById("spEndInput");
const spBioInput = document.getElementById("spBioInput");
const speakerMsg = document.getElementById("speakerMsg");

const defaultEvents = [
  { title: "Spandan Cultural Night", type: "Fest", dateTime: "14 Dec, 6:00 PM to 9:00 PM", duration: "3 hours", venue: "Main Auditorium", description: "Music, dance, and a late-night food street for all students.", organiserEmail: "organiser@college.edu" },
  { title: "CodeClash 24h", type: "Hackathon", dateTime: "20 Dec, 9:00 AM to 6:00 PM", duration: "9 hours", venue: "Computer Lab 2", description: "Teams of up to four build something useful overnight.", organiserEmail: "organiser@college.edu" },
  { title: "Intro to Web Design", type: "Workshop", dateTime: "5 Jan, 11:00 AM to 2:00 PM", duration: "3 hours", venue: "Seminar Hall", description: "A hands-on session on HTML, CSS, and basic JavaScript.", organiserEmail: "organiser@college.edu" }
];

const defaultSchedules = {
  "Spandan Cultural Night": {
    speakers: [
      {
        name: "Ritesh",
        role: "Cultural Secretary",
        startTime: "06:00 PM",
        endTime: "07:30 PM",
        bio: "Opens the evening showcase with the college music and dance group."
      },
      {
        name: "Jitesh",
        role: "Guest Performer",
        startTime: "08:00 PM",
        endTime: "09:00 PM",
        bio: "Leads the outdoor amphitheatre finale from 8:00 PM onwards."
      }
    ]
  },
  "CodeClash 24h": {
    speakers: [
      {
        name: "Karthik",
        role: "Software Mentor",
        startTime: "09:30 AM",
        endTime: "11:30 AM",
        bio: "Guides student teams on API design and project architecture."
      },
      {
        name: "Meera",
        role: "Jury Lead",
        startTime: "04:00 PM",
        endTime: "06:00 PM",
        bio: "Evaluates final demos on usability and real-world impact."
      }
    ]
  },
  "Intro to Web Design": {
    speakers: [
      {
        name: "Ananya",
        role: "Front-end Developer",
        startTime: "11:00 AM",
        endTime: "12:30 PM",
        bio: "Walks through basic webpage structure using clean HTML tags."
      },
      {
        name: "Vikram",
        role: "UI Designer",
        startTime: "12:30 PM",
        endTime: "02:00 PM",
        bio: "Shows how CSS turns plain pages into neat student-friendly layouts."
      }
    ]
  }
};

let currentUserEmail = "";

function isOrganiser() {
  const savedUser = localStorage.getItem("eventiq_user_v2");
  if (!savedUser) {
    return false;
  }
  const userObj = JSON.parse(savedUser);
  if (userObj.role === "Event Organiser") {
    currentUserEmail = userObj.email.toLowerCase();
    return true;
  }
  return false;
}

function isMyEvent(eventObj) {
  if (!isOrganiser()) {
    return false;
  }
  const owner = (eventObj.organiserEmail || "organiser@college.edu").toLowerCase();
  return owner === currentUserEmail;
}

function isPastEvent(eventObj) {
  const datePart = String(eventObj.dateTime || "").split(",")[0].trim();
  if (datePart.length === 10 && datePart[4] === "-" && datePart[7] === "-") {
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm = today.getMonth() + 1;
    let dd = today.getDate();
    if (mm < 10) {
      mm = "0" + mm;
    }
    if (dd < 10) {
      dd = "0" + dd;
    }
    const todayStr = yyyy + "-" + mm + "-" + dd;
    return datePart < todayStr;
  }
  return false;
}

function getUpcomingEvents() {
  let allEvents = defaultEvents;
  const saved = localStorage.getItem("eventiq_events_v2");
  if (saved) {
    allEvents = JSON.parse(saved);
  }

  const upcoming = [];
  for (let i = 0; i < allEvents.length; i++) {
    if (!isPastEvent(allEvents[i])) {
      upcoming.push(allEvents[i]);
    }
  }
  return upcoming;
}

function getSchedules() {
  const saved = localStorage.getItem("eventiq_schedules_v4");
  if (saved) {
    const parsed = JSON.parse(saved);
    if (!parsed["Spandan Cultural Night"]) {
      parsed["Spandan Cultural Night"] = defaultSchedules["Spandan Cultural Night"];
    }
    if (!parsed["CodeClash 24h"]) {
      parsed["CodeClash 24h"] = defaultSchedules["CodeClash 24h"];
    }
    if (!parsed["Intro to Web Design"]) {
      parsed["Intro to Web Design"] = defaultSchedules["Intro to Web Design"];
    }
    return parsed;
  }
  return defaultSchedules;
}

function getEventSpeakers(eventObj, allSchedules) {
  if (allSchedules[eventObj.title] && allSchedules[eventObj.title].speakers) {
    return allSchedules[eventObj.title].speakers;
  }

  const parts = String(eventObj.dateTime || "").split(",");
  let timeLabel = "TBA";
  if (parts[1]) {
    timeLabel = parts[1].trim();
  }

  return [
    {
      name: "Ritesh",
      role: "Event Host",
      startTime: timeLabel,
      endTime: "End of Session",
      bio: eventObj.description
    }
  ];
}

function populateDropdowns() {
  const events = getUpcomingEvents();

  eventSelect.innerHTML = "";
  const allOpt = document.createElement("option");
  allOpt.value = "All";
  allOpt.innerText = "All Upcoming Events (" + events.length + ")";
  eventSelect.appendChild(allOpt);

  speakerEventSelect.innerHTML = "";
  let myEventsCount = 0;

  for (let i = 0; i < events.length; i++) {
    const opt1 = document.createElement("option");
    opt1.value = events[i].title;
    opt1.innerText = events[i].title + " (" + events[i].dateTime + ")";
    eventSelect.appendChild(opt1);

    // Only add this Organiser's OWN events to the Add Speaker dropdown
    if (isMyEvent(events[i])) {
      myEventsCount = myEventsCount + 1;
      const opt2 = document.createElement("option");
      opt2.value = events[i].title;
      opt2.innerText = events[i].title;
      speakerEventSelect.appendChild(opt2);
    }
  }

  if (isOrganiser()) {
    if (myEventsCount > 0) {
      organiserScheduleBox.style.display = "block";
    } else {
      organiserScheduleBox.style.display = "none";
    }
  }

  const params = new URLSearchParams(window.location.search);
  const eventFromUrl = params.get("event");
  if (eventFromUrl) {
    for (let i = 0; i < events.length; i++) {
      if (events[i].title === eventFromUrl) {
        eventSelect.value = eventFromUrl;
      }
    }
  }
}

function renderAllSchedules() {
  const events = getUpcomingEvents();
  const allSchedules = getSchedules();
  const filterVal = eventSelect.value;

  allSchedulesContainer.innerHTML = "";

  const visibleEvents = [];
  for (let i = 0; i < events.length; i++) {
    if (filterVal === "All" || events[i].title === filterVal) {
      visibleEvents.push(events[i]);
    }
  }

  if (visibleEvents.length === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.className = "box";
    emptyBox.innerText = "No upcoming events found.";
    allSchedulesContainer.appendChild(emptyBox);
    return;
  }

  for (let e = 0; e < visibleEvents.length; e++) {
    const ev = visibleEvents[e];
    const speakers = getEventSpeakers(ev, allSchedules);
    const canEditThisEvent = isMyEvent(ev);

    const card = document.createElement("div");
    card.className = "box";

    // Event Header
    const header = document.createElement("div");
    header.className = "event-schedule-header";

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.innerText = ev.type;

    const h2 = document.createElement("h2");
    h2.innerText = ev.title;

    const meta = document.createElement("p");
    meta.className = "event-meta";
    let durationText = "";
    if (ev.duration) {
      durationText = " | Duration: " + ev.duration;
    }
    meta.innerText = "Event Time: " + ev.dateTime + durationText + " | Venue: " + ev.venue;

    header.appendChild(tag);
    header.appendChild(h2);
    header.appendChild(meta);
    card.appendChild(header);

    // Speakers List
    const spHeading = document.createElement("h3");
    spHeading.className = "sub-heading";
    spHeading.innerText = "Speakers";
    card.appendChild(spHeading);

    const spRow = document.createElement("div");
    spRow.className = "two-columns";

    for (let s = 0; s < speakers.length; s++) {
      const sp = speakers[s];
      const spBox = document.createElement("div");
      spBox.className = "box col speaker-box";

      const spName = document.createElement("h4");
      spName.innerText = sp.name;

      const spRole = document.createElement("p");
      spRole.className = "role";
      spRole.innerText = sp.role;

      const spTime = document.createElement("p");
      spTime.className = "speaker-time";
      spTime.innerText = "Time: " + (sp.startTime || "TBA") + " - " + (sp.endTime || "TBA");

      const spBio = document.createElement("p");
      spBio.innerText = sp.bio;

      spBox.appendChild(spName);
      spBox.appendChild(spRole);
      spBox.appendChild(spTime);
      spBox.appendChild(spBio);

      // Only the event's owner Organiser gets Remove Speaker access
      if (canEditThisEvent) {
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "remove-btn";
        removeBtn.innerText = "Remove Speaker";
        removeBtn.addEventListener("click", function () {
          const updatedList = [];
          for (let k = 0; k < speakers.length; k++) {
            if (k !== s) {
              updatedList.push(speakers[k]);
            }
          }
          allSchedules[ev.title] = { speakers: updatedList };
          localStorage.setItem("eventiq_schedules_v4", JSON.stringify(allSchedules));
          speakerMsg.innerText = "Removed " + sp.name + " from " + ev.title + ".";
          renderAllSchedules();
        });
        spBox.appendChild(removeBtn);
      }

      spRow.appendChild(spBox);
    }

    if (speakers.length === 0) {
      const noSp = document.createElement("p");
      noSp.className = "event-meta";
      noSp.innerText = "No speakers added for this event yet.";
      spRow.appendChild(noSp);
    }

    card.appendChild(spRow);
    allSchedulesContainer.appendChild(card);
  }
}

addSpeakerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const chosenTitle = speakerEventSelect.value;
  const nameVal = spNameInput.value.trim();
  const roleVal = spRoleInput.value.trim();
  const startVal = spStartInput.value.trim();
  const endVal = spEndInput.value.trim();
  const bioVal = spBioInput.value.trim();

  const events = getUpcomingEvents();
  let targetEvent = null;
  for (let i = 0; i < events.length; i++) {
    if (events[i].title === chosenTitle && isMyEvent(events[i])) {
      targetEvent = events[i];
      break;
    }
  }
  if (!targetEvent) {
    return;
  }

  const allSchedules = getSchedules();
  const oldSpeakers = getEventSpeakers(targetEvent, allSchedules);
  const updatedSpeakers = [];
  for (let i = 0; i < oldSpeakers.length; i++) {
    updatedSpeakers.push(oldSpeakers[i]);
  }

  updatedSpeakers.push({
    name: nameVal,
    role: roleVal,
    startTime: startVal,
    endTime: endVal,
    bio: bioVal
  });

  allSchedules[targetEvent.title] = { speakers: updatedSpeakers };
  localStorage.setItem("eventiq_schedules_v4", JSON.stringify(allSchedules));

  speakerMsg.innerText = "Added speaker " + nameVal + " to " + targetEvent.title + "!";
  addSpeakerForm.reset();
  renderAllSchedules();
});

eventSelect.addEventListener("change", function () {
  speakerMsg.innerText = "";
  renderAllSchedules();
});

populateDropdowns();
renderAllSchedules();
