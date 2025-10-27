import { createContext, useEffect, useState } from "react";
import axios from "axios"
export const StoreContext=createContext(null)
export const ContextProvider = (props) => {
    const url="http://localhost:3000"
    const [events, setEvents] = useState([]);
    const loadEvent=()=>{
axios
  .get("http://localhost:3000/api/events/list")
  .then((res) => {
    setEvents(res.data);
    console.log(res.data);
  })
  .catch((err) => {
    console.log(err);
  });
    }
    useEffect(() => {
      loadEvent
    }, []);
    const bookTickets = (event) => {
      if ( event.tickets <= 0) {
        alert("No tickets available!");
        return event;
      }
      axios
        .post(`${url}/api/events/bookticket`, {
          eventId: event.id,
          nOfTickets: 1,
        })
        .then((res) => {
          alert(res.data.message);

          const updatedEvent = { ...event, tickets: event.tickets - 1 };

          const bookedEvents =
            JSON.parse(localStorage.getItem("bookedEvents")) || [];
          bookedEvents.push(updatedEvent);
          localStorage.setItem("bookedEvents", JSON.stringify(bookedEvents));

          const updatedEvents = events.map((sevent) => {
            if (sevent.id === updatedEvent.id) {
              return updatedEvent; 
            }
            return sevent;
          });
          setEvents(updatedEvents);
          loadEvent();
          
        })
        .catch((err) => {
          console.error("Booking failed:", err);
            alert(err.response.data.message);
        });
    };

  

  return (
    <StoreContext.Provider
    value={{
        url,
        events,
        bookTickets
    }}
    >
      {props.children}
    </StoreContext.Provider>
  )
}
