export enum Page {
  Splash = 'SPLASH',
  Login = 'LOGIN',
  Register = 'REGISTER',
  Home = 'HOME',
  Wishlist = 'WISHLIST',
  Cart = 'CART',
  Payment = 'PAYMENT',
  OrderConfirmation = 'ORDER_CONFIRMATION',
  OrderTracking = 'ORDER_TRACKING',
  Profile = 'PROFILE',
}

export type Theme = 'light' | 'dark';
export type Language = 'en' | 'hi' | 'te';

export interface Product {
  id: number;
  name: string;
  name_hi: string;
  name_te?: string;
  category: 'Vegetable' | 'Fruit';
  price: number; // per kg
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  fullName: string;
  email: string;
  phone: string;
  address: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'Packed' | 'Out for Delivery' | 'Delivered';
  items: CartItem[];
  total: number;
}