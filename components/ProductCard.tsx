import React from 'react';
import { Product, Language } from '../types';
import { HeartIcon, FilledHeartIcon } from './icons/Icons';

interface ProductCardProps {
    product: Product;
    addToCart: (product: Product) => void;
    addToWishlist: (product: Product) => void;
    isWishlisted: boolean;
    t: (key: string) => string;
    language: Language;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, addToCart, addToWishlist, isWishlisted, t, language }) => {
    const getProductName = () => {
        if (language === 'te' && product.name_te) return product.name_te;
        if (language === 'hi') return product.name_hi;
        return product.name;
    };
    
    return (
        <div className="bg-white dark:bg-gray-700 rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 animate-fade-in">
            <div className="relative">
                <img src={product.image} alt={product.name} className="w-full h-32 object-cover" />
                <button
                    onClick={() => addToWishlist(product)}
                    className="absolute top-2 right-2 bg-white/70 dark:bg-gray-800/70 p-2 rounded-full text-red-500 hover:text-red-600 transition"
                >
                    {isWishlisted ? <FilledHeartIcon /> : <HeartIcon />}
                </button>
            </div>
            <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white truncate">{getProductName()}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>
                <div className="flex items-baseline justify-between mt-2">
                    <p className="text-xl font-bold text-primary dark:text-primary-dark">
                        ₹{product.price}<span className="text-sm font-normal text-gray-500 dark:text-gray-400">/{t('pricePerKg')}</span>
                    </p>
                </div>
                <button
                    onClick={() => addToCart(product)}
                    className="w-full mt-4 bg-primary text-white py-2 rounded-lg font-semibold hover:bg-green-600 dark:bg-primary-dark dark:hover:bg-green-500 transition-colors duration-300"
                >
                    {t('addToCart')}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;