import React, { useContext, useEffect, useState } from 'react'
import "./MyBookings.css"
import axios from 'axios'
import { StoreContext } from '../../ContextAPI/context'
import { format } from 'date-fns'
const MyBookings = () => {
  const [tickets, setTickets] = useState([]);
  const { url } = useContext(StoreContext);
  useEffect(()=>{
axios.get(`${url}/api/events/bookedtickets`)
  .then((res) => {
    console.log(res.data);
    setTickets(res.data)
  })
  .catch((err) => {
    console.log(err);
  });
  },[])
  return (
    <div className="w-full el ">
      <div className="text-2xl font-bold ecn uppercase ecn">
        <h2>EVENT Detail</h2>
      </div>
      <div className="gap-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            className="bg-slate-800 rounded-xl el hover:shadow-lg overflow-hidden shadow-md  transition"
          >
            <div className="flex justify-between">
              <label>Description</label>
              <h3 className="mt-1 text-sm text-gray-300 ">{ticket.title}</h3>
            </div>
            <div className="flex justify-between">
              <label>tickets</label>
              <p> {ticket.num_of_tickets}</p>
            </div>
            <div className="flex justify-between">
              <label>Date</label>
              <p className="mt-1 text-sm text-gray-400">
                {format(new Date(ticket.date), "PPP p")}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyBookings
