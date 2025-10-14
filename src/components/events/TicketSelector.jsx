import React from 'react';
import { formatCurrency } from '../../utils/format';
import { Minus, Plus } from 'lucide-react';

const TicketSelector = ({ ticketTypes, onTicketChange }) => {
  const [quantities, setQuantities] = React.useState({});

  const handleQuantityChange = (ticketType, newQuantity) => {
    const available = ticketType.quantity - ticketType.sold;
    
    if (newQuantity < 0) return;
    if (newQuantity > available) return;

    const newQuantities = {
      ...quantities,
      [ticketType.name]: newQuantity
    };
    
    setQuantities(newQuantities);
    onTicketChange(ticketType.name, newQuantity);
  };

  const getAvailableTickets = (ticketType) => {
    return ticketType.quantity - ticketType.sold;
  };

  return (
    <div className="space-y-4">
      {ticketTypes.map((ticketType) => {
        const available = getAvailableTickets(ticketType);
        const quantity = quantities[ticketType.name] || 0;

        return (
          <div key={ticketType.name} className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-semibold text-gray-900 capitalize">
                  {ticketType.name.replace('-', ' ')}
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  {ticketType.description}
                </p>
                <p className="text-lg font-bold text-primary-600 mt-2">
                  {formatCurrency(ticketType.price)}
                </p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">
                  {available} available
                </div>
              </div>
            </div>

            {available > 0 ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => handleQuantityChange(ticketType, quantity - 1)}
                    disabled={quantity === 0}
                    className="p-1 rounded-full border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(ticketType, quantity + 1)}
                    disabled={quantity >= available}
                    className="p-1 rounded-full border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                {quantity > 0 && (
                  <div className="text-sm font-medium text-gray-900">
                    {formatCurrency(ticketType.price * quantity)}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-2">
                <span className="text-red-600 text-sm font-medium">Sold Out</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default TicketSelector;