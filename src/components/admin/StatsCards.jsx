import React, { useState, useEffect } from 'react';
import { userService } from '../../services/userService';
import { eventService } from '../../services/eventService';
import { bookingService } from '../../services/bookingService';
import { Users, Calendar, DollarSign, TrendingUp, Ticket } from 'lucide-react';
import LoadingSpinner from '../common/LoadingSpinner';

const StatsCards = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalEvents: 0,
    totalBookings: 0,
    totalRevenue: 0,
    activeEvents: 0,
    featuredEvents: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [usersResponse, eventsResponse, bookingsResponse] = await Promise.all([
        userService.getUsers(),
        eventService.getEvents(),
        bookingService.getEventBookings('all')
      ]);

      const users = usersResponse.data.data;
      const events = eventsResponse.data.data;
      const bookings = bookingsResponse.data.data;

      const totalRevenue = bookings.reduce((sum, booking) => {
        return booking.paymentStatus === 'paid' ? sum + booking.totalAmount : sum;
      }, 0);

      const activeEvents = events.filter(event => event.isActive).length;
      const featuredEvents = events.filter(event => event.isFeatured).length;

      setStats({
        totalUsers: users.length,
        totalEvents: events.length,
        totalBookings: bookings.length,
        totalRevenue,
        activeEvents,
        featuredEvents
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner size="lg" />;
  }

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Total Events',
      value: stats.totalEvents,
      icon: Calendar,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Total Bookings',
      value: stats.totalBookings,
      icon: Ticket,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue}`,
      icon: DollarSign,
      color: 'bg-yellow-500',
      bgColor: 'bg-yellow-50',
      textColor: 'text-yellow-600'
    },
    {
      title: 'Active Events',
      value: stats.activeEvents,
      icon: TrendingUp,
      color: 'bg-indigo-500',
      bgColor: 'bg-indigo-50',
      textColor: 'text-indigo-600'
    },
    {
      title: 'Featured Events',
      value: stats.featuredEvents,
      icon: TrendingUp,
      color: 'bg-pink-500',
      bgColor: 'bg-pink-50',
      textColor: 'text-pink-600'
    }
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Platform Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center">
                <div className={`p-3 ${stat.bgColor} rounded-lg`}>
                  <Icon className={`h-6 w-6 ${stat.textColor}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StatsCards;