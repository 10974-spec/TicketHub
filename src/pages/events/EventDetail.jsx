import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import TicketSelector from '../../components/events/TicketSelector';
import { eventService } from '../../services/eventService';
import { formatDate, formatTime, formatCurrency } from '../../utils/format';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Calendar, MapPin, Users, ArrowLeft, Edit } from 'lucide-react';
import toast from 'react-hot-toast';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTickets, setSelectedTickets] = useState({});

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const response = await eventService.getEvent(id);
      setEvent(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch event details');
      console.error('Error fetching event:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTicketChange = (ticketType, quantity) => {
    setSelectedTickets(prev => ({
      ...prev,
      [ticketType]: quantity
    }));
  };

  const totalTickets = Object.values(selectedTickets).reduce((sum, qty) => sum + qty, 0);
  const totalAmount = Object.entries(selectedTickets).reduce((sum, [type, qty]) => {
    const ticket = event.ticketTypes.find(t => t.name === type);
    return sum + (ticket ? ticket.price * qty : 0);
  }, 0);

  const canEdit = user && (user.role === 'admin' || (user.role === 'creator' && event?.organizer._id === user.id));

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Event Not Found</h2>
          <Link to="/events" className="text-primary-600 hover:text-primary-700">
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link
            to="/events"
            className="inline-flex items-center text-primary-600 hover:text-primary-700"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Events
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Event Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border">
              {/* Header */}
              <div className="p-6 border-b">
                <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      {event.title}
                    </h1>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full">
                        {event.category}
                      </span>
                      {event.isFeatured && (
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                  </div>
                  {canEdit && (
                    <Link
                      to={`/events/${event._id}/edit`}
                      className="flex items-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600"
                    >
                      <Edit className="h-4 w-4" />
                      Edit
                    </Link>
                  )}
                </div>
              </div>

              {/* Image */}
              <div className="h-96 bg-gray-200">
                {event.images?.[0]?.url ? (
                  <img
                    src={event.images[0].url}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <Calendar className="h-16 w-16" />
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Description</h3>
                  <p className="text-gray-700 leading-relaxed">{event.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Date & Time</h3>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Calendar className="h-5 w-5 text-primary-500" />
                      <span>{formatDate(event.date)} at {formatTime(event.time)}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">Venue</h3>
                    <div className="flex items-start gap-2 text-gray-700">
                      <MapPin className="h-5 w-5 text-primary-500 mt-0.5" />
                      <div>
                        <p className="font-medium">{event.venue.name}</p>
                        <p>{event.venue.address}</p>
                        <p>{event.venue.city}, {event.venue.state} {event.venue.zipCode}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Organizer</h3>
                  <p className="text-gray-700">{event.organizer.name}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Ticket Selection */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border sticky top-8">
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-4">Get Tickets</h3>
                
                <TicketSelector
                  ticketTypes={event.ticketTypes}
                  onTicketChange={handleTicketChange}
                />

                {totalTickets > 0 && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Total Tickets:</span>
                      <span className="font-semibold">{totalTickets}</span>
                    </div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-gray-600">Total Amount:</span>
                      <span className="text-xl font-bold text-primary-600">
                        {formatCurrency(totalAmount)}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        if (!isAuthenticated) {
                          navigate('/login', { state: { from: location } });
                          return;
                        }
                        // Handle booking logic here
                        navigate('/bookings/create', { 
                          state: { 
                            event, 
                            selectedTickets,
                            totalAmount 
                          } 
                        });
                      }}
                      className="w-full bg-primary-500 text-white py-3 rounded-lg hover:bg-primary-600 font-semibold"
                    >
                      {isAuthenticated ? 'Continue to Booking' : 'Login to Book'}
                    </button>
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{event.ticketsSold} / {event.totalTickets} sold</span>
                  </div>
                  <span>
                    {Math.round((event.ticketsSold / event.totalTickets) * 100)}% booked
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;