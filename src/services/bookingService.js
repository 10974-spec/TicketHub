import api from './api';

export const bookingService = {
  createBooking: (bookingData) => api.post('/bookings', bookingData),
  getMyBookings: () => api.get('/bookings/my-bookings'),
  getBooking: (id) => api.get(`/bookings/${id}`),
  updateBookingStatus: (id, status) => api.put(`/bookings/${id}/status`, { status }),
  getEventBookings: (eventId) => api.get(`/bookings/event/${eventId}`),
  cancelBooking: (id) => api.put(`/bookings/${id}/cancel`),
};