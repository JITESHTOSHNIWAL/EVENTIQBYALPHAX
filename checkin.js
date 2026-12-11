// Gate Check-in: Organisers enter a Booking ID to verify; Students view their own QR pass
const attendeePassCard = document.getElementById("attendeePassCard");
const staffLockedBox = document.getElementById("staffLockedBox");
const staffVerifyBox = document.getElementById("staffVerifyBox");
const verifyBtn = document.getElementById("verifyBtn");
const bookingIdInput = document.getElementById("bookingIdInput");
const scanResult = document.getElementById("scanResult");

const passEvent = document.getElementById("passEvent");
const passHolder = document.getElementById("passHolder");
const qrCodeLabel = document.getElementById("qrCodeLabel");
const passIdText = document.getElementById("passIdText");
const passStatus = document.getElementById("passStatus");

const defaultBookings = [
  { id: "EIQ-0021", event: "Spandan Cultural Night", type: "Fest", date: "14 Dec", ticketType: "Student Pass", qty: 1, total: 150, name: "Demo Student", email: "student@college.edu", status: "Booked" },
  { id: "EIQ-0042", event: "CodeClash 24h", type: "Hackathon", date: "20 Dec", ticketType: "Student", qty: 1, total: 100, name: "Sanjana", email: "sanjana@college.edu", status: "Booked" },
  { id: "EIQ-0089", event: "Intro to Web Design", type: "Workshop", date: "5 Jan", ticketType: "General", qty: 1, total: 250, name: "Pragnya", email: "pragnya@college.edu", status: "Booked" },
  { id: "EIQ-0104", event: "CodeClash 24h", type: "Hackathon", date: "20 Dec", ticketType: "Team of 4", qty: 1, total: 350, name: "Charitha", email: "charitha@college.edu", status: "Checked in" }
];

function isOrganiser() {
  const savedUser = localStorage.getItem("eventiq_user_v2");
  if (!savedUser) {
    return false;
  }
  const userObj = JSON.parse(savedUser);
  return userObj.role === "Event Organiser";
}

function getBookings() {
  const saved = localStorage.getItem("eventiq_bookings_v2");
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem("eventiq_bookings_v2", JSON.stringify(defaultBookings));
  return defaultBookings;
}

function showPass(booking) {
  attendeePassCard.style.display = "block";
  passEvent.innerText = booking.event;
  passHolder.innerText = "Holder: " + booking.name;
  qrCodeLabel.innerText = booking.id;
  passIdText.innerText = booking.id;

  if (booking.status === "Checked in") {
    passStatus.innerText = "Checked In";
    passStatus.className = "badge-checked";
  } else if (booking.status === "Cancelled") {
    passStatus.innerText = "Cancelled";
    passStatus.className = "badge-cancelled";
  } else {
    passStatus.innerText = "Not Checked In";
    passStatus.className = "badge-pending";
  }
}

const params = new URLSearchParams(window.location.search);
const idFromUrl = params.get("id");
const initialBookings = getBookings();

if (isOrganiser()) {
  // Organiser mode: only show Gate Verification input until they verify a Booking ID
  staffVerifyBox.style.display = "block";
  if (idFromUrl) {
    bookingIdInput.value = idFromUrl.toUpperCase();
  }
} else {
  // Student / visitor mode: only show their requested pass (?id=...)
  staffLockedBox.style.display = "block";
  if (idFromUrl) {
    for (let i = 0; i < initialBookings.length; i++) {
      if (initialBookings[i].id.toUpperCase() === idFromUrl.toUpperCase()) {
        showPass(initialBookings[i]);
        break;
      }
    }
  }
}

verifyBtn.addEventListener("click", function () {
  const enteredId = bookingIdInput.value.trim().toUpperCase();

  if (enteredId === "") {
    scanResult.style.color = "red";
    scanResult.innerText = "Please enter a Booking ID first.";
    attendeePassCard.style.display = "none";
    return;
  }

  const bookings = getBookings();
  let foundIndex = -1;

  for (let i = 0; i < bookings.length; i++) {
    if (bookings[i].id.toUpperCase() === enteredId) {
      foundIndex = i;
      break;
    }
  }

  if (foundIndex === -1) {
    scanResult.style.color = "red";
    scanResult.innerText = "Invalid Booking ID: " + enteredId + " was not found.";
    attendeePassCard.style.display = "none";
    return;
  }

  const ticket = bookings[foundIndex];
  showPass(ticket);

  if (ticket.status === "Cancelled") {
    scanResult.style.color = "red";
    scanResult.innerText = "Pass " + ticket.id + " is cancelled and cannot enter.";
  } else if (ticket.status === "Checked in") {
    scanResult.style.color = "#b45309";
    scanResult.innerText = "Already checked in: " + ticket.id + " (" + ticket.name + ").";
  } else {
    ticket.status = "Checked in";
    localStorage.setItem("eventiq_bookings_v2", JSON.stringify(bookings));
    showPass(ticket);
    scanResult.style.color = "green";
    scanResult.innerText = "Success! Pass " + ticket.id + " (" + ticket.name + ") is valid and checked in.";
  }
});
