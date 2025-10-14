import { useState, useEffect } from 'react';
import { eventService } from '../services/eventService';
import toast from 'react-hot-toast';

export const useEvents = (filters = {}) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, [filters]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await eventService.getEvents(filters);
      setEvents(response.data.data);
    } catch (err) {
      setError('Failed to fetch events');
      console.error('Error fetching events:', err);
    } finally {
      setLoading(false);
    }
  };

  const createEvent = async (eventData) => {
    try {
      const response = await eventService.createEvent(eventData);
      setEvents(prev => [response.data.data, ...prev]);
      toast.success('Event created successfully');
      return response.data.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create event');
      throw error;
    }
  };

  const updateEvent = async (id, eventData) => {
    try {
      const response = await eventService.updateEvent(id, eventData);
      setEvents(prev => prev.map(event => 
        event._id === id ? response.data.data : event
      ));
      toast.success('Event updated successfully');
      return response.data.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update event');
      throw error;
    }
  };

  const deleteEvent = async (id) => {
    try {
      await eventService.deleteEvent(id);
      setEvents(prev => prev.filter(event => event._id !== id));
      toast.success('Event deleted successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete event');
      throw error;
    }
  };

  const refetch = () => {
    fetchEvents();
  };

  return {
    events,
    loading,
    error,
    createEvent,
    updateEvent,
    deleteEvent,
    refetch
  };
};

export const useEvent = (id) => {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      fetchEvent();
    }
  }, [id]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await eventService.getEvent(id);
      setEvent(response.data.data);
    } catch (err) {
      setError('Failed to fetch event');
      console.error('Error fetching event:', err);
    } finally {
      setLoading(false);
    }
  };

  const refetch = () => {
    fetchEvent();
  };

  return {
    event,
    loading,
    error,
    refetch
  };
};

export const useMyEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMyEvents();
  }, []);

  const fetchMyEvents = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await eventService.getMyEvents();
      setEvents(response.data.data);
    } catch (err) {
      setError('Failed to fetch your events');
      console.error('Error fetching my events:', err);
    } finally {
      setLoading(false);
    }
  };

  const refetch = () => {
    fetchMyEvents();
  };

  return {
    events,
    loading,
    error,
    refetch
  };
};