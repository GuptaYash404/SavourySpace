"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';

export default function Header() {
  const { cart } = useCart();
  const router = useRouter();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-gray">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between relative">
        <Link href="/" className="text-2xl font-serif text-brand-brown font-bold italic">
          SavorySpace
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-brand-brown font-medium">
          <Link href="/menu" className="hover:text-brand-orange transition-colors">Menu</Link>
          <Link href="/book" className="hover:text-brand-orange transition-colors">Book a Table</Link>
          <Link href="/outlets" className="hover:text-brand-orange transition-colors">Outlets</Link>
          <Link href="/about" className="hover:text-brand-orange transition-colors">Our Story</Link>
        </nav>

        <div className="flex items-center gap-4">
          <div className="relative">
            <button 
              onClick={() => { setIsNotificationsOpen(!isNotificationsOpen); setIsProfileOpen(false); }}
              className="p-2 hover:bg-brand-gray rounded-full transition-colors relative"
            >
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-1 right-2 bg-red-500 w-2 h-2 rounded-full"></span>
            </button>
            
            {isNotificationsOpen && (
              <div className="absolute top-12 right-0 w-64 bg-white rounded-xl shadow-lg border border-gray-100 p-4">
                <h4 className="font-bold border-b pb-2 mb-2 text-sm">Notifications</h4>
                <div className="text-sm text-brand-brown-light space-y-3">
                  <p className="hover:bg-orange-50 p-2 rounded cursor-pointer transition">🎉 20% off on Biryani today!</p>
                  <p className="hover:bg-orange-50 p-2 rounded cursor-pointer transition">📍 New outlet opened in Bandra!</p>
                </div>
              </div>
            )}
          </div>
          
          <Link href="/menu" className="p-2 hover:bg-brand-gray rounded-full transition-colors relative">
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 bg-brand-orange text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
          
          <div className="relative">
            <button 
              onClick={() => { setIsProfileOpen(!isProfileOpen); setIsNotificationsOpen(false); }}
              className="p-2 hover:bg-brand-gray rounded-full transition-colors"
            >
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>

            {isProfileOpen && (
              <div className="absolute top-12 right-0 w-48 bg-white rounded-xl shadow-lg border border-gray-100 p-2">
                <div className="px-4 py-2 border-b mb-2">
                  <p className="font-bold text-sm">Guest User</p>
                  <p className="text-xs text-brand-brown-light">guest@savoryspace.com</p>
                </div>
                <button onClick={() => router.push('/')} className="w-full text-left px-4 py-2 text-sm hover:bg-orange-50 rounded transition">My Orders</button>
                <button onClick={() => router.push('/')} className="w-full text-left px-4 py-2 text-sm hover:bg-orange-50 rounded transition text-red-500 font-medium">Log out</button>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}
