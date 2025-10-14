import * as yup from 'yup';

export const loginSchema = yup.object({
  email: yup.string().email('Invalid email address').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

export const registerSchema = yup.object({
  name: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  email: yup.string().email('Invalid email address').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  role: yup.string().oneOf(['user', 'creator'], 'Invalid role').default('user'),
  phone: yup.string().optional(),
});

export const profileSchema = yup.object({
  name: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  email: yup.string().email('Invalid email address').required('Email is required'),
  phone: yup.string().optional(),
});

export const passwordSchema = yup.object({
  currentPassword: yup.string().required('Current password is required'),
  newPassword: yup.string().min(6, 'New password must be at least 6 characters').required('New password is required'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('newPassword'), null], 'Passwords must match')
    .required('Confirm password is required'),
});

export const eventSchema = yup.object({
  title: yup.string().required('Event title is required').min(5, 'Title must be at least 5 characters'),
  description: yup.string().required('Description is required').min(10, 'Description must be at least 10 characters'),
  category: yup.string().required('Category is required'),
  date: yup.date().required('Date is required').min(new Date(), 'Event date must be in the future'),
  time: yup.string().required('Time is required'),
  venue: yup.object({
    name: yup.string().required('Venue name is required'),
    address: yup.string().required('Address is required'),
    city: yup.string().required('City is required'),
    state: yup.string().required('State is required'),
    zipCode: yup.string().required('Zip code is required'),
  }),
  ticketTypes: yup.array().of(
    yup.object({
      name: yup.string().required('Ticket type name is required'),
      price: yup.number().min(0, 'Price must be positive').required('Price is required'),
      quantity: yup.number().min(1, 'Quantity must be at least 1').required('Quantity is required'),
      description: yup.string().optional(),
    })
  ).min(1, 'At least one ticket type is required'),
});

export const bookingSchema = yup.object({
  eventId: yup.string().required('Event is required'),
  ticketType: yup.string().required('Please select a ticket type'),
  quantity: yup.number().min(1, 'Quantity must be at least 1').required('Quantity is required'),
  attendeeInfo: yup.object({
    fullName: yup.string().required('Full name is required'),
    email: yup.string().email('Invalid email address').required('Email is required'),
    phone: yup.string().optional(),
  }),
});

export const paymentSchema = yup.object({
  bookingId: yup.string().required('Booking is required'),
  paymentMethod: yup.string().required('Payment method is required'),
  cardNumber: yup.string().when('paymentMethod', {
    is: 'card',
    then: (schema) => schema.required('Card number is required').matches(/^\d{16}$/, 'Card number must be 16 digits'),
  }),
  expiryDate: yup.string().when('paymentMethod', {
    is: 'card',
    then: (schema) => schema.required('Expiry date is required').matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Expiry date must be in MM/YY format'),
  }),
  cvv: yup.string().when('paymentMethod', {
    is: 'card',
    then: (schema) => schema.required('CVV is required').matches(/^\d{3,4}$/, 'CVV must be 3 or 4 digits'),
  }),
});

export const userSchema = yup.object({
  name: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  email: yup.string().email('Invalid email address').required('Email is required'),
  role: yup.string().oneOf(['user', 'creator', 'admin'], 'Invalid role').required('Role is required'),
  phone: yup.string().optional(),
});

export const contactSchema = yup.object({
  name: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  email: yup.string().email('Invalid email address').required('Email is required'),
  subject: yup.string().required('Subject is required').min(5, 'Subject must be at least 5 characters'),
  message: yup.string().required('Message is required').min(10, 'Message must be at least 10 characters'),
});

export const searchSchema = yup.object({
  query: yup.string().optional(),
  category: yup.string().optional(),
  date: yup.string().optional(),
  priceRange: yup.string().optional(),
  location: yup.string().optional(),
});

export const reviewSchema = yup.object({
  rating: yup.number().min(1, 'Rating must be at least 1').max(5, 'Rating cannot exceed 5').required('Rating is required'),
  comment: yup.string().required('Comment is required').min(10, 'Comment must be at least 10 characters'),
});

export const ticketSchema = yup.object({
  name: yup.string().required('Ticket name is required'),
  price: yup.number().min(0, 'Price cannot be negative').required('Price is required'),
  quantity: yup.number().min(1, 'Quantity must be at least 1').required('Quantity is required'),
  description: yup.string().optional(),
});

export const venueSchema = yup.object({
  name: yup.string().required('Venue name is required'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  state: yup.string().required('State is required'),
  zipCode: yup.string().required('Zip code is required'),
  capacity: yup.number().min(1, 'Capacity must be at least 1').optional(),
});

export default {
  loginSchema,
  registerSchema,
  profileSchema,
  passwordSchema,
  eventSchema,
  bookingSchema,
  paymentSchema,
  userSchema,
  contactSchema,
  searchSchema,
  reviewSchema,
  ticketSchema,
  venueSchema,
};