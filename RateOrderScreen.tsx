import { useState } from 'react';
import { Star, ChevronLeft } from 'lucide-react';
import { Order } from '../App';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';

interface RateOrderScreenProps {
  order: Order;
  onSubmitRating: (productId: string, rating: number, comment: string) => void;
  onSkip: () => void;
  onComplete: () => void;
}

export function RateOrderScreen({ order, onSubmitRating, onSkip, onComplete }: RateOrderScreenProps) {
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');

  const currentItem = order.items[currentItemIndex];
  const isLastItem = currentItemIndex === order.items.length - 1;

  const handleSubmit = () => {
    if (rating > 0) {
      onSubmitRating(currentItem.product.id, rating, comment);
    }

    if (isLastItem) {
      onComplete();
    } else {
      setCurrentItemIndex(prev => prev + 1);
      setRating(0);
      setHoveredRating(0);
      setComment('');
    }
  };

  const handleSkipItem = () => {
    if (isLastItem) {
      onComplete();
    } else {
      setCurrentItemIndex(prev => prev + 1);
      setRating(0);
      setHoveredRating(0);
      setComment('');
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-red-600 p-6 rounded-b-3xl shadow-lg">
        <button onClick={onSkip} className="text-white mb-4">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-white mb-1">Rate Your Products</h2>
        <p className="text-white/80 text-sm">
          Item {currentItemIndex + 1} of {order.items.length}
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
          {/* Product Info */}
          <div className="text-center mb-6">
            <h3 className="text-gray-800 text-xl mb-2">{currentItem.product.name}</h3>
            <p className="text-gray-600 text-sm">How would you rate this product?</p>
          </div>

          {/* Star Rating */}
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  size={40}
                  className={
                    star <= (hoveredRating || rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }
                />
              </button>
            ))}
          </div>

          {/* Rating Text */}
          {rating > 0 && (
            <p className="text-center text-gray-600 mb-4">
              {rating === 5 && '⭐ Excellent!'}
              {rating === 4 && '😊 Great!'}
              {rating === 3 && '🙂 Good'}
              {rating === 2 && '😐 Fair'}
              {rating === 1 && '😞 Poor'}
            </p>
          )}

          {/* Comment */}
          <div className="mb-6">
            <label className="text-gray-700 text-sm mb-2 block">
              Share your experience (optional)
            </label>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What did you like or dislike about this product?"
              className="min-h-24 resize-none"
            />
          </div>

          {/* Progress Indicator */}
          <div className="flex gap-2 mb-6">
            {order.items.map((_, idx) => (
              <div
                key={idx}
                className={`flex-1 h-1 rounded-full ${
                  idx < currentItemIndex
                    ? 'bg-green-500'
                    : idx === currentItemIndex
                    ? 'bg-red-600'
                    : 'bg-gray-200'
                }`}
              />
            ))}
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <Button
              onClick={handleSubmit}
              disabled={rating === 0}
              className="w-full bg-red-600 hover:bg-red-700 text-white rounded-full py-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLastItem ? 'Submit & Complete' : 'Next Product'}
            </Button>

            <button
              onClick={handleSkipItem}
              className="w-full text-gray-500 text-sm py-2"
            >
              Skip this product
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
