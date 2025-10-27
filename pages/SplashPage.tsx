
import React, { useEffect } from 'react';
import { Page } from '../types';
import { TRANSLATIONS } from '../constants';

interface SplashPageProps {
  navigateTo: (page: Page) => void;
}

const SplashPage: React.FC<SplashPageProps> = ({ navigateTo }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigateTo(Page.Login);
    }, 3000);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigateTo]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-primary dark:bg-gray-900 text-white animate-fade-in">
        <div className="text-center">
            <img src="https://picsum.photos/seed/logo/120/120" alt="Early Picks Logo" className="mx-auto mb-4 rounded-full shadow-lg" />
            <h1 className="text-5xl font-bold tracking-tight">{TRANSLATIONS.en.appName}</h1>
            <p className="mt-4 text-lg opacity-80">{TRANSLATIONS.en.tagline}</p>
        </div>
    </div>
  );
};

export default SplashPage;
