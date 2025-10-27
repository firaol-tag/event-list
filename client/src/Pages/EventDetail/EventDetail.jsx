import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { StoreContext } from "../../ContextAPI/context";
import axios from "axios";
import { format } from "date-fns";
import "./EventDetail.css"
const EventDetail = () => {
  const { id } = useParams();
  const { url,bookTickets } = useContext(StoreContext);
  const [event, setEvent] = useState(null);
  useEffect(() => {
    axios
      .get(`${url}/api/events/detail/` + id)
      .then((res) => {
        setEvent(res.data);
        console.log(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  const handleBook = () => {
    const updatedEvent = bookTickets(event);
    setEvent(updatedEvent); 
  };
  return event ? (
    <div className="el">
      <div className="text-2xl font-bold ecn uppercase">
        <h2>EVENT Detail</h2>
      </div>
      <div className="w-full">
        <div
          className="bg-slate-800 rounded-xl hover:shadow-lg overflow-hidden shadow-md  transition cursor-pointer"
          onClick={() => {
            Navigate(`/event/${event.id}`);
          }}
        >
          <img
            src={`${url}${event.image_url}`}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="ec grid grid-cols-1 gap-6">
            <div className="flex justify-between">
              <label>Title</label>
              <h3 className="font-semibold text-lg ">{event.title}</h3>
            </div>
            <div className="flex justify-between">
              <label>Description</label>
              <h3 className="mt-1 text-sm text-gray-300 ">
                {event.description}
              </h3>
            </div>
            <div className="flex justify-between">
              <label>Date</label>
              <p className="mt-1 text-sm text-gray-400">
                {format(new Date(event.date), "PPP p")}
              </p>
            </div>
            <div className="flex justify-between">
              <label>Location</label>
              <p className="mt-1 text-gray-400 ">{event.location}</p>
            </div>
            <div className="flex justify-between">
              <label>Available tickets</label>
              <p className="mt-1 text-gray-400 ">{event.tickets}</p>
            </div>
            <button
              onClick={handleBook}
              className="inline-block mt-3 font-semibold bg-blue-500 max-w-40 text-white text-center px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Book Ticket
            </button>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div className="text-center text-gray-400 mt-5">
      Loading event details...
    </div>
  );
};

export default EventDetail;
