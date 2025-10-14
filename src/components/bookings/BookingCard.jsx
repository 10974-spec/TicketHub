import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate, formatCurrency, formatDateTime } from '../../utils/format';
import { BOOKING_STATUS, PAYMENT_STATUS } from '../../utils/constants';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';

const BookingCard = ({ booking, onCancel }) => {
  const statusConfig = BOOKING_STATUS[booking.status] || BOOKING_STATUS.pending;
  const paymentConfig = PAYMENT_STATUS[booking.paymentStatus] || PAYMENT_STATUS.pending;

  const handleCancel = async () => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      await onCancel(booking._id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        {/* Booking Info */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-1">
                {booking.event?.title}
              </h3>
              <p className="text-gray-600">
                {booking.quantity} x {booking.ticketType.name} ticket{booking.quantity > 1 ? 's' : ''}
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary-600">
                {formatCurrency(booking.totalAmount)}
              </div>
              <div className="text-sm text-gray-500">
                Booking #{booking._id.slice(-8)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="space-y-2">
              <div className="flex items-center text-gray-600 text-sm">
                <Calendar className="h-4 w-4 mr-2" />
                <span>{formatDateTime(booking.event?.date, booking.event?.time)}</span>
              </div>
              <div className="flex items-center text-gray-600 text-sm">
                <MapPin className="h-4 w-4 mr-2" />
                <span>{booking.event?.venue.name}, {booking.event?.venue.city}</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center text-gray-600 text-sm">
                <Users className="h-4 w-4 mr-2" />
                <span>Attendee: {booking.attendeeInfo.fullName}</span>
              </div>
              <div className="text-sm">
                <span className="text-gray-600">Booked on: </span>
                <span>{formatDate(booking.bookingDate)}</span>
              </div>
            </div>
          </div>

          {/* Status Badges */}
          <div className="flex flex-wrap gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusConfig.color}`}>
              {statusConfig.label}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${paymentConfig.color}`}>
              Payment: {paymentConfig.label}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2 lg:w-48">
          <Link
            to={`/bookings/${booking._id}`}
            className="flex items-center justify-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          
          {booking.status === 'confirmed' && booking.paymentStatus === 'paid' && (
            <button
              onClick={handleCancel}
              className="border border-red-600 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors"
            >
              Cancel Booking
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingCard;