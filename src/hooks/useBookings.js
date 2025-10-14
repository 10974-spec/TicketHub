import { useState, useEffect } from 'react';
import { bookingService } from '../services/bookingService';
import toast from 'react-hot-toast';

export const useBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await bookingService.getMyBookings();
      setBookings(response.data.data);
    } catch (err) {
      setError('Failed to fetch bookings');
      console.error('Error fetching bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  const createBooking = async (bookingData) => {
    try {
      const response = await bookingService.createBooking(bookingData);
      setBookings(prev => [response.data.data, ...prev]);
      toast.success('Booking created successfully');
      return response.data.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create booking');
      throw error;
    }
  };

  const cancelBooking = async (id) => {
    try {
      await bookingService.cancelBooking(id);
      setBookings(prev => prev.map(booking => 
        booking._id === id ? { ...booking, status: 'cancelled' } : booking
      ));
      toast.success('Booking cancelled successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel booking');
      throw error;
    }
  };

  const updateBookingStatus = async (id, status) => {
    try {
      const response = await bookingService.updateBookingStatus(id, status);
      setBookings(prev => prev.map(booking => 
        booking._id === id ? response.data.data : booking
      ));
      toast.success('Booking status updated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update booking status');
      throw error;
    }
  };

  const refetch = () => {
    fetchBookings();
  };

  return {
    bookings,
    loading,
    error,
    createBooking,
    cancelBooking,
    updateBookingStatus,
    refetch
  };
};

export const useBooking = (id) => {
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      fetchBooking();
    }
  }, [id]);

  const fetchBooking = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await bookingService.getBooking(id);
      setBooking(response.data.data);
    } catch (err) {
      setError('Failed to fetch booking');
      console.error('Error fetching booking:', err);
    } finally {
      setLoading(false);
    }
  };

  const refetch = () => {
    fetchBooking();
  };

  return {
    booking,
    loading,
    error,
    refetch
  };
};

export const useEventBookings = (eventId) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (eventId) {
      fetchEventBookings();
    }
  }, [eventId]);

  const fetchEventBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await bookingService.getEventBookings(eventId);
      setBookings(response.data.data);
    } catch (err) {
      setError('Failed to fetch event bookings');
      console.error('Error fetching event bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  const refetch = () => {
    fetchEventBookings();
  };

  return {
    bookings,
    loading,
    error,
    refetch
  };
};