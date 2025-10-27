import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import "./EventCard.css"
import { StoreContext } from "../../ContextAPI/context";
const EventCard=({ event })=> {
    const Navigate=useNavigate()
     const { url } = useContext(StoreContext);
  return (
    <div
      className="bg-slate-800 rounded-xl hover:shadow-lg overflow-hidden shadow-md  transition cursor-pointer"
      onClick={() => {
        Navigate(`/event/${event.id}`);
      }}
    >
      <img
        src={`${url}${event.image_url}`}
        alt={event.title}
        className="w-full h-52 object-cover"
      />
      <div className="ec grid grid-cols-1 ">
        <h3 className="font-semibold text-lg ">{event.title}</h3>
        <p className="mt-1 text-sm text-gray-400">
          {format(new Date(event.date), "PPP p")}
        </p>
        <p className="mt-1 text-gray-500 ">{event.location}</p>
      </div>
    </div>
  );
}
export default EventCard