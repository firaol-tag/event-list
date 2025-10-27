import { useState } from 'react'
import Header from './Components/Header/Header.jsx'
import EventList from './Pages/EventList/EventList.jsx'
import EventDetail from './Pages/EventDetail/EventDetail.jsx'
import MyBookings from './Pages/MyBookings/MyBookings.jsx'
import './App.css'
import {Route,Routes} from 'react-router-dom'
function App() {
  return (
    <>
      <div className="text-white min-h-screen bg-slate-700">
       <Header/>
        <Routes>
          <Route path='/' element={<EventList/>}/>
          <Route path='/event/:id' element={<EventDetail/>}/>
          <Route path='/my-bookings' element={<MyBookings/>}/>
          </Routes>
      </div>
    </>
  );
}

export default App
