// Create Event: restricted to logged-in Event Organisers; saves event, duration, and speaker details
const accessDeniedBox = document.getElementById("accessDeniedBox");
const createEventContent = document.getElementById("createEventContent");
const createEventForm = document.getElementById("createEventForm");
const previewBox = document.getElementById("previewBox");
const previewDetails = document.getElementById("previewDetails");
const previewAbout = document.getElementById("previewAbout");

function isOrganiser() {
  const savedUser = localStorage.getItem("eventiq_user_v2");
  if (!savedUser) {
    return false;
  }
  const userObj = JSON.parse(savedUser);
  return userObj.role === "Event Organiser";
}

if (isOrganiser()) {
  createEventContent.style.display = "block";
} else {
  accessDeniedBox.style.display = "block";
}

createEventForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = document.getElementById("title").value.trim();
  const type = document.getElementById("type").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value.trim();
  const duration = document.getElementById("duration").value.trim();
  const venue = document.getElementById("venue").value.trim();
  const speakerName = document.getElementById("speakerName").value.trim() || "Ritesh";
  const speakerRole = document.getElementById("speakerRole").value.trim() || "Event Host";
  const speakerStart = document.getElementById("speakerStart").value.trim() || time;
  const speakerEnd = document.getElementById("speakerEnd").value.trim() || "End of Session";
  const speakerBio = document.getElementById("speakerBio").value.trim();
  const about = document.getElementById("about").value.trim();

  let events = [];
  const saved = localStorage.getItem("eventiq_events_v2");
  if (saved) {
    events = JSON.parse(saved);
  } else {
    events = [
      {
        title: "Spandan Cultural Night",
        type: "Fest",
        dateTime: "14 Dec, 6:00 PM to 9:00 PM",
        duration: "3 hours",
        venue: "Main Auditorium",
        description: "Music, dance, and a late-night food street for all students."
      },
      {
        title: "CodeClash 24h",
        type: "Hackathon",
        dateTime: "20 Dec, 9:00 AM to 6:00 PM",
        duration: "9 hours",
        venue: "Computer Lab 2",
        description: "Teams of up to four build something useful overnight."
      },
      {
        title: "Intro to Web Design",
        type: "Workshop",
        dateTime: "5 Jan, 11:00 AM to 2:00 PM",
        duration: "3 hours",
        venue: "Seminar Hall",
        description: "A hands-on session on HTML, CSS, and basic JavaScript."
      }
    ];
  }

  const savedUser = localStorage.getItem("eventiq_user_v2");
  let organiserEmail = "organiser@college.edu";
  if (savedUser) {
    organiserEmail = JSON.parse(savedUser).email.toLowerCase();
  }

  const newEvent = {
    title: title,
    type: type,
    dateTime: date + ", " + time,
    duration: duration,
    venue: venue,
    description: about,
    organiserEmail: organiserEmail
  };

  events.unshift(newEvent);
  localStorage.setItem("eventiq_events_v2", JSON.stringify(events));

  let schedules = {};
  const savedSchedules = localStorage.getItem("eventiq_schedules_v4");
  if (savedSchedules) {
    schedules = JSON.parse(savedSchedules);
  }

  schedules[title] = {
    speakers: [
      {
        name: speakerName,
        role: speakerRole,
        startTime: speakerStart,
        endTime: speakerEnd,
        bio: speakerBio || about
      }
    ]
  };
  localStorage.setItem("eventiq_schedules_v4", JSON.stringify(schedules));

  previewBox.style.display = "block";
  previewDetails.innerText = title + " (" + type + ") on " + date + ", " + time + " (" + duration + ") at " + venue + ".";
  previewAbout.innerText = about;

  createEventForm.reset();
});
