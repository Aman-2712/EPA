
import React, { useState } from 'react';
import { Page } from '../types';

interface RegisterPageProps {
  navigateTo: (page: Page) => void;
  onRegister: () => void;
  t: (key: string) => string;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ navigateTo, onRegister, t }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [address, setAddress] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    // In a real app, you'd save the user data here
    onRegister();
  };

  // Fix: Replaced `input-field` class and removed invalid `<style jsx>` block.
  // Using Tailwind CSS classes for styling inputs, consistent with other pages like LoginPage.
  const inputClasses = "shadow appearance-none border rounded-md w-full py-3 px-4 text-gray-700 dark:text-gray-200 dark:bg-gray-700 dark:border-gray-600 leading-tight focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-primary";

  return (
    <div className="flex flex-col justify-center items-center h-full p-8 animate-fade-in">
        <h2 className="text-3xl font-bold text-primary dark:text-primary-dark mb-6">{t('register')}</h2>
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">{t('fullName')}</label>
          <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className={inputClasses} required />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">{t('email')}</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClasses} required />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">{t('phone')}</label>
          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClasses} required />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">{t('password')}</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputClasses} required />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">{t('confirmPassword')}</label>
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={inputClasses} required />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">{t('address')}</label>
          <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} className={inputClasses} required />
        </div>
        <button type="submit" className="w-full bg-primary hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition-colors">
          {t('register')}
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;
