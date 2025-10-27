import React, { useState, useMemo } from 'react';
import { Product, Language } from '../types';
import ProductCard from '../components/ProductCard';
import { TRANSLATIONS } from '../constants';

interface HomePageProps {
    products: Product[];
    addToCart: (product: Product) => void;
    addToWishlist: (product: Product) => void;
    isWishlisted: (productId: number) => boolean;
    t: (key: keyof typeof TRANSLATIONS['en']) => string;
    language: Language;
}

const HomePage: React.FC<HomePageProps> = ({ products, addToCart, addToWishlist, isWishlisted, t, language }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState<'All' | 'Vegetable' | 'Fruit'>('All');
    const [priceSort, setPriceSort] = useState<'none' | 'asc' | 'desc'>('none');
    
    const filteredAndSortedProducts = useMemo(() => {
        let result = products;

        if (activeCategory !== 'All') {
            result = result.filter(p => p.category === activeCategory);
        }

        if (searchTerm) {
            const lowerCaseSearchTerm = searchTerm.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(lowerCaseSearchTerm) ||
                p.name_hi.includes(searchTerm) ||
                (p.name_te && p.name_te.includes(searchTerm))
            );
        }
        
        if (priceSort === 'asc') {
            result = [...result].sort((a, b) => a.price - b.price);
        } else if (priceSort === 'desc') {
            result = [...result].sort((a, b) => b.price - a.price);
        }

        return result;
    }, [products, searchTerm, activeCategory, priceSort]);

    return (
        <div className="p-4 md:p-6 space-y-4">
            {/* Search and Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <div className="relative">
                    <input
                        type="text"
                        placeholder={t('searchPlaceholder')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-gray-100 dark:bg-gray-700 border border-transparent rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
                 <div className="flex items-center justify-end">
                    <select 
                        value={priceSort}
                        onChange={(e) => setPriceSort(e.target.value as 'none' | 'asc' | 'desc')}
                        className="bg-gray-100 dark:bg-gray-700 border-transparent rounded-md py-2 pl-2 pr-8 focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                        <option value="none">{t('filterByPrice')}</option>
                        <option value="asc">{t('lowToHigh')}</option>
                        <option value="desc">{t('highToLow')}</option>
                    </select>
                </div>
            </div>
            
            {/* Category Filters */}
            <div className="flex space-x-2 overflow-x-auto pb-2">
                {(['All', 'Vegetable', 'Fruit'] as const).map(category => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                            activeCategory === category
                                ? 'bg-primary text-white'
                                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200'
                        }`}
                    >
                        {category === 'All' ? t('all') : (category === 'Vegetable' ? t('vegetables') : t('fruits'))}
                    </button>
                ))}
            </div>


            {/* Product Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {filteredAndSortedProducts.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        addToCart={addToCart}
                        addToWishlist={addToWishlist}
                        isWishlisted={isWishlisted(product.id)}
                        t={t}
                        language={language}
                    />
                ))}
            </div>
        </div>
    );
};

export default HomePage;