import api from './api';

export const paymentService = {
  createPayPalOrder: (bookingId) => api.post('/payments/create-order', { bookingId }),
  capturePayPalOrder: (orderID, bookingId) => api.post('/payments/capture-order', { orderID, bookingId }),
  getPaymentDetails: (bookingId) => api.get(`/payments/${bookingId}`),
};