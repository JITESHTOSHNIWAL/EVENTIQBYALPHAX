// Home page: load events from localStorage and filter by search or type
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const searchBtn = document.getElementById("searchBtn");
const eventGrid = document.getElementById("eventGrid");
const noEventsMsg = document.getElementById("noEventsMsg");

const defaultEvents = [
  {
    title: "Spandan Cultural Night",
    type: "Fest",
    dateTime: "14 Dec, 6:00 PM",
    venue: "Main Auditorium",
    description: "Music, dance, and a late-night food street for all students."
  },
  {
    title: "CodeClash 24h",
    type: "Hackathon",
    dateTime: "20 Dec, 9:00 AM",
    venue: "Computer Lab 2",
    description: "Teams of up to four build something useful overnight."
  },
  {
    title: "Intro to Web Design",
    type: "Workshop",
    dateTime: "5 Jan, 11:00 AM",
    venue: "Seminar Hall",
    description: "A hands-on session on HTML, CSS, and basic JavaScript."
  }
];

function getEvents() {
  const saved = localStorage.getItem("eventiq_events_v2");
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem("eventiq_events_v2", JSON.stringify(defaultEvents));
  return defaultEvents;
}

function showEvents() {
  const events = getEvents();
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedType = typeFilter.value;

  eventGrid.innerHTML = "";
  let visibleCount = 0;

  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    const matchesText =
      ev.title.toLowerCase().includes(searchText) ||
      ev.venue.toLowerCase().includes(searchText);
    const matchesType = selectedType === "All" || ev.type === selectedType;

    if (matchesText && matchesType) {
      visibleCount = visibleCount + 1;

      const card = document.createElement("div");
      card.className = "box event-card";

      const topDiv = document.createElement("div");

      const tag = document.createElement("span");
      tag.className = "tag";
      tag.innerText = ev.type;

      const h3 = document.createElement("h3");
      h3.innerText = ev.title;

      const meta = document.createElement("p");
      meta.className = "meta";
      meta.innerText = ev.dateTime + " - " + ev.venue;

      const desc = document.createElement("p");
      desc.innerText = ev.description;

      topDiv.appendChild(tag);
      topDiv.appendChild(h3);
      topDiv.appendChild(meta);
      topDiv.appendChild(desc);

      const link = document.createElement("a");
      link.className = "btn";
      link.href = "booking.html?event=" + encodeURIComponent(ev.title);
      link.innerText = "Book a Ticket";

      card.appendChild(topDiv);
      card.appendChild(link);
      eventGrid.appendChild(card);
    }
  }

  if (visibleCount === 0) {
    noEventsMsg.style.display = "block";
  } else {
    noEventsMsg.style.display = "none";
  }
}

searchBtn.addEventListener("click", showEvents);
searchInput.addEventListener("input", showEvents);
typeFilter.addEventListener("change", showEvents);

showEvents();
