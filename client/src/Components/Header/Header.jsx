import React from 'react'
import { NavLink } from 'react-router-dom'
import "./Header.css"
const Header = () => {
  return (
    <div className=" bg-slate-900 hd w-full font-sans shadow-md">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold mb-4">Event App</h1>
        </div>
        <div>
          <ul className="flex gap-8">
            <li>
              <NavLink to="/events" className="hover:text-gray-300">
                Events
              </NavLink>
            </li>
            <li>
              <NavLink to="/my-bookings" className="hover:text-gray-300">
                My Bookings
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Header
