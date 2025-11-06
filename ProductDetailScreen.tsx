import { useState } from 'react';
import { ChevronLeft, Heart, Plus, Minus, Star, ArrowLeftRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Product } from '../App';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

interface ProductDetailScreenProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (quantity: number, unit: 'kg' | 'pieces') => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function ProductDetailScreen({ 
  product, 
  onBack, 
  onAddToCart,
  isFavorite,
  onToggleFavorite
}: ProductDetailScreenProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedUnit, setSelectedUnit] = useState<'kg' | 'pieces'>(product.unit);

  // Determine if product supports both units
  const hasBothUnits = product.pricePerKg !== undefined && product.pricePerPiece !== undefined;
  
  // Get current price based on selected unit
  const getCurrentPrice = () => {
    if (selectedUnit === 'kg' && product.pricePerKg !== undefined) {
      return product.pricePerKg;
    }
    if (selectedUnit === 'pieces' && product.pricePerPiece !== undefined) {
      return product.pricePerPiece;
    }
    return product.price; // Fallback to old price field
  };

  // Get current stock based on selected unit
  const getCurrentStock = () => {
    if (selectedUnit === 'kg' && product.stockKg !== undefined) {
      return product.stockKg;
    }
    if (selectedUnit === 'pieces' && product.stockPieces !== undefined) {
      return product.stockPieces;
    }
    return product.stock !== undefined ? product.stock : 999;
  };

  const currentPrice = getCurrentPrice();
  const maxStock = getCurrentStock();
  
  const incrementQuantity = () => setQuantity(q => Math.min(q + 1, maxStock));
  const decrementQuantity = () => setQuantity(q => Math.max(1, q - 1));
  
  const toggleUnit = () => {
    setSelectedUnit(prev => prev === 'kg' ? 'pieces' : 'kg');
    setQuantity(1); // Reset quantity when switching units
  };

  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-red-600 p-4 sm:p-6 flex items-center justify-between">
        <button onClick={onBack} className="text-white">
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={onToggleFavorite}
          className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
        >
          <Heart 
            size={20} 
            className={isFavorite ? 'fill-white text-white' : 'text-white'}
          />
        </button>
      </div>

      {/* Product Image */}
      <div className="bg-white p-4 sm:p-8 flex justify-center">
        <div className="w-48 h-48 sm:w-64 sm:h-64 relative">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
      </div>

      {/* Product Details */}
      <div className="flex-1 bg-gray-100 p-4 sm:p-6 overflow-y-auto">
        <div className="bg-white rounded-2xl p-6 mb-4">
          <h1 className="text-red-600 text-3xl mb-2">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          
          {/* Ratings Display */}
          {product.averageRating && product.averageRating > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className={
                      star <= Math.round(product.averageRating!)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }
                  />
                ))}
              </div>
              <span className="text-gray-600 text-sm">
                {product.averageRating.toFixed(1)} ({product.ratings?.length || 0} {product.ratings?.length === 1 ? 'review' : 'reviews'})
              </span>
            </div>
          )}
          
          <div className="space-y-3">
            {/* Unit Switcher */}
            {hasBothUnits && (
              <div className="flex items-center justify-center">
                <button
                  onClick={toggleUnit}
                  className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-full hover:bg-red-100 transition-colors"
                >
                  <ArrowLeftRight size={16} />
                  <span className="text-sm">
                    Switch to {selectedUnit === 'kg' ? 'Pieces' : 'Kilograms'}
                  </span>
                </button>
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Price</p>
                <p className="text-red-600 text-2xl">₱{currentPrice.toFixed(2)}/{selectedUnit}</p>
                {maxStock < 999 && (
                  <p className="text-gray-500 text-sm mt-1">Stock: {maxStock} {selectedUnit} available</p>
                )}
              </div>
              
              <div className="flex items-center gap-3 bg-gray-100 rounded-full px-4 py-2">
                <button
                  onClick={decrementQuantity}
                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm"
                >
                  <Minus size={16} className="text-red-600" />
                </button>
                <span className="text-gray-800 min-w-8 text-center">{quantity}</span>
                <button
                  onClick={incrementQuantity}
                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm"
                >
                  <Plus size={16} className="text-red-600" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        {product.ratings && product.ratings.length > 0 && (
          <div className="bg-white rounded-2xl p-6 mb-4">
            <h3 className="text-gray-800 mb-4">Customer Reviews</h3>
            <div className="space-y-4">
              {product.ratings.slice(-5).reverse().map((review, idx) => (
                <div key={idx}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={14}
                          className={
                            star <= review.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }
                        />
                      ))}
                    </div>
                    <span className="text-gray-700 text-sm">{review.userName}</span>
                  </div>
                  {review.comment && (
                    <p className="text-gray-600 text-sm">{review.comment}</p>
                  )}
                  <p className="text-gray-400 text-xs mt-1">
                    {new Date(review.date).toLocaleDateString()}
                  </p>
                  {idx < product.ratings!.length - 1 && <Separator className="mt-4" />}
                </div>
              ))}
            </div>
          </div>
        )}

        <Button
          onClick={() => onAddToCart(quantity, selectedUnit)}
          className="w-full bg-red-600 hover:bg-red-700 text-white rounded-full py-6 mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={maxStock === 0}
        >
          {maxStock === 0 ? 'Out of Stock' : `Add ${quantity} ${selectedUnit} to Cart`}
        </Button>
      </div>
    </div>
  );
}
