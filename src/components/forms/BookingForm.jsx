import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAuth } from '../../context/AuthContext';
import { bookingSchema } from '../../utils/validation';
import LoadingSpinner from '../common/LoadingSpinner';
import { User, Mail, Phone } from 'lucide-react';

const BookingForm = ({ event, selectedTickets, totalAmount, onSubmit, loading }) => {
  const { user } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(bookingSchema),
    defaultValues: {
      attendeeInfo: {
        fullName: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || ''
      }
    }
  });

  const selectedTicketTypes = Object.entries(selectedTickets)
    .filter(([_, quantity]) => quantity > 0)
    .map(([type, quantity]) => {
      const ticketType = event.ticketTypes.find(t => t.name === type);
      return { ...ticketType, quantity };
    });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Order Summary */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
        <div className="space-y-3">
          {selectedTicketTypes.map((ticket) => (
            <div key={ticket.name} className="flex justify-between items-center">
              <div>
                <p className="font-medium capitalize">{ticket.name.replace('-', ' ')}</p>
                <p className="text-sm text-gray-600">{ticket.quantity} x ${ticket.price}</p>
              </div>
              <p className="font-semibold">${ticket.price * ticket.quantity}</p>
            </div>
          ))}
          <div className="border-t pt-3">
            <div className="flex justify-between items-center font-semibold">
              <span>Total Amount</span>
              <span className="text-primary-600">${totalAmount}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Attendee Information */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Attendee Information</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <div className="mt-1 relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                {...register('attendeeInfo.fullName')}
                type="text"
                className="block w-full pl-10 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Enter full name"
              />
            </div>
            {errors.attendeeInfo?.fullName && (
              <p className="mt-1 text-sm text-red-600">{errors.attendeeInfo.fullName.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <div className="mt-1 relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                {...register('attendeeInfo.email')}
                type="email"
                className="block w-full pl-10 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Enter email address"
              />
            </div>
            {errors.attendeeInfo?.email && (
              <p className="mt-1 text-sm text-red-600">{errors.attendeeInfo.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Phone Number (Optional)
            </label>
            <div className="mt-1 relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                {...register('attendeeInfo.phone')}
                type="tel"
                className="block w-full pl-10 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Enter phone number"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-primary-500 text-white py-3 px-4 rounded-lg hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
      >
        {loading ? <LoadingSpinner size="sm" /> : 'Proceed to Payment'}
      </button>
    </form>
  );
};

export default BookingForm;