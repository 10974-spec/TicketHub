import { useState } from 'react';
import { paymentService } from '../services/paymentService';
import toast from 'react-hot-toast';

export const usePayments = () => {
  const [processing, setProcessing] = useState(false);

  const createPayPalOrder = async (bookingId) => {
    try {
      setProcessing(true);
      const response = await paymentService.createPayPalOrder(bookingId);
      return response.data;
    } catch (error) {
      toast.error('Failed to create payment order');
      throw error;
    } finally {
      setProcessing(false);
    }
  };

  const capturePayPalOrder = async (orderID, bookingId) => {
    try {
      setProcessing(true);
      const response = await paymentService.capturePayPalOrder(orderID, bookingId);
      toast.success('Payment completed successfully');
      return response.data;
    } catch (error) {
      toast.error('Payment failed. Please try again.');
      throw error;
    } finally {
      setProcessing(false);
    }
  };

  const getPaymentDetails = async (bookingId) => {
    try {
      const response = await paymentService.getPaymentDetails(bookingId);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch payment details');
      throw error;
    }
  };

  return {
    processing,
    createPayPalOrder,
    capturePayPalOrder,
    getPaymentDetails
  };
};