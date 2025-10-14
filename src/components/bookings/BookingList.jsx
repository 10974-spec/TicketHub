import React from 'react';
import BookingCard from './BookingCard';
import { bookingService } from '../../services/bookingService';
import toast from 'react-hot-toast';

const BookingList = ({ bookings, onUpdate }) => {
  const handleCancelBooking = async (bookingId) => {
    try {
      await bookingService.cancelBooking(bookingId);
      toast.success('Booking cancelled successfully');
      onUpdate();
    } catch (error) {
      toast.error('Failed to cancel booking');
      console.error('Error cancelling booking:', error);
    }
  };

  return (
    <div className="space-y-6">
      {bookings.map((booking) => (
        <BookingCard
          key={booking._id}
          booking={booking}
          onCancel={handleCancelBooking}
        />
      ))}
    </div>
  );
};

export default BookingList;