// Calculate ticket price live, enforce max 5 tickets, and save booking
const organiserNotice = document.getElementById("organiserNotice");
const bookingWrapper = document.getElementById("bookingWrapper");
const eventSelect = document.getElementById("eventSelect");
const eventSubtitle = document.getElementById("eventSubtitle");
const summaryEvent = document.getElementById("summaryEvent");
const ticketRadios = document.querySelectorAll('input[name="ticket"]');
const qtyInput = document.getElementById("qty");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const summaryText = document.getElementById("summaryText");
const totalPrice = document.getElementById("totalPrice");
const bookingForm = document.getElementById("bookingForm");
const confirmMessage = document.getElementById("confirmMessage");
const confirmText = document.getElementById("confirmText");

const defaultEvents = [
  { title: "Spandan Cultural Night", type: "Fest", dateTime: "14 Dec, 6:00 PM", venue: "Main Auditorium" },
  { title: "CodeClash 24h", type: "Hackathon", dateTime: "20 Dec, 9:00 AM", venue: "Computer Lab 2" },
  { title: "Intro to Web Design", type: "Workshop", dateTime: "5 Jan, 11:00 AM", venue: "Seminar Hall" }
];

function getEvents() {
  const saved = localStorage.getItem("eventiq_events_v2");
  if (saved) {
    return JSON.parse(saved);
  }
  return defaultEvents;
}

const events = getEvents();

// Fill event dropdown
for (let i = 0; i < events.length; i++) {
  const option = document.createElement("option");
  option.value = events[i].title;
  option.innerText = events[i].title;
  eventSelect.appendChild(option);
}

// Check if an event name came from index.html (?event=...)
const params = new URLSearchParams(window.location.search);
const eventFromUrl = params.get("event");
let foundUrlEvent = false;
if (eventFromUrl) {
  for (let i = 0; i < events.length; i++) {
    if (events[i].title === eventFromUrl) {
      foundUrlEvent = true;
    }
  }
}

if (foundUrlEvent) {
  eventSelect.value = eventFromUrl;
} else if (events.length > 0) {
  eventSelect.value = events[0].title;
}

// Auto-fill logged-in user, or block Organisers from booking tickets
const savedUser = localStorage.getItem("eventiq_user_v2");
if (savedUser) {
  const userObj = JSON.parse(savedUser);
  if (userObj.role === "Event Organiser") {
    bookingWrapper.style.display = "none";
    organiserNotice.style.display = "block";
    eventSubtitle.innerText = "Organisers already have full access to all events.";
  } else {
    fullNameInput.value = userObj.name;
    emailInput.value = userObj.email;
  }
}

function updateEventInfo() {
  const chosenTitle = eventSelect.value;
  summaryEvent.innerText = chosenTitle;

  for (let i = 0; i < events.length; i++) {
    if (events[i].title === chosenTitle) {
      eventSubtitle.innerText = events[i].title + " - " + events[i].dateTime + ", " + events[i].venue;
    }
  }
}

function getSelectedTicket() {
  let selectedPrice = 100;
  let selectedName = "Student Ticket";

  for (let i = 0; i < ticketRadios.length; i++) {
    if (ticketRadios[i].checked) {
      selectedPrice = Number(ticketRadios[i].value);
      selectedName = ticketRadios[i].getAttribute("data-name");
    }
  }
  return { price: selectedPrice, name: selectedName };
}

function updateSummary() {
  const ticket = getSelectedTicket();

  let quantity = Number(qtyInput.value);
  if (quantity < 1 || isNaN(quantity)) {
    quantity = 1;
    qtyInput.value = 1;
  }
  if (quantity > 5) {
    quantity = 5;
    qtyInput.value = 5;
  }

  summaryText.innerText = quantity + " x " + ticket.name;
  totalPrice.innerText = ticket.price * quantity;
}

eventSelect.addEventListener("change", updateEventInfo);
for (let i = 0; i < ticketRadios.length; i++) {
  ticketRadios[i].addEventListener("change", updateSummary);
}
qtyInput.addEventListener("input", updateSummary);

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const ticket = getSelectedTicket();

  let quantity = Number(qtyInput.value);
  if (quantity < 1 || isNaN(quantity)) quantity = 1;
  if (quantity > 5) quantity = 5;

  const chosenTitle = eventSelect.value;
  let chosenType = "Event";
  let chosenDate = "Upcoming";
  for (let i = 0; i < events.length; i++) {
    if (events[i].title === chosenTitle) {
      chosenType = events[i].type;
      chosenDate = events[i].dateTime;
    }
  }

  let bookings = [
    { id: "EIQ-0021", event: "Spandan Cultural Night", type: "Fest", date: "14 Dec", ticketType: "Student Pass", qty: 1, total: 150, name: "Demo Student", email: "student@college.edu", status: "Booked" },
    { id: "EIQ-0042", event: "CodeClash 24h", type: "Hackathon", date: "20 Dec", ticketType: "Student", qty: 1, total: 100, name: "Sanjana", email: "sanjana@college.edu", status: "Booked" },
    { id: "EIQ-0089", event: "Intro to Web Design", type: "Workshop", date: "5 Jan", ticketType: "General", qty: 1, total: 250, name: "Pragnya", email: "pragnya@college.edu", status: "Booked" },
    { id: "EIQ-0104", event: "CodeClash 24h", type: "Hackathon", date: "20 Dec", ticketType: "Team of 4", qty: 1, total: 350, name: "Charitha", email: "charitha@college.edu", status: "Checked in" }
  ];
  const savedBookings = localStorage.getItem("eventiq_bookings_v2");
  if (savedBookings) {
    bookings = JSON.parse(savedBookings);
  }

  const bookingId = "EIQ-" + Math.floor(1000 + Math.random() * 9000);
  const newBooking = {
    id: bookingId,
    event: chosenTitle,
    type: chosenType,
    date: chosenDate,
    ticketType: ticket.name,
    qty: quantity,
    total: ticket.price * quantity,
    name: fullNameInput.value.trim(),
    email: emailInput.value.trim(),
    status: "Booked"
  };

  bookings.unshift(newBooking);
  localStorage.setItem("eventiq_bookings_v2", JSON.stringify(bookings));

  confirmMessage.style.display = "block";
  confirmText.innerText =
    "Booking confirmed for " + newBooking.name + "! Your Booking ID is " + bookingId + ".";
});

updateEventInfo();
updateSummary();
