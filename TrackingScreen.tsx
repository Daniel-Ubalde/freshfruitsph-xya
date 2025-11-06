import { ChevronLeft, Package, Check, Truck, MapPin, Clock } from 'lucide-react';
import { Order } from '../App';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Progress } from './ui/progress';

interface TrackingScreenProps {
  orders: Order[];
  onBack: () => void;
  onConfirmDelivery: (order: Order) => void;
}

export function TrackingScreen({ orders, onBack, onConfirmDelivery }: TrackingScreenProps) {
  const activeOrders = orders.filter(o => 
    o.status === 'pending' || o.status === 'accepted' || o.status === 'in-delivery'
  );
  const latestOrder = activeOrders[activeOrders.length - 1];

  const getStatusProgress = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 25;
      case 'accepted': return 50;
      case 'in-delivery': return 75;
      case 'completed': return 100;
      default: return 0;
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'Order placed, waiting for confirmation';
      case 'accepted': return 'Order confirmed, preparing your items';
      case 'in-delivery': return 'Your order is on the way!';
      case 'completed': return 'Order delivered successfully';
      case 'declined': return 'Order was declined';
      default: return '';
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500';
      case 'accepted': return 'bg-blue-500';
      case 'in-delivery': return 'bg-purple-500';
      case 'completed': return 'bg-green-500';
      case 'declined': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  if (!latestOrder) {
    return (
      <div className="h-full flex flex-col bg-gray-100">
        <div className="bg-red-600 p-6 rounded-b-3xl shadow-lg">
          <button onClick={onBack} className="text-white mb-4">
            <ChevronLeft size={24} />
          </button>
          <h2 className="text-white">Order Tracking</h2>
        </div>

        <div className="flex-1 p-6 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 text-center">
            <Package size={48} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No active orders to track</p>
          </div>
        </div>
      </div>
    );
  }

  const progress = getStatusProgress(latestOrder.status);

  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-red-600 p-6 rounded-b-3xl shadow-lg">
        <button onClick={onBack} className="text-white mb-4">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-white mb-1">Order Tracking</h2>
        <p className="text-white/80 text-sm">Order #{latestOrder.id.slice(-8)}</p>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto space-y-4">
        {/* Status Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800">Order Status</h3>
            <Badge className={latestOrder.status === 'declined' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}>
              {latestOrder.status === 'declined' ? 'Declined' : 'Active'}
            </Badge>
          </div>

          {latestOrder.status !== 'declined' && (
            <div className="mb-6">
              <Progress value={progress} className="h-2 mb-2" />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Placed</span>
                <span>Confirmed</span>
                <span>Delivery</span>
                <span>Done</span>
              </div>
            </div>
          )}

          <div className="flex items-start gap-3">
            <div className={`w-12 h-12 ${getStatusColor(latestOrder.status)} rounded-full flex items-center justify-center flex-shrink-0`}>
              {latestOrder.status === 'in-delivery' ? (
                <Truck size={24} className="text-white" />
              ) : latestOrder.status === 'completed' ? (
                <Check size={24} className="text-white" />
              ) : (
                <Package size={24} className="text-white" />
              )}
            </div>
            <div className="flex-1">
              <h4 className="text-gray-800 mb-1">{getStatusText(latestOrder.status)}</h4>
              <p className="text-gray-500 text-sm">
                Last updated: {new Date(latestOrder.updatedAt).toLocaleTimeString()}
              </p>
            </div>
          </div>
        </div>

        {/* Delivery Info */}
        {latestOrder.status !== 'declined' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-start gap-3 mb-3">
              <MapPin size={20} className="text-red-600 mt-1" />
              <div className="flex-1">
                <p className="text-gray-600 text-sm mb-1">Delivery Address</p>
                <p className="text-gray-800">{latestOrder.deliveryAddress}</p>
              </div>
            </div>
            <Separator className="my-3" />
            <div className="flex items-start gap-3">
              <Clock size={20} className="text-red-600 mt-1" />
              <div className="flex-1">
                <p className="text-gray-600 text-sm mb-1">Estimated Delivery</p>
                <p className="text-gray-800">
                  {latestOrder.status === 'in-delivery' 
                    ? '20-30 minutes' 
                    : latestOrder.status === 'accepted'
                    ? 'Today, within 1 hour'
                    : 'Waiting for confirmation'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Order Items */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h4 className="text-gray-800 mb-3">Order Items</h4>
          <div className="space-y-2">
            {latestOrder.items.map((item, idx) => {
              const itemPrice = item.unit === 'kg' && item.product.pricePerKg !== undefined
                ? item.product.pricePerKg
                : item.unit === 'pieces' && item.product.pricePerPiece !== undefined
                ? item.product.pricePerPiece
                : item.product.price;
              
              return (
                <div key={idx} className="flex justify-between">
                  <span className="text-gray-600">
                    {item.product.name} x{item.quantity} {item.unit}
                  </span>
                  <span className="text-gray-800">
                    ₱{(itemPrice * item.quantity).toFixed(2)}
                  </span>
                </div>
              );
            })}
          </div>
          <Separator className="my-3" />
          <div className="flex justify-between">
            <span className="text-gray-800">Total</span>
            <span className="text-red-600">₱{latestOrder.total.toFixed(2)}</span>
          </div>
        </div>

        {/* Confirm Delivery Button */}
        {latestOrder.status === 'in-delivery' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <button
              onClick={() => onConfirmDelivery(latestOrder)}
              className="w-full bg-green-600 hover:bg-green-700 text-white rounded-full py-4 transition-colors"
            >
              I Received My Order
            </button>
          </div>
        )}

        {/* Order History */}
        {activeOrders.length > 1 && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h4 className="text-gray-800 mb-3">Recent Orders</h4>
            <div className="space-y-2">
              {activeOrders.slice(0, -1).reverse().slice(0, 3).map((order) => (
                <div key={order.id} className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-gray-800 text-sm">Order #{order.id.slice(-8)}</p>
                    <p className="text-gray-500 text-xs">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge className={`${getStatusColor(order.status)} text-white`}>
                    {order.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
