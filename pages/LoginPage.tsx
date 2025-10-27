
import React, { useState } from 'react';
import { Page } from '../types';

interface LoginPageProps {
  navigateTo: (page: Page) => void;
  onLogin: () => void;
  t: (key: string) => string;
}

const LoginPage: React.FC<LoginPageProps> = ({ navigateTo, onLogin, t }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd validate credentials here
    onLogin();
  };

  return (
    <div className="flex flex-col justify-center items-center h-full p-8 animate-fade-in">
      <div className="text-center mb-10">
        <img src="https://picsum.photos/seed/logo/80/80" alt="Early Picks Logo" className="mx-auto mb-4 rounded-full" />
        <h1 className="text-3xl font-bold text-primary dark:text-primary-dark">{t('appName')}</h1>
      </div>
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="email">
            {t('emailPhone')}
          </label>
          <input
            id="email"
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 dark:text-gray-200 dark:bg-gray-700 dark:border-gray-600 leading-tight focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-primary"
            placeholder="john@example.com"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="password">
            {t('password')}
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 dark:text-gray-200 dark:bg-gray-700 dark:border-gray-600 mb-3 leading-tight focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-primary"
            placeholder="******************"
            required
          />
        </div>
        <div className="flex flex-col items-center justify-between gap-4">
          <button
            type="submit"
            className="w-full bg-primary hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition-colors"
          >
            {t('login')}
          </button>
          <button
            type="button"
            onClick={() => navigateTo(Page.Register)}
            className="w-full bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition-colors"
          >
            {t('register')}
          </button>
          <a className="inline-block align-baseline font-bold text-sm text-primary hover:text-green-600" href="#">
            {t('forgotPassword')}
          </a>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
