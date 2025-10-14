import React from 'react';
import EventCard from './EventCard';

const EventList = ({ events, viewMode = 'grid' }) => {
  if (!events || events.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">🎭</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
        <p className="text-gray-600">
          Try adjusting your search filters or browse all events.
        </p>
      </div>
    );
  }

  return (
    <div className={
      viewMode === 'list' 
        ? 'space-y-6' 
        : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
    }>
      {events.map((event) => (
        <EventCard 
          key={event._id || event.id} 
          event={event} 
          viewMode={viewMode}
        />
      ))}
    </div>
  );
};

export default EventList; // Fixed: Added default export