import React, { useState } from 'react';
import { Page, Theme, Language } from '../types';
import { HomeIcon, HeartIcon, CartIcon, UserIcon, SunIcon, MoonIcon, CogIcon, XIcon } from './icons/Icons';

interface NavbarProps {
    currentPage: Page;
    navigateTo: (page: Page) => void;
    cartCount: number;
    wishlistCount: number;
    theme: Theme;
    toggleTheme: () => void;
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const MobileNavItem: React.FC<{
    label: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
    badgeCount?: number;
}> = ({ label, icon, isActive, onClick, badgeCount }) => (
    <button
        onClick={onClick}
        className={`flex flex-col items-center justify-center w-full pt-2 pb-1 text-sm transition-colors duration-200 ${isActive ? 'text-primary' : 'text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary-dark'}`}
    >
        <div className="relative">
            {icon}
            {badgeCount > 0 && (
                <span className="absolute -top-2 -right-3 flex items-center justify-center min-w-[20px] h-5 px-1 text-xs font-bold text-white bg-red-500 rounded-full">
                    {badgeCount}
                </span>
            )}
        </div>
        <span>{label}</span>
    </button>
);

const DesktopNavItem: React.FC<{
    label: string;
    isActive: boolean;
    onClick: () => void;
    badgeCount?: number;
}> = ({ label, isActive, onClick, badgeCount }) => (
    <button
        onClick={onClick}
        className={`relative px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 ${
            isActive
                ? 'bg-primary/10 text-primary dark:bg-primary-dark/20 dark:text-primary-dark'
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
        }`}
    >
        {label}
        {badgeCount > 0 && (
            <span className="absolute -top-2 -right-1 flex items-center justify-center min-w-[20px] h-5 px-1 text-xs font-bold text-white bg-red-500 rounded-full">
                {badgeCount}
            </span>
        )}
    </button>
);


const SettingsModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    theme: Theme;
    toggleTheme: () => void;
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}> = ({ isOpen, onClose, theme, toggleTheme, language, setLanguage, t }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" onClick={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-11/12 max-w-sm animate-slide-up" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">{t('settings')}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-white">
                        <XIcon />
                    </button>
                </div>

                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('theme')}</label>
                        <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 p-1 rounded-full">
                            <button
                                onClick={() => theme !== 'light' && toggleTheme()}
                                className={`w-full py-2 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${theme === 'light' ? 'bg-white dark:bg-gray-500 text-primary' : 'text-gray-600 dark:text-gray-300'}`}
                            >
                                <SunIcon /> {t('light')}
                            </button>
                            <button
                                onClick={() => theme !== 'dark' && toggleTheme()}
                                className={`w-full py-2 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${theme === 'dark' ? 'bg-gray-900 text-primary' : 'text-gray-600 dark:text-gray-300'}`}
                            >
                                <MoonIcon /> {t('dark')}
                            </button>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="language" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('language')}</label>
                        <select
                            id="language"
                            value={language}
                            onChange={(e) => setLanguage(e.target.value as Language)}
                            className="mt-2 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        >
                            <option value="en">{t('english')}</option>
                            <option value="hi">{t('hindi')}</option>
                            <option value="te">{t('telugu')}</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Navbar: React.FC<NavbarProps> = ({ currentPage, navigateTo, cartCount, wishlistCount, theme, toggleTheme, language, setLanguage, t }) => {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    return (
        <>
            <header className="sticky top-0 bg-white dark:bg-gray-800 shadow-md z-40 p-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <img src="https://i.pinimg.com/736x/85/50/44/85504470a1258f471481c12a7d9852b1.jpg" alt="Early Picks Logo" className="h-8 w-8 rounded-full" />
                    <h1 className="text-xl font-bold text-primary dark:text-primary-dark">{t('appName')}</h1>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-4">
                    <DesktopNavItem label={t('home')} isActive={currentPage === Page.Home} onClick={() => navigateTo(Page.Home)} />
                    <DesktopNavItem label={t('wishlist')} isActive={currentPage === Page.Wishlist} onClick={() => navigateTo(Page.Wishlist)} badgeCount={wishlistCount} />
                    <DesktopNavItem label={t('cart')} isActive={currentPage === Page.Cart} onClick={() => navigateTo(Page.Cart)} badgeCount={cartCount} />
                    <DesktopNavItem label={t('profile')} isActive={currentPage === Page.Profile} onClick={() => navigateTo(Page.Profile)} />
                </div>

                <div className="flex items-center gap-4">
                    <button onClick={() => setIsSettingsOpen(true)} className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary-dark">
                        <CogIcon />
                    </button>
                </div>
            </header>
            
            {/* Mobile Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 shadow-[0_-2px_5px_rgba(0,0,0,0.1)] dark:shadow-[0_-2px_5px_rgba(0,0,0,0.3)] flex justify-around z-30 md:hidden">
                <MobileNavItem label={t('home')} icon={<HomeIcon />} isActive={currentPage === Page.Home} onClick={() => navigateTo(Page.Home)} />
                <MobileNavItem label={t('wishlist')} icon={<HeartIcon />} isActive={currentPage === Page.Wishlist} onClick={() => navigateTo(Page.Wishlist)} badgeCount={wishlistCount} />
                <MobileNavItem label={t('cart')} icon={<CartIcon />} isActive={currentPage === Page.Cart} onClick={() => navigateTo(Page.Cart)} badgeCount={cartCount} />
                <MobileNavItem label={t('profile')} icon={<UserIcon />} isActive={currentPage === Page.Profile} onClick={() => navigateTo(Page.Profile)} />
            </nav>
            <div className="pb-16 md:pb-0"></div> {/* Spacer for bottom nav on mobile */}
            
            <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} t={t} />
        </>
    );
};

export default Navbar;