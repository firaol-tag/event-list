import React, { useContext} from 'react'
import EventCard from '../../Components/EventCard/EventCard';
import "./EventList.css"
import { StoreContext } from '../../ContextAPI/context';
const EventList = () => {
  const { events } = useContext(StoreContext);
  return (
    <div className='w-full el '>
      <div className='text-2xl md:text-3xl font-bold ecn'>
        <h2>
          EVENT LIST
        </h2>
      </div>
      <div className="gap-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event.id} event={event}/>
        ))}
      </div>
    </div>
  );
}

export default EventList
