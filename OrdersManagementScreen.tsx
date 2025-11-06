import { ChevronLeft, Package, Check, X, Truck } from 'lucide-react';
import { Order } from '../App';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';

interface OrdersManagementScreenProps {
  orders: Order[];
  onBack: () => void;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
}

export function OrdersManagementScreen({ orders, onBack, onUpdateOrderStatus }: OrdersManagementScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending');
  const activeOrders = orders.filter(o => o.status === 'accepted' || o.status === 'in-delivery');
  const completedOrders = orders.filter(o => o.status === 'completed' || o.status === 'declined');

  const getStatusBadge = (status: Order['status']) => {
    const statusConfig = {
      pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-700' },
      accepted: { label: 'Accepted', className: 'bg-blue-100 text-blue-700' },
      declined: { label: 'Declined', className: 'bg-red-100 text-red-700' },
      'in-delivery': { label: 'In Delivery', className: 'bg-purple-100 text-purple-700' },
      completed: { label: 'Completed', className: 'bg-green-100 text-green-700' }
    };
    const config = statusConfig[status];
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const OrderCard = ({ order }: { order: Order }) => (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="text-gray-800">{order.customerName}</h4>
          <p className="text-gray-500 text-sm">{order.customerEmail}</p>
          <p className="text-gray-400 text-xs mt-1">
            {new Date(order.createdAt).toLocaleDateString()} at{' '}
            {new Date(order.createdAt).toLocaleTimeString()}
          </p>
        </div>
        {getStatusBadge(order.status)}
      </div>

      <Separator className="my-3" />

      <div className="space-y-2 mb-3">
        {order.items.map((item, idx) => {
          const itemPrice = item.unit === 'kg' && item.product.pricePerKg !== undefined
            ? item.product.pricePerKg
            : item.unit === 'pieces' && item.product.pricePerPiece !== undefined
            ? item.product.pricePerPiece
            : item.product.price;
          
          return (
            <div key={idx} className="flex justify-between text-sm">
              <span className="text-gray-600">
                {item.product.name} x{item.quantity} {item.unit}
              </span>
              <span className="text-gray-800">₱{(itemPrice * item.quantity).toFixed(2)}</span>
            </div>
          );
        })}
      </div>

      <Separator className="my-3" />

      <div className="space-y-1 mb-3">
        <div className="flex items-start gap-2">
          <Package size={16} className="text-gray-400 mt-1" />
          <div className="flex-1">
            <p className="text-gray-600 text-sm">Delivery Address</p>
            <p className="text-gray-800 text-sm">{order.deliveryAddress}</p>
          </div>
        </div>
        <div className="flex justify-between items-center pt-2">
          <span className="text-gray-600">Total</span>
          <span className="text-red-600">₱{order.total.toFixed(2)}</span>
        </div>
      </div>

      {order.status === 'pending' && (
        <div className="flex gap-2 mt-4">
          <Button
            onClick={() => onUpdateOrderStatus(order.id, 'accepted')}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white"
          >
            <Check size={18} className="mr-2" />
            Accept
          </Button>
          <Button
            onClick={() => onUpdateOrderStatus(order.id, 'declined')}
            variant="outline"
            className="flex-1 border-red-600 text-red-600 hover:bg-red-50"
          >
            <X size={18} className="mr-2" />
            Decline
          </Button>
        </div>
      )}

      {order.status === 'accepted' && (
        <div className="flex gap-2 mt-4">
          <Button
            onClick={() => onUpdateOrderStatus(order.id, 'in-delivery')}
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
          >
            <Truck size={18} className="mr-2" />
            Out for Delivery
          </Button>
        </div>
      )}

      {order.status === 'in-delivery' && (
        <div className="flex gap-2 mt-4">
          <Button
            onClick={() => onUpdateOrderStatus(order.id, 'completed')}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white"
          >
            <Check size={18} className="mr-2" />
            Mark Completed
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-red-600 p-6 rounded-b-3xl shadow-lg">
        <button onClick={onBack} className="text-white mb-4">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-white mb-1">Orders Management</h2>
        <p className="text-white/80 text-sm">{orders.length} total orders</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs defaultValue="pending" className="h-full flex flex-col">
          <TabsList className="mx-6 mt-4 grid w-auto grid-cols-3 bg-white rounded-xl">
            <TabsTrigger value="pending" className="relative">
              Pending
              {pendingOrders.length > 0 && (
                <Badge className="ml-2 bg-red-600 text-white h-5 min-w-5 p-1">
                  {pendingOrders.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="flex-1 p-6 overflow-y-auto space-y-3 mt-0">
            {pendingOrders.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center">
                <Package size={48} className="text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No pending orders</p>
              </div>
            ) : (
              pendingOrders.map((order) => <OrderCard key={order.id} order={order} />)
            )}
          </TabsContent>

          <TabsContent value="active" className="flex-1 p-6 overflow-y-auto space-y-3 mt-0">
            {activeOrders.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center">
                <Package size={48} className="text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No active orders</p>
              </div>
            ) : (
              activeOrders.map((order) => <OrderCard key={order.id} order={order} />)
            )}
          </TabsContent>

          <TabsContent value="history" className="flex-1 p-6 overflow-y-auto space-y-3 mt-0">
            {completedOrders.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center">
                <Package size={48} className="text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No order history</p>
              </div>
            ) : (
              completedOrders.map((order) => <OrderCard key={order.id} order={order} />)
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
