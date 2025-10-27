import React from 'react';
import { CartItem, Page, Language } from '../types';
import { PlusIcon, MinusIcon, TrashIcon } from '../components/icons/Icons';

interface CartPageProps {
  cart: CartItem[];
  updateCartQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  navigateTo: (page: Page) => void;
  t: (key: string) => string;
  language: Language;
}

const CartPage: React.FC<CartPageProps> = ({ cart, updateCartQuantity, removeFromCart, navigateTo, t, language }) => {
    
  const getProductName = (product: CartItem) => {
    if (language === 'te' && product.name_te) return product.name_te;
    if (language === 'hi') return product.name_hi;
    return product.name;
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const transportCharge = 50;
  const total = subtotal + transportCharge;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mb-4">
             <svg className="w-12 h-12 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
        </div>
        <h2 className="text-2xl font-bold mb-2">{t('emptyCart')}</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">{t('emptyCartSub')}</p>
        <button onClick={() => navigateTo(Page.Home)} className="bg-primary text-white font-bold py-3 px-6 rounded-lg">
          {t('shopNow')}
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
        <h1 className="text-3xl font-bold mb-4">{t('cart')}</h1>
        <div className="flex flex-col md:flex-row md:gap-8">
            {/* Cart Items List */}
            <div className="md:w-2/3">
                <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                {cart.map(item => (
                    <li key={item.id} className="py-4 flex items-center animate-fade-in">
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover mr-4" />
                    <div className="flex-grow">
                        <h3 className="text-lg font-semibold">{getProductName(item)}</h3>
                        <p className="text-primary dark:text-primary-dark font-bold">₹{item.price}</p>
                        <div className="flex items-center mt-2">
                        <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="p-1 border rounded-full dark:border-gray-600"><MinusIcon /></button>
                        <span className="w-12 text-center font-bold">{item.quantity} kg</span>
                        <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="p-1 border rounded-full dark:border-gray-600"><PlusIcon /></button>
                        </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500">
                        <TrashIcon />
                    </button>
                    </li>
                ))}
                </ul>
            </div>
            
            {/* Order Summary */}
            <div className="md:w-1/3 mt-8 md:mt-0">
                <div className="p-4 border-t-2 md:border-2 border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-lg shadow-md md:sticky md:top-24">
                    <h2 className="text-xl font-bold mb-4 hidden md:block">{t('total')}</h2>
                    <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-gray-600 dark:text-gray-300"><span>{t('subtotal')}</span><span>₹{subtotal.toFixed(2)}</span></div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-300"><span>{t('transportCharge')}</span><span>₹{transportCharge.toFixed(2)}</span></div>
                    <div className="flex justify-between font-bold text-xl border-t dark:border-gray-600 pt-2 mt-2"><span>{t('total')}</span><span>₹{total.toFixed(2)}</span></div>
                    </div>
                    <button onClick={() => navigateTo(Page.Payment)} className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-green-600 transition-colors">
                    {t('proceedToPayment')}
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default CartPage;