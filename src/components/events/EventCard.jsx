import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate, formatCurrency, truncateText } from '../../utils/format';
import { Calendar, MapPin, Users, Star } from 'lucide-react';

const EventCard = ({ event, viewMode = 'grid' }) => {
  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
        <div className="flex gap-6">
          {/* Event Image */}
          <div className="w-32 h-32 bg-gray-200 rounded-lg flex-shrink-0">
            {event.images?.[0]?.url ? (
              <img
                src={event.images[0].url}
                alt={event.title}
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <Calendar className="h-8 w-8" />
              </div>
            )}
          </div>

          {/* Event Details */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                  {event.title}
                </h3>
                <p className="text-gray-600 mb-3">
                  {truncateText(event.description, 150)}
                </p>
              </div>
              {event.isFeatured && (
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
              )}
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-600 mb-3">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(event.date)}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{event.venue.city}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{event.ticketsSold} attendees</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-lg font-bold text-primary-600">
                From {formatCurrency(Math.min(...event.ticketTypes.map(t => t.price)))}
              </div>
              <Link
                to={`/events/${event._id || event.id}`}
                className="bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid View (default)
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Event Image */}
      <div className="h-48 bg-gray-200 relative">
        {event.images?.[0]?.url ? (
          <img
            src={event.images[0].url}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <Calendar className="h-12 w-12" />
          </div>
        )}
        <div className="absolute top-4 right-4 flex gap-2">
          <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium capitalize">
            {event.category}
          </span>
          {event.isFeatured && (
            <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              Featured
            </span>
          )}
        </div>
      </div>

      {/* Event Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2 h-14">
          {event.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 h-10">
          {truncateText(event.description, 100)}
        </p>

        {/* Event Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-500 text-sm">
            <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
            <span className="truncate">{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center text-gray-500 text-sm">
            <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
            <span className="truncate">{event.venue.name}, {event.venue.city}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>{event.ticketsSold} sold</span>
            <span>{event.totalTickets} total</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-500 h-2 rounded-full"
              style={{
                width: `${Math.round((event.ticketsSold / event.totalTickets) * 100)}%`
              }}
            ></div>
          </div>
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between">
          <div className="text-lg font-bold text-primary-600">
            {formatCurrency(Math.min(...event.ticketTypes.map(t => t.price)))}+
          </div>
          <Link
            to={`/events/${event._id || event.id}`}
            className="bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors text-sm font-medium"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;