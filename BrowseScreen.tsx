import { useState, useEffect } from 'react';
import { Search, ShoppingCart, User, Heart, Settings, Package } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Product, User as UserType, Screen } from '../App';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface BrowseScreenProps {
  user: UserType | null;
  onProductClick: (product: Product) => void;
  onCartClick: () => void;
  onAccountClick: () => void;
  onFavoritesClick: () => void;
  cartCount: number;
  favorites: Set<string>;
  onToggleFavorite: (productId: string) => void;
  pendingOrdersCount: number;
  onNavigate: (screen: Screen) => void;
}

export function BrowseScreen({ 
  user,
  onProductClick, 
  onCartClick, 
  onAccountClick,
  onFavoritesClick,
  cartCount,
  favorites,
  onToggleFavorite,
  pendingOrdersCount,
  onNavigate
}: BrowseScreenProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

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
    } else {
      // Initialize default products
      const defaultProducts: Product[] = [
        { id: '1', name: 'Fresh Strawberries', price: 250, pricePerKg: 250, pricePerPiece: 15, image: 'https://images.unsplash.com/photo-1543528176-61b239494933?w=400&q=80', description: 'Sweet and juicy strawberries', category: 'Berries', unit: 'kg', stockKg: 50, stockPieces: 200 },
        { id: '2', name: 'Organic Bananas', price: 80, pricePerKg: 80, pricePerPiece: 8, image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400&q=80', description: 'Fresh organic bananas', category: 'Tropical', unit: 'pieces', stockKg: 25, stockPieces: 100 },
        { id: '3', name: 'Red Apples', price: 120, pricePerKg: 120, pricePerPiece: 12, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&q=80', description: 'Crisp red apples', category: 'Apples', unit: 'pieces', stockKg: 30, stockPieces: 75 },
        { id: '4', name: 'Blueberries', price: 350, pricePerKg: 350, pricePerPiece: 20, image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=400&q=80', description: 'Fresh blueberries', category: 'Berries', unit: 'kg', stockKg: 30, stockPieces: 150 },
        { id: '5', name: 'Oranges', price: 100, pricePerKg: 100, pricePerPiece: 10, image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400&q=80', description: 'Juicy oranges', category: 'Citrus', unit: 'pieces', stockKg: 20, stockPieces: 60 },
        { id: '6', name: 'Grapes', price: 200, pricePerKg: 200, pricePerPiece: 18, image: 'https://images.unsplash.com/photo-1599819177338-d0ec814a68b5?w=400&q=80', description: 'Sweet grapes', category: 'Berries', unit: 'kg', stockKg: 40, stockPieces: 180 }
      ];
      localStorage.setItem('freshly_products', JSON.stringify(defaultProducts));
      setProducts(defaultProducts);
    }
  };

  const getFilteredProducts = () => {
    if (selectedCategory === 'All') {
      return products;
    }
    
    if (selectedCategory === 'Popular') {
      // Show products with highest ratings, or all if no ratings
      return [...products].sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
    }
    
    return products.filter(p => p.category === selectedCategory);
  };

  const filteredProducts = getFilteredProducts();

  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-red-600 p-4 sm:p-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div>
            <p className="text-white/90 text-sm">Welcome</p>
            <h2 className="text-white">{user?.name || 'Guest'}</h2>
            {user?.accountType === 'work' && (
              <Badge className="mt-1 bg-white/20 text-white border-white/30">
                Staff Account
              </Badge>
            )}
          </div>
          <div className="flex gap-2 sm:gap-3">
            {user?.accountType === 'work' && (
              <>
                <button 
                  onClick={() => onNavigate('orders-management')}
                  className="w-9 h-9 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center relative"
                >
                  <Package size={18} className="text-white sm:w-5 sm:h-5" />
                  {pendingOrdersCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 bg-yellow-500 text-white rounded-full min-w-5 h-5 flex items-center justify-center p-1 text-xs">
                      {pendingOrdersCount}
                    </Badge>
                  )}
                </button>
                <button 
                  onClick={() => onNavigate('product-management')}
                  className="w-9 h-9 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center"
                >
                  <Settings size={18} className="text-white sm:w-5 sm:h-5" />
                </button>
              </>
            )}
            <button 
              onClick={onFavoritesClick}
              className="w-9 h-9 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center"
            >
              <Heart size={18} className="text-white sm:w-5 sm:h-5" />
            </button>
            <button 
              onClick={onAccountClick}
              className="w-9 h-9 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center"
            >
              <User size={18} className="text-white sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search fruits..."
            className="w-full bg-white rounded-full py-3 pl-12 pr-4 text-sm"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 sm:px-6 py-4">
        <h3 className="text-gray-700 mb-3">Let's Browse!</h3>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {['All', 'Popular', 'Citrus', 'Berries', 'Tropical'].map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full whitespace-nowrap ${
                category === selectedCategory 
                  ? 'bg-red-600 text-white' 
                  : 'bg-white text-gray-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="flex-1 px-4 sm:px-6 pb-20 overflow-y-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl p-4 shadow-sm relative cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => onProductClick(product)}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(product.id);
                }}
                className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm z-[5]"
              >
                <Heart
                  size={16}
                  className={favorites.has(product.id) ? 'fill-red-600 text-red-600' : 'text-gray-400'}
                />
              </button>
              <div className="aspect-square mb-3 relative">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <h4 className="text-gray-800 mb-1">{product.name}</h4>
              <div className="space-y-1">
                {product.pricePerKg && (
                  <p className="text-red-600 text-sm">₱{product.pricePerKg.toFixed(2)}/kg</p>
                )}
                {product.pricePerPiece && (
                  <p className="text-red-600 text-sm">₱{product.pricePerPiece.toFixed(2)}/pc</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-red-600 rounded-t-3xl py-3 sm:py-4 px-4 sm:px-8 max-w-md lg:max-w-lg xl:max-w-xl mx-auto z-10 shadow-2xl">
        <div className="flex justify-around items-center">
          <button className="text-white flex flex-col items-center gap-1">
            <Search size={20} className="sm:w-6 sm:h-6" />
            <span className="text-xs">Browse</span>
          </button>
          <button 
            onClick={onCartClick}
            className="text-white flex flex-col items-center gap-1 relative"
          >
            <ShoppingCart size={20} className="sm:w-6 sm:h-6" />
            {cartCount > 0 && (
              <Badge className="absolute -top-1 -right-2 bg-white text-red-600 rounded-full min-w-5 h-5 flex items-center justify-center p-1">
                {cartCount}
              </Badge>
            )}
            <span className="text-xs">Cart</span>
          </button>
          <button 
            onClick={onAccountClick}
            className="text-white flex flex-col items-center gap-1"
          >
            <User size={20} className="sm:w-6 sm:h-6" />
            <span className="text-xs">Account</span>
          </button>
        </div>
      </div>
    </div>
  );
}
