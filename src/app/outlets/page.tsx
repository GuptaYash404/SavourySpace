"use client";

import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Link from 'next/link';

export default function OutletsPage() {
  const [outlets, setOutlets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOutlets() {
      try {
        const snapshot = await getDocs(collection(db, 'outlets'));
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setOutlets(items);
      } catch (error) {
        console.error("Error fetching outlets:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchOutlets();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-serif font-bold text-brand-brown mb-4">Our Outlets</h1>
        <p className="text-brand-brown-light text-lg">Find a SavorySpace near you and experience the magic of authentic Indian cuisine.</p>
      </div>

      {loading ? (
        <div className="h-64 flex items-center justify-center text-brand-brown-light">Loading locations...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {outlets.map(outlet => (
            <div key={outlet.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-brand-gray flex flex-col hover:-translate-y-1 transition-transform duration-300">
              <div className="h-48 bg-gray-200 relative">
                <img 
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800" 
                  alt={outlet.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-brand-orange shadow-sm">
                  ★ 4.9
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h2 className="text-2xl font-serif font-bold text-brand-brown mb-2">{outlet.name}</h2>
                <div className="flex items-start gap-2 text-brand-brown-light text-sm mb-4">
                  <span className="mt-0.5">📍</span>
                  <p>{outlet.address}</p>
                </div>
                <div className="mt-auto pt-4 border-t border-brand-gray flex gap-3">
                  <Link href={`/book?outlet=${outlet.id}`} className="flex-1 bg-brand-orange text-white text-center py-2 rounded-lg font-bold hover:bg-brand-orange-dark transition-colors">
                    Book Table
                  </Link>
                  <Link href="/menu" className="flex-1 border border-brand-orange text-brand-orange text-center py-2 rounded-lg font-bold hover:bg-orange-50 transition-colors">
                    Order Delivery
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
