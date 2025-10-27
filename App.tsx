import React, { useState, useEffect, useCallback } from 'react';
import { Page, Theme, Language, Product, CartItem, User, Order } from './types';
import { TRANSLATIONS, PRODUCTS, MOCK_USER, MOCK_ORDERS } from './constants';
import SplashPage from './pages/SplashPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import WishlistPage from './pages/WishlistPage';
import CartPage from './pages/CartPage';
import PaymentPage from './pages/PaymentPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import ProfilePage from './pages/ProfilePage';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Splash);
  const [theme, setTheme] = useState<Theme>('light');
  const [language, setLanguage] = useState<Language>('en');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const t = useCallback((key: keyof typeof TRANSLATIONS['en']) => {
    return TRANSLATIONS[language][key] || key;
  }, [language]);

  const navigateTo = (page: Page) => setCurrentPage(page);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setUser(MOCK_USER);
    setOrders(MOCK_ORDERS);
    navigateTo(Page.Home);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setCart([]);
    setWishlist([]);
    setOrders([]);
    navigateTo(Page.Login);
  };

  const handleRegister = () => {
    handleLogin(); // Simulate auto-login after registration
  };
  
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };
  
  const addToWishlist = (product: Product) => {
    setWishlist(prev => {
        if (prev.find(p => p.id === product.id)) {
            return prev.filter(p => p.id !== product.id); // remove if exists
        }
        return [...prev, product];
    });
  };

  const isWishlisted = (productId: number) => {
    return wishlist.some(p => p.id === productId);
  };

  const handlePlaceOrder = () => {
    const newOrder: Order = {
        id: `ORD-${Date.now()}`,
        date: new Date().toLocaleDateString(),
        status: 'Packed',
        items: cart,
        total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0) + 50, // 50 is transport charge
    };
    setOrders(prev => [newOrder, ...prev]);
    setLastOrder(newOrder);
    setCart([]);
    navigateTo(Page.OrderConfirmation);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.Splash:
        return <SplashPage navigateTo={navigateTo} />;
      case Page.Login:
        return <LoginPage navigateTo={navigateTo} onLogin={handleLogin} t={t} />;
      case Page.Register:
        return <RegisterPage navigateTo={navigateTo} onRegister={handleRegister} t={t} />;
      case Page.Home:
        return <HomePage products={PRODUCTS} addToCart={addToCart} addToWishlist={addToWishlist} isWishlisted={isWishlisted} t={t} language={language} />;
      case Page.Wishlist:
        return <WishlistPage wishlist={wishlist} addToCart={addToCart} addToWishlist={addToWishlist} t={t} language={language} />;
      case Page.Cart:
        return <CartPage cart={cart} updateCartQuantity={updateCartQuantity} removeFromCart={removeFromCart} navigateTo={navigateTo} t={t} language={language} />;
      case Page.Payment:
        return <PaymentPage cart={cart} handlePlaceOrder={handlePlaceOrder} navigateTo={navigateTo} t={t} />;
      case Page.OrderConfirmation:
        return <OrderConfirmationPage navigateTo={navigateTo} t={t} />;
      case Page.OrderTracking:
        return <OrderTrackingPage order={lastOrder} t={t} />;
      case Page.Profile:
        return <ProfilePage user={user} orders={orders} onLogout={handleLogout} navigateTo={navigateTo} t={t} />;
      default:
        return <SplashPage navigateTo={navigateTo} />;
    }
  };
  
  // Fix: Removed `Page.Orders` as it does not exist in the `Page` enum.
  const showNavbar = isLoggedIn && [Page.Home, Page.Wishlist, Page.Cart, Page.Profile].includes(currentPage);


  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
      <div className="w-full max-w-7xl mx-auto bg-white dark:bg-gray-800 shadow-lg min-h-screen flex flex-col">
        {showNavbar && <Navbar 
            currentPage={currentPage}
            navigateTo={navigateTo}
            cartCount={cart.reduce((count, item) => count + item.quantity, 0)}
            wishlistCount={wishlist.length}
            theme={theme}
            toggleTheme={toggleTheme}
            language={language}
            setLanguage={setLanguage}
            t={t}
         />}
        <main className="flex-grow">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;