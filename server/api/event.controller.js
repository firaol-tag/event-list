const db = require("../config/database");

module.exports = {
  createEvent: (req, res) => {
    const { title, description, date, location, ticket } = req.body;
    console.log(req.body);
    const thumbnail = req.files
      ? `/server/uploads/${req.files["eimage"][0].filename}`
      : null;
    if (!title || !description || !date || !location || !ticket || !thumbnail) {
      return res.status(400).json({ message: "All fields are required" });
    }
    db.query(
      "INSERT INTO events (title, description, date, location,image_url, tickets) VALUES (?, ?, ?, ?, ?, ?)",
      [title, description, date, location, thumbnail, ticket],
      (err, result) => {
        if (err) {
          console.error("sth went wrong:", err);
          return res
            .status(500)
            .json({ message: "Internal server error", error: err });
        }
        return res.json({ message: "event created" });
      }
    );
  },
  listEvents: (req, res) => {
    db.query("SELECT * FROM events", (err, results) => {
      if (err) {
        console.error("Error fetching events:", err);
        return res
          .status(500)
          .json({ message: "Internal server error", error: err });
      }
      return res.json(results);
    });
  },
  getEventDetails: (req, res) => {
    const eventId = req.params.id;
    console.log(eventId);
    db.query("SELECT * FROM events WHERE id = ?", [eventId], (err, results) => {
      if (err) {
        console.error("sth went wrong:", err);
        return res
          .status(500)
          .json({ message: "Internal server error", error: err });
      }
      if (results.length === 0) {
        console.log("Event not found");
        return res.status(404).json({ message: "Event not found" });
      }
      console.log(results[0]);
      return res.json(results[0]);
    });
  },
  eventByName: (req, res) => {
    const eventName = req.body.eventName;
    console.log(req.body);
    db.query(
      "SELECT * FROM events WHERE title = ?",
      [eventName],
      (err, results) => {
        if (err) {
          console.error("sth went wrong:", err);
          return res.status(500).json("Internal server error");
        }
        if (results.length === 0) {
          return res.status(404).json({ message: "Event not found" });
        }
        return res.json(results[0]);
      }
    );
  },
  bookTicket: (req, res) => {
    const { eventId, nOfTickets } = req.body;
    console.log(req.body);
    db.query(
      `SELECT tickets FROM events WHERE id = ?`,
      [eventId],
      (err, results) => {
        if (err) {
          console.error("Error fetching event tickets:", err);
          return res.status(500).json("Internal server error");
        }
        if (results.length === 0) {
          return res.status(404).json("Event not found");
        }
        const availableTickets = results[0].tickets;
        if (nOfTickets > availableTickets) {
          return res
            .status(400)
            .json({ message: "Not enough tickets available" });
        }
        db.query(
          `UPDATE events SET tickets = tickets - ${nOfTickets} WHERE id = ?`,
          [eventId],
          (err, result) => {
            if (err) {
              console.error("Error updating event tickets:", err);
              return res
                .status(500)
                .json({ message: "Internal server error", error: err });
            }
            db.query(
              "INSERT INTO booking_ticket (event_id, num_of_tickets) VALUES (?, ?)",
              [eventId, nOfTickets],
              (err, result) => {
                if (err) {
                  console.error("smth wrong with booking ticket:", err);
                  return res
                    .status(500)
                    .json({ message: "Internal server error", error: err });
                }
                return res.json({ message: "Ticket booked successfully" });
              }
            );
          }
        );
      }
    );
  },
  getBookedTicket: (req, res) => {
    db.query(
      "SELECT booking_ticket.id, events.title, events.date, events.location, booking_ticket.num_of_tickets FROM booking_ticket JOIN events ON booking_ticket.event_id = events.id",
      (err, results) => {
        if (err) {
          console.error("smth went wrong:", err);
          return res.status(500).json("Internal server error");
        }
        return res.json(results);
      }
    );
  },
};
