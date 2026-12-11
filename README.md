# EventIQ by AlphaX

EventIQ is a college event portal built by Team AlphaX at **IIIT Lucknow (IIITL)**. It was our first project for the **WDA** course, and the first time most of us built a full multi-page website from scratch.

Students can look up fests, hackathons, workshops and tech talks, book a ticket, and walk in with a QR pass. Organisers get their own side where they can create events, add speakers and sponsors, and check people in at the gate.

**Live site:** https://jiteshtoshniwal.github.io/EVENTIQBYALPHAX/

## Why we made it

Events on campus usually get announced in scattered WhatsApp groups and posters, and registration is done on paper or in separate forms. We wanted one place where students can find events and book tickets, and where organisers can handle the schedule, sponsors, registrations and entry without juggling tools.

## What you can do on it

**As a student / attendee**
- Browse the featured events and filter them by type (Fest, Hackathon, Workshop, Tech Talk) or search by keyword
- Sign up or log in
- Book a ticket (up to 5 per booking) and see an order summary before confirming
- See your tickets under **My Tickets**
- Show your QR pass and booking ID at the gate
- Check the speakers and timings on the schedule page
- Vote in the live poll and post questions for the speaker
- See which companies and clubs are sponsoring

**As an organiser**
- Sign up with the organiser role to get access to the organiser pages
- Create and publish a new event (name, type, date, time, duration, venue, about, optional speaker details)
- See the number of live events, registrations and the check-in percentage on the organiser dashboard
- View the table of student registrations
- Set the event time and duration, and add speakers with a description
- Add or remove Gold and Silver sponsors
- Start a new poll for the audience
- Check attendees in at the gate by entering their booking ID

## Ticket types

| Ticket | Price |
|---|---|
| Student | Rs. 100 |
| General | Rs. 250 |
| Team of 4 | Rs. 350 |

Payment is at the registration desk or by UPI on arrival. There is no online payment in the site.

## Pages

| Page | File | What it's for |
|---|---|---|
| Events (home) | `index.html` | Find an event, search and filter |
| Book | `booking.html` | Pick an event and ticket type and confirm the booking |
| Schedule | `schedule.html` | Speakers and timings (organisers can add speakers here) |
| Sponsors | `sponsors.html` | Gold and Silver sponsors and sponsorship contact |
| Polls & Q&A | `polls.html` | Live poll and questions for the speaker |
| My Tickets | `dashboard.html` | Upcoming and past tickets for a logged-in user |
| Organiser | `organiser.html` | Organiser dashboard and controls |
| Create Event | `create-event.html` | Form to publish a new event |
| Check-in | `checkin.html` | Attendee QR pass and staff gate check-in |
| Log in / Sign up | `login.html` | Account login and signup (student or organiser) |

Every page has its own `.html`, `.css` and `.js` file, for example `booking.html`, `booking.css` and `booking.js`.

## Built with

- HTML
- CSS
- JavaScript (no frameworks or libraries)
- Git and GitHub for working together as a team
- GitHub Pages for hosting
- VS Code

## What we learned

- Planning a site with many connected pages and keeping the navigation the same on all of them
- Handling forms and user input with JavaScript
- Showing different things to students and organisers
- Using Git and GitHub as a team, including fixing merge problems along the way
- Putting a project online with GitHub Pages
- This project showed us how much more we still have to learn, and it made us want to keep building.

## Things that aren't done yet

- There's no real backend or database, so data isn't saved permanently
- Login is only for demo purposes
- The QR pass is a placeholder, not a scannable code
- No online payment
- Could use a better mobile layout

## Future ideas

- A proper backend and database
- Real QR codes that can be scanned at the gate
- Online payment
- Email confirmation after booking

## Project info

- Institute: Indian Institute of Information Technology Lucknow (IIITL)
- Course: WDA (Web design & Application Development)
- Faculty: (Prof. Prashant singh )
- Semester: Sem I

## Team

Team AlphaX
- Charitha
- Pragnya Shree
- Sanjana
- Ritik Pathak
- Ritesh Balu Gaikwad
- Arnav Kumar
- Naman Jain
- Posa Durjay Venkat
- Ashrith Billa
- Jitesh Toshniwal
