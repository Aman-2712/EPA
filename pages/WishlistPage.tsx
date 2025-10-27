import React from 'react';
import { Product, Page, Language } from '../types';
import { TrashIcon, CartIcon } from '../components/icons/Icons';

interface WishlistPageProps {
  wishlist: Product[];
  addToCart: (product: Product) => void;
  addToWishlist: (product: Product) => void; // This doubles as remove from wishlist
  t: (key: string) => string;
  language: Language;
}

const WishlistPage: React.FC<WishlistPageProps> = ({ wishlist, addToCart, addToWishlist, t, language }) => {

  const getProductName = (product: Product) => {
    if (language === 'te' && product.name_te) return product.name_te;
    if (language === 'hi') return product.name_hi;
    return product.name;
  };

  const handleMoveToCart = (product: Product) => {
    addToCart(product);
    addToWishlist(product); // Remove from wishlist
  };

  if (wishlist.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <div className="w-24 h-24 bg-red-100 dark:bg-red-900/50 rounded-full flex items-center justify-center mb-4">
            <svg className="w-12 h-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.5l1.318-1.182a4.5 4.5 0 116.364 6.364L12 20.25l-7.682-7.682a4.5 4.5 0 010-6.364z" /></svg>
        </div>
        <h2 className="text-2xl font-bold mb-2">{t('emptyWishlist')}</h2>
        <p className="text-gray-500 dark:text-gray-400">{t('emptyWishlistSub')}</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-3xl font-bold mb-4">{t('wishlist')}</h1>
      <ul className="divide-y divide-gray-200 dark:divide-gray-700 max-w-4xl mx-auto">
        {wishlist.map(product => (
          <li key={product.id} className="py-4 flex items-center animate-fade-in">
            <img src={product.image} alt={product.name} className="w-20 h-20 md:w-24 md:h-24 rounded-lg object-cover mr-4" />
            <div className="flex-grow">
              <h3 className="text-lg font-semibold">{getProductName(product)}</h3>
              <p className="text-primary dark:text-primary-dark font-bold">₹{product.price}/{t('pricePerKg')}</p>
            </div>
            <div className="flex items-center space-x-2 md:space-x-4">
              <button onClick={() => handleMoveToCart(product)} className="p-2 bg-green-100 dark:bg-green-900/50 rounded-full text-primary dark:text-primary-dark hover:bg-green-200 dark:hover:bg-green-800 transition">
                <CartIcon />
              </button>
              <button onClick={() => addToWishlist(product)} className="p-2 bg-red-100 dark:bg-red-900/50 rounded-full text-red-500 hover:bg-red-200 dark:hover:bg-red-800 transition">
                <TrashIcon />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WishlistPage;