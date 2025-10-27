README.md for Event Listing App

# Event Listing App

A full-stack web application that allows users to browse upcoming events, view details, and book tickets. Built with React, Node.js, and MySQL.

---

## **Features**

- Event List Page
  - Displays all events with title, date, location, and thumbnail image.
- Event Detail Page
  - Shows full event details including description, date, location, tickets available, and full-size image.
- Booking Flow
  - “Book Ticket” button decreases available tickets by 1.
  - Stores booked events locally using `localStorage`.
- My Bookings Page
  - Displays all booked events with title and date.
  - Persist bookings across page reloads.
  - Error handling for API requests.

---

## **Project Structure**

### Backend (Node.js + Express + MySQL)
- `server.js` – main server file
- `routes/` – defines API routes (`/api/events/list`, `/api/events/detail/:id`, `/api/events/booktickets,......`)
- `controllers/` – handles backend logic
- `db.js` – MySQL connection setup
- **Database:** MySQL with `events` and `booking_ticket` tables

### Frontend (React)
- `src/` – React components and pages
  - `components/` – reusable UI elements (e.g., `EventCard.jsx, Header.jsx`)
  - `pages/EventList.jsx` – Event listing
  - `pages/EventDetail.jsx` – Event details and booking
  - `pages/MyBookings.jsx` – List of booked events
  - `ContextAPI/context.jsx` – global state and booking logic
- `App.jsx` – routing between pages
- `index.js` – React entry point

---

## **Setup Instructions**

### Backend
1 Clone the repository:
   ```bash
   git clone git remote add origin https://github.com/firaol-tag/event-list.git
   cd backend

### Install dependencies:
   npm install

### Configure MySQL connection in db.js.

    create tables (events, booking_ticket) and add sample data.

### Start the server:
   npm run dev
### Backend API runs at http://localhost:3000

## Frontend

### Navigate to frontend folder:
 cd /client

### Install dependencies:
   npm install
### Start React app:
   npm run dev
### Open http://localhost:5173  in your browser.
