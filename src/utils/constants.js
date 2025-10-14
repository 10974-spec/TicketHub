export const EVENT_CATEGORIES = [
  { value: 'concert', label: 'Concerts', color: 'bg-purple-500' },
  { value: 'sports', label: 'Sports', color: 'bg-green-500' },
  { value: 'theater', label: 'Theater', color: 'bg-red-500' },
  { value: 'conference', label: 'Conferences', color: 'bg-blue-500' },
  { value: 'workshop', label: 'Workshops', color: 'bg-yellow-500' },
  { value: 'festival', label: 'Festivals', color: 'bg-pink-500' },
  { value: 'other', label: 'Other', color: 'bg-gray-500' }
];

export const TICKET_TYPES = [
  { value: 'general', label: 'General Admission' },
  { value: 'vip', label: 'VIP' },
  { value: 'early-bird', label: 'Early Bird' },
  { value: 'regular', label: 'Regular' }
];

export const BOOKING_STATUS = {
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  confirmed: { label: 'Confirmed', color: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-800' },
  refunded: { label: 'Refunded', color: 'bg-gray-100 text-gray-800' }
};

export const PAYMENT_STATUS = {
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  paid: { label: 'Paid', color: 'bg-green-100 text-green-800' },
  failed: { label: 'Failed', color: 'bg-red-100 text-red-800' },
  refunded: { label: 'Refunded', color: 'bg-gray-100 text-gray-800' }
};

export const USER_ROLES = {
  user: { label: 'User', color: 'bg-blue-100 text-blue-800' },
  creator: { label: 'Creator', color: 'bg-green-100 text-green-800' },
  admin: { label: 'Admin', color: 'bg-purple-100 text-purple-800' }
};

export const EVENT_STATUS = {
  active: { label: 'Active', color: 'bg-green-100 text-green-800' },
  inactive: { label: 'Inactive', color: 'bg-red-100 text-red-800' },
  cancelled: { label: 'Cancelled', color: 'bg-gray-100 text-gray-800' }
};

export const DATE_FILTERS = [
  { value: '', label: 'Any Date' },
  { value: 'today', label: 'Today' },
  { value: 'tomorrow', label: 'Tomorrow' },
  { value: 'weekend', label: 'This Weekend' },
  { value: 'week', label: 'This Week' },
  { value: 'month', label: 'This Month' }
];

export const PRICE_FILTERS = [
  { value: '', label: 'Any Price' },
  { value: 'free', label: 'Free' },
  { value: 'under25', label: 'Under $25' },
  { value: '25-50', label: '$25 - $50' },
  { value: '50-100', label: '$50 - $100' },
  { value: 'over100', label: 'Over $100' }
];

export const SORT_OPTIONS = [
  { value: 'date-asc', label: 'Date: Earliest First' },
  { value: 'date-desc', label: 'Date: Latest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' }
];

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    ME: '/auth/me',
    UPDATE_DETAILS: '/auth/updatedetails',
    UPDATE_PASSWORD: '/auth/updatepassword',
    UPDATE_AVATAR: '/auth/avatar'
  },
  EVENTS: {
    BASE: '/events',
    MY_EVENTS: '/events/organizer/my-events',
    FEATURE: '/events/:id/feature',
    DELETE_IMAGE: '/events/:id/images/:imageId'
  },
  BOOKINGS: {
    BASE: '/bookings',
    MY_BOOKINGS: '/bookings/my-bookings',
    EVENT_BOOKINGS: '/bookings/event/:eventId',
    UPDATE_STATUS: '/bookings/:id/status',
    CANCEL: '/bookings/:id/cancel'
  },
  PAYMENTS: {
    CREATE_ORDER: '/payments/create-order',
    CAPTURE_ORDER: '/payments/capture-order',
    GET_DETAILS: '/payments/:bookingId'
  },
  USERS: {
    BASE: '/users',
    UPDATE_ROLE: '/users/:id/role'
  }
};

export const LOCAL_STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language'
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Please log in to continue.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.'
};

export const SUCCESS_MESSAGES = {
  LOGIN: 'Login successful!',
  REGISTER: 'Registration successful!',
  LOGOUT: 'Logged out successfully!',
  EVENT_CREATED: 'Event created successfully!',
  EVENT_UPDATED: 'Event updated successfully!',
  EVENT_DELETED: 'Event deleted successfully!',
  BOOKING_CREATED: 'Booking created successfully!',
  BOOKING_CANCELLED: 'Booking cancelled successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  PASSWORD_UPDATED: 'Password updated successfully!'
};

export const VALIDATION_RULES = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^\+?[\d\s-()]{10,}$/,
  PASSWORD_MIN_LENGTH: 6,
  NAME_MIN_LENGTH: 2,
  TITLE_MIN_LENGTH: 5,
  DESCRIPTION_MIN_LENGTH: 10,
  PRICE_MIN: 0,
  QUANTITY_MIN: 1
};

export const FILE_CONFIG = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
  MAX_FILES: 5
};