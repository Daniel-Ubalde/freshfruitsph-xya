import { useState } from 'react';
import { ChevronLeft, CreditCard, Wallet, MapPin } from 'lucide-react';
import { CartItem, SavedLocation, User, Order } from '../App';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface CheckoutScreenProps {
  cart: CartItem[];
  user: User | null;
  savedLocations: SavedLocation[];
  onBack: () => void;
  onComplete: (order: Order) => void;
}

export function CheckoutScreen({ cart, user, savedLocations, onBack, onComplete }: CheckoutScreenProps) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | null>(null);
  const [cardNumber, setCardNumber] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [customAddress, setCustomAddress] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const delivery = 2.50;
  const total = subtotal + delivery;

  const handleComplete = () => {
    if (!paymentMethod) {
      alert('Please select a payment method');
      return;
    }
    if (!selectedLocation && !customAddress) {
      alert('Please select or enter a delivery address');
      return;
    }

    // Check stock availability
    const outOfStock = cart.find(item => 
      item.product.stock !== undefined && item.quantity > item.product.stock
    );
    if (outOfStock) {
      alert(`${outOfStock.product.name} only has ${outOfStock.product.stock} items in stock. Please adjust your cart.`);
      return;
    }

    // Get address
    let deliveryAddress = customAddress;
    if (selectedLocation && !customAddress) {
      const location = savedLocations.find(l => l.id === selectedLocation);
      if (location) {
        deliveryAddress = location.address;
      }
    }

    // Create order
    const order: Order = {
      id: Date.now().toString(),
      customerEmail: user?.email || 'guest@freshly.com',
      customerName: user?.name || 'Guest',
      items: cart,
      deliveryAddress,
      paymentMethod: paymentMethod === 'card' ? 'Credit Card' : 'PayPal',
      total,
      status: 'pending',
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    alert('Order placed successfully!');
    setTimeout(() => {
      onComplete(order);
    }, 500);
  };

  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-red-600 p-4 sm:p-6 rounded-b-3xl flex items-center justify-between">
        <button onClick={onBack} className="text-white">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-white">Checkout</h2>
        <div className="w-6" />
      </div>

      {/* Form */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
        {/* Address */}
        <div className="bg-white rounded-2xl p-4">
          <label className="text-gray-600 text-sm mb-3 block">Delivery Address</label>
          
          {savedLocations.length > 0 && (
            <div className="mb-3">
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="border-gray-200">
                  <SelectValue placeholder="Choose a saved location" />
                </SelectTrigger>
                <SelectContent>
                  {savedLocations.map((loc) => (
                    <SelectItem key={loc.id} value={loc.id}>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{loc.label} - {loc.address}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-gray-400 text-xs mt-2 text-center">or</p>
            </div>
          )}
          
          <Input
            type="text"
            value={customAddress}
            onChange={(e) => setCustomAddress(e.target.value)}
            placeholder="Enter a new address"
            className="border-gray-200"
          />
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl p-4">
          <label className="text-gray-500 text-sm mb-3 block">Payment method</label>
          
          <button
            onClick={() => setPaymentMethod('card')}
            className={`w-full flex items-center justify-between p-4 rounded-xl mb-2 transition-colors ${
              paymentMethod === 'card'
                ? 'bg-red-50 border-2 border-red-600'
                : 'bg-gray-50 border-2 border-transparent'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <CreditCard size={20} className="text-red-600" />
              </div>
              <span className="text-gray-800">Credit Card</span>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 ${
              paymentMethod === 'card' 
                ? 'border-red-600 bg-red-600' 
                : 'border-gray-300'
            }`}>
              {paymentMethod === 'card' && (
                <div className="w-full h-full rounded-full bg-white scale-50" />
              )}
            </div>
          </button>

          <button
            onClick={() => setPaymentMethod('paypal')}
            className={`w-full flex items-center justify-between p-4 rounded-xl transition-colors ${
              paymentMethod === 'paypal'
                ? 'bg-red-50 border-2 border-red-600'
                : 'bg-gray-50 border-2 border-transparent'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Wallet size={20} className="text-blue-600" />
              </div>
              <span className="text-gray-800">PayPal</span>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 ${
              paymentMethod === 'paypal' 
                ? 'border-red-600 bg-red-600' 
                : 'border-gray-300'
            }`}>
              {paymentMethod === 'paypal' && (
                <div className="w-full h-full rounded-full bg-white scale-50" />
              )}
            </div>
          </button>
        </div>

        {/* Card Details */}
        {paymentMethod === 'card' && (
          <div className="bg-white rounded-2xl p-4">
            <label className="text-gray-500 text-sm mb-2 block">Card Number</label>
            <Input
              type="text"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              placeholder="1234 5678 9012 3456"
              className="border-gray-200"
            />
          </div>
        )}

        {/* Summary */}
        <div className="bg-white rounded-2xl p-4 space-y-2">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>₱{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Delivery</span>
            <span>₱{delivery.toFixed(2)}</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span>Total</span>
            <span className="text-red-600">₱{total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Complete Button */}
      <div className="p-6 bg-white border-t">
        <Button
          onClick={handleComplete}
          className="w-full bg-red-600 hover:bg-red-700 text-white rounded-full py-6"
        >
          Complete Order
        </Button>
      </div>
    </div>
  );
}
