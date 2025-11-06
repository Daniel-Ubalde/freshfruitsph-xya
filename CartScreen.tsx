import { ChevronLeft, Plus, Minus, Trash2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { CartItem } from '../App';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

interface CartScreenProps {
  cart: CartItem[];
  onBack: () => void;
  onUpdateQuantity: (productId: string, quantity: number, unit: 'kg' | 'pieces') => void;
  onCheckout: () => void;
}

export function CartScreen({ cart, onBack, onUpdateQuantity, onCheckout }: CartScreenProps) {
  const getItemPrice = (item: CartItem) => {
    if (item.unit === 'kg' && item.product.pricePerKg !== undefined) {
      return item.product.pricePerKg;
    }
    if (item.unit === 'pieces' && item.product.pricePerPiece !== undefined) {
      return item.product.pricePerPiece;
    }
    return item.product.price; // Fallback
  };

  const getItemStock = (item: CartItem) => {
    if (item.unit === 'kg' && item.product.stockKg !== undefined) {
      return item.product.stockKg;
    }
    if (item.unit === 'pieces' && item.product.stockPieces !== undefined) {
      return item.product.stockPieces;
    }
    return item.product.stock;
  };

  const subtotal = cart.reduce((sum, item) => sum + getItemPrice(item) * item.quantity, 0);
  const delivery = 50;
  const discount = 0;
  const total = subtotal + delivery - discount;

  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-red-600 p-4 sm:p-6 rounded-b-3xl flex items-center justify-between">
        <button onClick={onBack} className="text-white">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-white">Cart</h2>
        <div className="w-6" />
      </div>

      {/* Cart Items */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
        {cart.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center">
            <p className="text-gray-500">Your cart is empty</p>
          </div>
        ) : (
          <div className="space-y-3">
            {cart.map((item, idx) => {
              const itemPrice = getItemPrice(item);
              const itemStock = getItemStock(item);
              return (
                <div key={`${item.product.id}-${item.unit}-${idx}`} className="bg-white rounded-2xl p-4 flex gap-4">
                  <div className="w-20 h-20 flex-shrink-0">
                    <ImageWithFallback
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-gray-800">{item.product.name}</h4>
                      <p className="text-red-600">₱{itemPrice.toFixed(2)}/{item.unit}</p>
                      {itemStock !== undefined && (
                        <p className="text-gray-400 text-xs">Stock: {itemStock} {item.unit}</p>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1, item.unit)}
                        className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center"
                      >
                        {item.quantity === 1 ? (
                          <Trash2 size={14} className="text-red-600" />
                        ) : (
                          <Minus size={14} className="text-red-600" />
                        )}
                      </button>
                      <span className="text-gray-800 min-w-6 text-center">{item.quantity} {item.unit}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1, item.unit)}
                        className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={itemStock !== undefined && item.quantity >= itemStock}
                      >
                        <Plus size={14} className="text-red-600" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex flex-col justify-between items-end">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, 0, item.unit)}
                      className="text-gray-400 hover:text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>
                    <p className="text-red-600">₱{(itemPrice * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Summary */}
      {cart.length > 0 && (
        <div className="bg-white border-t p-6 space-y-3">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>₱{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Delivery</span>
            <span>₱{delivery.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Discount</span>
            <span>-₱{discount.toFixed(2)}</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span>Total</span>
            <span className="text-red-600">₱{total.toFixed(2)}</span>
          </div>
          
          <Button
            onClick={onCheckout}
            className="w-full bg-red-600 hover:bg-red-700 text-white rounded-full py-6 mt-4"
          >
            Checkout
          </Button>
        </div>
      )}
    </div>
  );
}
