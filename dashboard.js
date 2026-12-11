// My Tickets page: show only the logged-in user's tickets
const ticketsContainer = document.getElementById("ticketsContainer");
const welcomeUser = document.getElementById("welcomeUser");
const logoutBtn = document.getElementById("logoutBtn");
const noTicketsBox = document.getElementById("noTicketsBox");
const noTicketsMsg = document.getElementById("noTicketsMsg");
const noTicketsAction = document.getElementById("noTicketsAction");

const defaultBookings = [
  { id: "EIQ-0021", event: "Spandan Cultural Night", type: "Fest", date: "14 Dec", ticketType: "Student Pass", qty: 1, total: 150, name: "Demo Student", email: "student@college.edu", status: "Booked" },
  { id: "EIQ-0042", event: "CodeClash 24h", type: "Hackathon", date: "20 Dec", ticketType: "Student", qty: 1, total: 100, name: "Sanjana", email: "sanjana@college.edu", status: "Booked" },
  { id: "EIQ-0089", event: "Intro to Web Design", type: "Workshop", date: "5 Jan", ticketType: "General", qty: 1, total: 250, name: "Pragnya", email: "pragnya@college.edu", status: "Booked" },
  { id: "EIQ-0104", event: "CodeClash 24h", type: "Hackathon", date: "20 Dec", ticketType: "Team of 4", qty: 1, total: 350, name: "Charitha", email: "charitha@college.edu", status: "Checked in" }
];

let currentUser = null;
const savedUser = localStorage.getItem("eventiq_user_v2");
if (savedUser) {
  currentUser = JSON.parse(savedUser);
  welcomeUser.innerText = "Logged in as " + currentUser.name + " (" + currentUser.email + ")";
  logoutBtn.style.display = "inline-block";
}

logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("eventiq_user_v2");
  window.location.href = "login.html";
});

function getBookings() {
  const saved = localStorage.getItem("eventiq_bookings_v2");
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem("eventiq_bookings_v2", JSON.stringify(defaultBookings));
  return defaultBookings;
}

function renderTickets() {
  ticketsContainer.innerHTML = "";

  // If nobody is logged in, ask them to log in first
  if (!currentUser) {
    noTicketsBox.style.display = "block";
    noTicketsMsg.innerText = "Please log in to view your personal tickets.";
    noTicketsAction.href = "login.html";
    noTicketsAction.innerText = "Log in";
    return;
  }

  // Organisers do not need tickets
  if (currentUser.role === "Event Organiser") {
    noTicketsBox.style.display = "block";
    noTicketsMsg.innerText = "You are an organiser and don't need a ticket.";
    noTicketsAction.href = "organiser.html";
    noTicketsAction.innerText = "Go to Organiser Dashboard";
    return;
  }

  const allBookings = getBookings();
  const myBookings = [];
  const userEmail = currentUser.email.toLowerCase();

  for (let i = 0; i < allBookings.length; i++) {
    if (allBookings[i].email && allBookings[i].email.toLowerCase() === userEmail) {
      myBookings.push(allBookings[i]);
    }
  }

  if (myBookings.length === 0) {
    noTicketsBox.style.display = "block";
    noTicketsMsg.innerText = "You have not booked any tickets with " + currentUser.email + " yet.";
    noTicketsAction.href = "index.html";
    noTicketsAction.innerText = "Browse Events";
    return;
  }

  noTicketsBox.style.display = "none";

  for (let i = 0; i < myBookings.length; i++) {
    const ticket = myBookings[i];

    const card = document.createElement("div");
    card.className = "box col";
    if (ticket.status === "Cancelled") {
      card.style.opacity = "0.55";
    }

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.innerText = ticket.type;

    const statusBadge = document.createElement("span");
    if (ticket.status === "Checked in") {
      statusBadge.className = "status-badge status-checked";
    } else if (ticket.status === "Cancelled") {
      statusBadge.className = "status-badge status-cancelled";
    } else {
      statusBadge.className = "status-badge status-booked";
    }
    statusBadge.innerText = ticket.status;

    const h3 = document.createElement("h3");
    h3.style.marginTop = "10px";
    h3.innerText = ticket.event;

    const meta = document.createElement("p");
    meta.className = "meta";
    meta.innerText = ticket.date + " - " + ticket.ticketType + " (x" + ticket.qty + ") | ID: " + ticket.id;

    card.appendChild(tag);
    card.appendChild(statusBadge);
    card.appendChild(h3);
    card.appendChild(meta);

    if (ticket.status !== "Cancelled") {
      const qrLink = document.createElement("a");
      qrLink.className = "btn";
      qrLink.href = "checkin.html?id=" + ticket.id;
      qrLink.innerText = "Open QR Pass";
      card.appendChild(qrLink);
    }

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "btn cancel-btn";

    if (ticket.status === "Cancelled") {
      cancelBtn.innerText = "Cancelled";
      cancelBtn.disabled = true;
    } else {
      cancelBtn.innerText = "Cancel Ticket";
      cancelBtn.addEventListener("click", function () {
        const confirmed = confirm("Are you sure you want to cancel ticket " + ticket.id + "?");
        if (confirmed) {
          for (let j = 0; j < allBookings.length; j++) {
            if (allBookings[j].id === ticket.id) {
              allBookings[j].status = "Cancelled";
            }
          }
          localStorage.setItem("eventiq_bookings_v2", JSON.stringify(allBookings));
          renderTickets();
        }
      });
    }

    card.appendChild(cancelBtn);
    ticketsContainer.appendChild(card);
  }
}

renderTickets();
