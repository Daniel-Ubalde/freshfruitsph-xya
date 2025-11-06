import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { LoginScreen } from './components/LoginScreen';
import { RegisterScreen } from './components/RegisterScreen';
import { BrowseScreen } from './components/BrowseScreen';
import { ProductDetailScreen } from './components/ProductDetailScreen';
import { CartScreen } from './components/CartScreen';
import { CheckoutScreen } from './components/CheckoutScreen';
import { AccountScreen } from './components/AccountScreen';
import { FavoritesScreen } from './components/FavoritesScreen';
import { LocationsScreen } from './components/LocationsScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { ProductManagementScreen } from './components/ProductManagementScreen';
import { OrdersManagementScreen } from './components/OrdersManagementScreen';
import { TrackingScreen } from './components/TrackingScreen';
import { DeliveryConfirmScreen } from './components/DeliveryConfirmScreen';
import { RateOrderScreen } from './components/RateOrderScreen';

export type Product = {
  id: string;
  name: string;
  price: number; // Deprecated: kept for backward compatibility
  pricePerKg?: number;
  pricePerPiece?: number;
  image: string;
  description: string;
  category: string;
  unit: 'kg' | 'pieces'; // Current/default unit for display
  stock?: number;
  stockKg?: number;
  stockPieces?: number;
  ratings?: { rating: number; comment: string; userName: string; date: number }[];
  averageRating?: number;
};

export type CartItem = {
  product: Product;
  quantity: number;
  unit: 'kg' | 'pieces'; // Track which unit was selected for this cart item
};

export type UserAccount = {
  email: string;
  password: string;
  name: string;
  accountType: 'customer' | 'work';
};

export type User = {
  email: string;
  name: string;
  accountType: 'customer' | 'work';
};

export type UserPreferences = {
  pushNotifications: boolean;
  promotionalOffers: boolean;
  language: string;
};

export type SavedLocation = {
  id: string;
  label: string;
  address: string;
};

export type Order = {
  id: string;
  customerEmail: string;
  customerName: string;
  items: CartItem[];
  deliveryAddress: string;
  paymentMethod: string;
  total: number;
  status: 'pending' | 'accepted' | 'declined' | 'in-delivery' | 'completed';
  createdAt: number;
  updatedAt: number;
};

export type Screen = 
  | 'welcome'
  | 'login'
  | 'register'
  | 'browse'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'account'
  | 'favorites'
  | 'locations'
  | 'settings'
  | 'product-management'
  | 'orders-management'
  | 'tracking'
  | 'delivery-confirm'
  | 'rate-order';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [user, setUser] = useState<User | null>(null);
  const [savedLocations, setSavedLocations] = useState<SavedLocation[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [pendingOrdersCount, setPendingOrdersCount] = useState(0);
  const [orderToConfirm, setOrderToConfirm] = useState<Order | null>(null);
  const [userPreferences, setUserPreferences] = useState<UserPreferences>({
    pushNotifications: true,
    promotionalOffers: true,
    language: 'English'
  });

  // Initialize accounts with preset admin account (only if no accounts exist)
  const initializeAccounts = () => {
    try {
      const stored = localStorage.getItem('freshly_accounts');
      if (!stored || stored === 'undefined' || stored === 'null') {
        const adminAccount: UserAccount = {
          email: 'mwubalde73@yahoo.com',
          password: 'OnlyMine1973',
          name: 'Mera Ubalde',
          accountType: 'work'
        };
        localStorage.setItem('freshly_accounts', JSON.stringify([adminAccount]));
        console.log('Initialized admin account');
      } else {
        console.log('Accounts already exist:', JSON.parse(stored).length);
      }
    } catch (error) {
      console.error('Error initializing accounts:', error);
    }
  };

  // Load accounts from localStorage
  const getAccounts = (): UserAccount[] => {
    try {
      const stored = localStorage.getItem('freshly_accounts');
      if (!stored || stored === 'undefined' || stored === 'null') {
        const adminAccount: UserAccount = {
          email: 'mwubalde73@yahoo.com',
          password: 'OnlyMine1973',
          name: 'Mera Ubalde',
          accountType: 'work'
        };
        return [adminAccount];
      }
      return JSON.parse(stored);
    } catch (error) {
      console.error('Error getting accounts:', error);
      return [];
    }
  };

  const saveAccount = (account: UserAccount) => {
    try {
      const accounts = getAccounts();
      accounts.push(account);
      localStorage.setItem('freshly_accounts', JSON.stringify(accounts));
      console.log('Account saved. Total accounts:', accounts.length);
    } catch (error) {
      console.error('Error saving account:', error);
    }
  };

  const updateAccount = (email: string, updates: Partial<UserAccount>) => {
    try {
      const accounts = getAccounts();
      const updatedAccounts = accounts.map(acc => 
        acc.email === email ? { ...acc, ...updates } : acc
      );
      localStorage.setItem('freshly_accounts', JSON.stringify(updatedAccounts));
      
      // Update current user if it's the same account
      if (user && user.email === email) {
        const updatedAccount = updatedAccounts.find(acc => acc.email === email);
        if (updatedAccount) {
          const updatedUser: User = {
            email: updatedAccount.email,
            name: updatedAccount.name,
            accountType: updatedAccount.accountType
          };
          setUser(updatedUser);
          localStorage.setItem('freshly_current_user', JSON.stringify(updatedUser));
        }
      }
      
      console.log('Account updated:', email);
      return true;
    } catch (error) {
      console.error('Error updating account:', error);
      return false;
    }
  };

  // Generate daily code based on current date
  const getDailyCode = (): string => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1; // 0-indexed
    const day = today.getDate();
    
    // Generate a code based on the date
    const code = ((year * 13 + month * 31 + day * 7) % 9000) + 1000;
    return code.toString();
  };

  // Load persisted state on mount
  useEffect(() => {
    // Initialize accounts with preset admin
    initializeAccounts();

    // Load user session
    const storedUser = localStorage.getItem('freshly_current_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setCurrentScreen('browse');
    }

    // Load cart
    const storedCart = localStorage.getItem('freshly_cart');
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }

    // Load favorites
    const storedFavorites = localStorage.getItem('freshly_favorites');
    if (storedFavorites) {
      setFavorites(new Set(JSON.parse(storedFavorites)));
    }
  }, []);

  // Load user preferences when user logs in
  useEffect(() => {
    if (user) {
      const storedPrefs = localStorage.getItem(`freshly_preferences_${user.email}`);
      if (storedPrefs) {
        setUserPreferences(JSON.parse(storedPrefs));
      }
    }
  }, [user]);

  // Save user preferences when they change
  useEffect(() => {
    if (user) {
      localStorage.setItem(`freshly_preferences_${user.email}`, JSON.stringify(userPreferences));
    }
  }, [userPreferences, user]);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('freshly_cart', JSON.stringify(cart));
  }, [cart]);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('freshly_favorites', JSON.stringify(Array.from(favorites)));
  }, [favorites]);

  // Load saved locations and orders from localStorage
  useEffect(() => {
    if (user) {
      const stored = localStorage.getItem(`freshly_locations_${user.email}`);
      if (stored) {
        setSavedLocations(JSON.parse(stored));
      }

      // Load orders
      loadOrders();
    }
  }, [user]);

  // Listen for order updates
  useEffect(() => {
    const handleStorageChange = () => {
      if (user) {
        loadOrders();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('freshly-order-update', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('freshly-order-update', handleStorageChange);
    };
  }, [user]);

  const loadOrders = () => {
    const storedOrders = localStorage.getItem('freshly_orders');
    if (storedOrders) {
      const allOrders: Order[] = JSON.parse(storedOrders);
      
      if (user?.accountType === 'work') {
        setOrders(allOrders);
        setPendingOrdersCount(allOrders.filter(o => o.status === 'pending').length);
      } else if (user) {
        const myOrders = allOrders.filter(o => o.customerEmail === user.email);
        setOrders(myOrders);
      }
    }
  };

  const saveOrder = (order: Order) => {
    const storedOrders = localStorage.getItem('freshly_orders');
    const allOrders: Order[] = storedOrders ? JSON.parse(storedOrders) : [];
    allOrders.push(order);
    localStorage.setItem('freshly_orders', JSON.stringify(allOrders));
    
    // Trigger custom event for real-time updates
    window.dispatchEvent(new Event('freshly-order-update'));
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    const storedOrders = localStorage.getItem('freshly_orders');
    if (storedOrders) {
      const allOrders: Order[] = JSON.parse(storedOrders);
      const updatedOrders = allOrders.map(o => 
        o.id === orderId ? { ...o, status, updatedAt: Date.now() } : o
      );
      localStorage.setItem('freshly_orders', JSON.stringify(updatedOrders));
      window.dispatchEvent(new Event('freshly-order-update'));
    }
  };

  const navigateTo = (screen: Screen, product?: Product) => {
    if (product) {
      setSelectedProduct(product);
    }
    setCurrentScreen(screen);
  };

  const addToCart = (product: Product, quantity: number = 1, unit: 'kg' | 'pieces' = product.unit) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id && item.unit === unit);
      
      // Get max stock for the selected unit
      let maxStock = 999;
      if (unit === 'kg' && product.stockKg !== undefined) {
        maxStock = product.stockKg;
      } else if (unit === 'pieces' && product.stockPieces !== undefined) {
        maxStock = product.stockPieces;
      } else if (product.stock !== undefined) {
        maxStock = product.stock;
      }
      
      if (existingItem) {
        const newQuantity = Math.min(existingItem.quantity + quantity, maxStock);
        return prevCart.map(item =>
          item.product.id === product.id && item.unit === unit
            ? { ...item, quantity: newQuantity }
            : item
        );
      }
      return [...prevCart, { product, quantity: Math.min(quantity, maxStock), unit }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number, unit: 'kg' | 'pieces') => {
    if (quantity <= 0) {
      setCart(prevCart => prevCart.filter(item => !(item.product.id === productId && item.unit === unit)));
    } else {
      setCart(prevCart =>
        prevCart.map(item => {
          if (item.product.id === productId && item.unit === unit) {
            // Get max stock for the selected unit
            let maxStock = 999;
            if (unit === 'kg' && item.product.stockKg !== undefined) {
              maxStock = item.product.stockKg;
            } else if (unit === 'pieces' && item.product.stockPieces !== undefined) {
              maxStock = item.product.stockPieces;
            } else if (item.product.stock !== undefined) {
              maxStock = item.product.stock;
            }
            return { ...item, quantity: Math.min(quantity, maxStock) };
          }
          return item;
        })
      );
    }
  };

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  const register = (email: string, password: string, name: string, accountType: 'customer' | 'work', verificationCode?: string) => {
    const accounts = getAccounts();
    if (accounts.find(acc => acc.email === email)) {
      alert('Account already exists with this email');
      return false;
    }
    
    // Verify work account code using daily code
    if (accountType === 'work' && verificationCode !== getDailyCode()) {
      alert('Invalid verification code for work account. Please use today\'s daily code.');
      return false;
    }
    
    const newAccount: UserAccount = { email, password, name, accountType };
    saveAccount(newAccount);
    
    const newUser = { email, name, accountType };
    setUser(newUser);
    localStorage.setItem('freshly_current_user', JSON.stringify(newUser));
    navigateTo('browse');
    return true;
  };

  const login = (email: string, password: string) => {
    const accounts = getAccounts();
    const account = accounts.find(acc => acc.email === email && acc.password === password);
    
    if (account) {
      const loggedInUser = { email: account.email, name: account.name, accountType: account.accountType };
      setUser(loggedInUser);
      localStorage.setItem('freshly_current_user', JSON.stringify(loggedInUser));
      navigateTo('browse');
    } else {
      alert('Invalid email or password');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('freshly_current_user');
    // Don't clear cart and favorites on logout - they should persist
    setSavedLocations([]);
    navigateTo('welcome');
  };

  const changePassword = (currentPassword: string, newPassword: string): boolean => {
    if (!user) return false;
    
    const accounts = getAccounts();
    const account = accounts.find(acc => acc.email === user.email);
    
    if (!account) {
      alert('Account not found');
      return false;
    }
    
    if (account.password !== currentPassword) {
      alert('Current password is incorrect');
      return false;
    }
    
    const success = updateAccount(user.email, { password: newPassword });
    if (success) {
      alert('Password changed successfully');
    }
    return success;
  };

  const updatePreferences = (prefs: Partial<UserPreferences>) => {
    setUserPreferences(prev => ({ ...prev, ...prefs }));
  };

  const saveLocation = (location: SavedLocation) => {
    const newLocations = [...savedLocations, location];
    setSavedLocations(newLocations);
    if (user) {
      localStorage.setItem(`freshly_locations_${user.email}`, JSON.stringify(newLocations));
    }
  };

  const deleteLocation = (id: string) => {
    const newLocations = savedLocations.filter(loc => loc.id !== id);
    setSavedLocations(newLocations);
    if (user) {
      localStorage.setItem(`freshly_locations_${user.email}`, JSON.stringify(newLocations));
    }
  };

  const addProductRating = (productId: string, rating: number, comment: string) => {
    if (!user) return;

    const storedProducts = localStorage.getItem('freshly_products');
    if (storedProducts) {
      const products: Product[] = JSON.parse(storedProducts);
      const updatedProducts = products.map(p => {
        if (p.id === productId) {
          const newRating = {
            rating,
            comment,
            userName: user.name,
            date: Date.now()
          };
          const ratings = [...(p.ratings || []), newRating];
          const averageRating = ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length;
          return { ...p, ratings, averageRating };
        }
        return p;
      });
      localStorage.setItem('freshly_products', JSON.stringify(updatedProducts));
      window.dispatchEvent(new Event('freshly-products-update'));
    }
  };

  const updateProductStock = (items: CartItem[]) => {
    const storedProducts = localStorage.getItem('freshly_products');
    if (storedProducts) {
      const products: Product[] = JSON.parse(storedProducts);
      const updatedProducts = products.map(p => {
        const cartItems = items.filter(item => item.product.id === p.id);
        if (cartItems.length > 0) {
          let updatedProduct = { ...p };
          
          cartItems.forEach(cartItem => {
            if (cartItem.unit === 'kg' && updatedProduct.stockKg !== undefined) {
              updatedProduct.stockKg = Math.max(0, updatedProduct.stockKg - cartItem.quantity);
            } else if (cartItem.unit === 'pieces' && updatedProduct.stockPieces !== undefined) {
              updatedProduct.stockPieces = Math.max(0, updatedProduct.stockPieces - cartItem.quantity);
            } else if (updatedProduct.stock !== undefined) {
              // Fallback for old stock system
              updatedProduct.stock = Math.max(0, updatedProduct.stock - cartItem.quantity);
            }
          });
          
          return updatedProduct;
        }
        return p;
      });
      localStorage.setItem('freshly_products', JSON.stringify(updatedProducts));
      window.dispatchEvent(new Event('freshly-products-update'));
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onGetStarted={() => navigateTo('login')} />;
      case 'login':
        return (
          <LoginScreen 
            onLogin={login} 
            onBack={() => navigateTo('welcome')}
            onRegister={() => navigateTo('register')}
          />
        );
      case 'register':
        return (
          <RegisterScreen 
            onRegister={register} 
            onBack={() => navigateTo('login')}
          />
        );
      case 'browse':
        return (
          <BrowseScreen
            user={user}
            onProductClick={(product) => navigateTo('product', product)}
            onCartClick={() => navigateTo('cart')}
            onAccountClick={() => navigateTo('account')}
            onFavoritesClick={() => navigateTo('favorites')}
            cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            pendingOrdersCount={pendingOrdersCount}
            onNavigate={navigateTo}
          />
        );
      case 'product':
        return selectedProduct ? (
          <ProductDetailScreen
            product={selectedProduct}
            onBack={() => navigateTo('browse')}
            onAddToCart={(quantity, unit) => {
              addToCart(selectedProduct, quantity, unit);
              navigateTo('cart');
            }}
            isFavorite={favorites.has(selectedProduct.id)}
            onToggleFavorite={() => toggleFavorite(selectedProduct.id)}
          />
        ) : null;
      case 'cart':
        return (
          <CartScreen
            cart={cart}
            onBack={() => navigateTo('browse')}
            onUpdateQuantity={updateCartQuantity}
            onCheckout={() => navigateTo('checkout')}
          />
        );
      case 'checkout':
        return (
          <CheckoutScreen
            cart={cart}
            user={user}
            savedLocations={savedLocations}
            onBack={() => navigateTo('cart')}
            onComplete={(order) => {
              saveOrder(order);
              updateProductStock(cart);
              setCart([]);
              navigateTo('tracking');
            }}
          />
        );
      case 'account':
        return (
          <AccountScreen
            user={user}
            onBack={() => navigateTo('browse')}
            onLogout={logout}
            onNavigate={navigateTo}
            dailyCode={getDailyCode()}
          />
        );
      case 'favorites':
        return (
          <FavoritesScreen
            favorites={favorites}
            onBack={() => navigateTo('browse')}
            onProductClick={(product) => navigateTo('product', product)}
            onToggleFavorite={toggleFavorite}
          />
        );
      case 'locations':
        return (
          <LocationsScreen
            locations={savedLocations}
            onBack={() => navigateTo('account')}
            onSaveLocation={saveLocation}
            onDeleteLocation={deleteLocation}
          />
        );
      case 'settings':
        return (
          <SettingsScreen
            user={user}
            preferences={userPreferences}
            onBack={() => navigateTo('account')}
            onChangePassword={changePassword}
            onUpdatePreferences={updatePreferences}
          />
        );
      case 'product-management':
        return (
          <ProductManagementScreen
            onBack={() => navigateTo('browse')}
          />
        );
      case 'orders-management':
        return (
          <OrdersManagementScreen
            orders={orders}
            onBack={() => navigateTo('browse')}
            onUpdateOrderStatus={updateOrderStatus}
          />
        );
      case 'tracking':
        return (
          <TrackingScreen
            orders={orders}
            onBack={() => navigateTo('browse')}
            onConfirmDelivery={(order) => {
              setOrderToConfirm(order);
              navigateTo('delivery-confirm');
            }}
          />
        );
      case 'delivery-confirm':
        return orderToConfirm ? (
          <DeliveryConfirmScreen
            order={orderToConfirm}
            onConfirm={() => {
              updateOrderStatus(orderToConfirm.id, 'completed');
              navigateTo('rate-order');
            }}
            onBack={() => navigateTo('tracking')}
          />
        ) : null;
      case 'rate-order':
        return orderToConfirm ? (
          <RateOrderScreen
            order={orderToConfirm}
            onSubmitRating={addProductRating}
            onSkip={() => {
              setOrderToConfirm(null);
              navigateTo('browse');
            }}
            onComplete={() => {
              setOrderToConfirm(null);
              navigateTo('browse');
            }}
          />
        ) : null;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-md lg:max-w-lg xl:max-w-xl h-screen sm:h-[calc(100vh-2rem)] bg-white shadow-2xl overflow-hidden sm:rounded-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="h-full"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
