import { ChevronLeft, Package, Check } from 'lucide-react';
import { Order } from '../App';
import { Button } from './ui/button';

interface DeliveryConfirmScreenProps {
  order: Order;
  onConfirm: () => void;
  onBack: () => void;
}

export function DeliveryConfirmScreen({ order, onConfirm, onBack }: DeliveryConfirmScreenProps) {
  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-red-600 p-6 rounded-b-3xl shadow-lg">
        <button onClick={onBack} className="text-white mb-4">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-white mb-1">Delivery Confirmation</h2>
        <p className="text-white/80 text-sm">Order #{order.id.slice(-8)}</p>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 flex flex-col items-center justify-center">
        <div className="bg-white rounded-2xl p-8 shadow-lg max-w-sm w-full text-center">
          {/* Success Icon */}
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package size={48} className="text-green-600" />
          </div>

          <h3 className="text-gray-800 text-2xl mb-3">Order Delivered!</h3>
          <p className="text-gray-600 mb-6">
            Your fresh fruits have arrived! Please confirm that you've received your order.
          </p>

          {/* Order Summary */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
            <h4 className="text-gray-700 mb-3">Items Received:</h4>
            <div className="space-y-2">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <Check size={16} className="text-green-600" />
                  <span className="text-gray-600 text-sm">
                    {item.product.name} x{item.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Confirm Button */}
          <Button
            onClick={onConfirm}
            className="w-full bg-green-600 hover:bg-green-700 text-white rounded-full py-6 mb-3"
          >
            Yes, I Received My Order
          </Button>

          <button
            onClick={onBack}
            className="text-gray-500 text-sm"
          >
            Not yet received
          </button>
        </div>
      </div>
    </div>
  );
}
