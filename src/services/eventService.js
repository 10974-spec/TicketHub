import api from './api';

export const eventService = {
  getEvents: (params = {}) => api.get('/events', { params }),
  getEvent: (id) => api.get(`/events/${id}`),
  createEvent: (eventData) => api.post('/events', eventData),
  updateEvent: (id, eventData) => api.put(`/events/${id}`, eventData),
  deleteEvent: (id) => api.delete(`/events/${id}`),
  getMyEvents: () => api.get('/events/organizer/my-events'),
  featureEvent: (id) => api.put(`/events/${id}/feature`),
  deleteEventImage: (id, imageId) => api.delete(`/events/${id}/images/${imageId}`),
};