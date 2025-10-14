import React from 'react';
import { formatDate, formatCurrency, formatDateTime } from '../../utils/format';
import { BOOKING_STATUS, PAYMENT_STATUS } from '../../utils/constants';
import { Calendar, MapPin, Users, Mail, Phone, CreditCard } from 'lucide-react';

const BookingDetails = ({ booking, onUpdate }) => {
  const statusConfig = BOOKING_STATUS[booking.status] || BOOKING_STATUS.pending;
  const paymentConfig = PAYMENT_STATUS[booking.paymentStatus] || PAYMENT_STATUS.pending;

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900">Booking Details</h1>
        <p className="text-gray-600">Booking #{booking._id}</p>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Event Information */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Event Information</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-gray-900">{booking.event?.title}</h3>
                <p className="text-gray-600 mt-1">{booking.event?.description}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center text-gray-700">
                  <Calendar className="h-5 w-5 mr-3 text-primary-500" />
                  <span>{formatDateTime(booking.event?.date, booking.event?.time)}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <MapPin className="h-5 w-5 mr-3 text-primary-500" />
                  <div>
                    <p>{booking.event?.venue.name}</p>
                    <p className="text-sm text-gray-600">
                      {booking.event?.venue.address}, {booking.event?.venue.city}, {booking.event?.venue.state} {booking.event?.venue.zipCode}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Information */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Booking Information</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Ticket Type</p>
                  <p className="font-medium capitalize">{booking.ticketType.name.replace('-', ' ')}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Quantity</p>
                  <p className="font-medium">{booking.quantity}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Price per Ticket</p>
                  <p className="font-medium">{formatCurrency(booking.ticketType.price)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Amount</p>
                  <p className="font-medium text-primary-600">{formatCurrency(booking.totalAmount)}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusConfig.color}`}>
                  Status: {statusConfig.label}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${paymentConfig.color}`}>
                  Payment: {paymentConfig.label}
                </span>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Booking Date</p>
                <p className="font-medium">{formatDate(booking.bookingDate)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Attendee Information */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h2 className="text-lg font-semibold mb-4">Attendee Information</h2>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center">
                <Users className="h-5 w-5 mr-3 text-primary-500" />
                <div>
                  <p className="font-medium">{booking.attendeeInfo.fullName}</p>
                  <p className="text-sm text-gray-600">Full Name</p>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-primary-500" />
                <div>
                  <p className="font-medium">{booking.attendeeInfo.email}</p>
                  <p className="text-sm text-gray-600">Email</p>
                </div>
              </div>
              {booking.attendeeInfo.phone && (
                <div className="flex items-center">
                  <Phone className="h-5 w-5 mr-3 text-primary-500" />
                  <div>
                    <p className="font-medium">{booking.attendeeInfo.phone}</p>
                    <p className="text-sm text-gray-600">Phone</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tickets */}
        {booking.tickets && booking.tickets.length > 0 && (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Your Tickets</h2>
            <div className="space-y-3">
              {booking.tickets.map((ticket, index) => (
                <div key={ticket.ticketNumber} className="bg-primary-50 border border-primary-200 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">Ticket #{index + 1}</p>
                      <p className="text-sm text-primary-600">{ticket.ticketNumber}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">QR Code Ready</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingDetails;