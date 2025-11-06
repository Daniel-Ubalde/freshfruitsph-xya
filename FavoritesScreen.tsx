import { useState, useEffect } from 'react';
import { ChevronLeft, Heart, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Product } from '../App';

interface FavoritesScreenProps {
  favorites: Set<string>;
  onBack: () => void;
  onProductClick: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
}

export function FavoritesScreen({ 
  favorites, 
  onBack, 
  onProductClick,
  onToggleFavorite 
}: FavoritesScreenProps) {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    loadProducts();
    
    const handleProductsUpdate = () => {
      loadProducts();
    };
    
    window.addEventListener('freshly-products-update', handleProductsUpdate);
    return () => {
      window.removeEventListener('freshly-products-update', handleProductsUpdate);
    };
  }, []);

  const loadProducts = () => {
    const stored = localStorage.getItem('freshly_products');
    if (stored) {
      setProducts(JSON.parse(stored));
    }
  };

  const favoriteProducts = products.filter(p => favorites.has(p.id));

  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-red-600 p-4 sm:p-6 rounded-b-3xl flex items-center justify-between">
        <button onClick={onBack} className="text-white">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-white">Favorites</h2>
        <div className="w-6" />
      </div>

      {/* Content */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
        {favoriteProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center">
            <Heart size={48} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No favorites yet</p>
            <p className="text-gray-400 text-sm mt-1">
              Start adding fruits to your favorites!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {favoriteProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl p-4 flex gap-4 items-center cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => onProductClick(product)}
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="text-gray-800">{product.name}</h4>
                  <p className="text-gray-500 text-sm truncate">{product.description}</p>
                  <div className="mt-1 space-y-1">
                    {product.pricePerKg && (
                      <p className="text-red-600 text-sm">₱{product.pricePerKg.toFixed(2)}/kg</p>
                    )}
                    {product.pricePerPiece && (
                      <p className="text-red-600 text-sm">₱{product.pricePerPiece.toFixed(2)}/pc</p>
                    )}
                  </div>
                  {(product.stockKg !== undefined || product.stockPieces !== undefined) && (
                    <div className="text-gray-400 text-xs mt-1">
                      {product.stockKg !== undefined && <span>{product.stockKg} kg</span>}
                      {product.stockKg !== undefined && product.stockPieces !== undefined && <span> | </span>}
                      {product.stockPieces !== undefined && <span>{product.stockPieces} pc</span>}
                    </div>
                  )}
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(product.id);
                  }}
                  className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0"
                >
                  <X size={20} className="text-red-600" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
