"use client";

import { useEffect, useState, useRef } from 'react';
import { collection, getDocs, query, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAddress } from '@/context/AddressContext';
import LocationPickerModal from '@/components/LocationPickerModal';

export default function Home() {
  const router = useRouter();
  const { address, setAddress } = useAddress();
  const scrollRef = useRef<HTMLDivElement>(null);

  const [categories] = useState([
    { name: 'Starters', icon: '🥟' },
    { name: 'Main Course', icon: '🍛' },
    { name: 'Breads', icon: '🫓' },
    { name: 'Beverages', icon: '☕' },
    { name: 'Desserts', icon: '🍮' },
  ]);

  const [specials, setSpecials] = useState<any[]>([]);
  const [outlets, setOutlets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Location Modal State
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [tempAddress, setTempAddress] = useState(address);

  useEffect(() => {
    async function fetchData() {
      try {
        const menuSnapshot = await getDocs(query(collection(db, 'menuItems'), limit(4)));
        const specialsData = menuSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setSpecials(specialsData);

        const outletsSnapshot = await getDocs(collection(db, 'outlets'));
        const outletsData = outletsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setOutlets(outletsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/menu?search=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push('/menu');
    }
  };

  const handleSaveLocation = () => {
    setAddress(tempAddress);
    setIsLocationModalOpen(false);
  };

  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
  };
  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-16">
      {/* Location Modal */}
      <LocationPickerModal 
        isOpen={isLocationModalOpen} 
        onClose={() => setIsLocationModalOpen(false)} 
        onSave={(newAddress) => {
          setAddress(newAddress);
          setTempAddress(newAddress);
        }} 
        currentAddress={tempAddress} 
      />

      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 bg-brand-brown/50 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2000" 
          alt="Restaurant Interior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center text-white space-y-6 max-w-2xl px-4 w-full">
          <p className="font-serif italic text-lg text-brand-orange">Find the best local flavors</p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold">
            Discover the soul of culinary journeys and hidden gems.
          </h1>
          
          <div className="mt-8 glass-panel rounded-full p-2 flex flex-col md:flex-row items-center max-w-2xl mx-auto text-brand-brown gap-2">
            <div 
              onClick={() => setIsLocationModalOpen(true)}
              className="flex-1 flex items-center px-4 md:border-r border-gray-300 cursor-pointer hover:bg-white/50 py-2 rounded-full md:rounded-none md:py-0 w-full"
            >
              <span className="text-gray-400 mr-2">📍</span>
              <span className="truncate">{address}</span>
            </div>
            <div className="flex-1 flex items-center px-4 w-full py-2 md:py-0">
              <span className="text-gray-400 mr-2">🔍</span>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Search menus..." 
                className="bg-transparent outline-none w-full placeholder-gray-500" 
              />
            </div>
            <button onClick={handleSearch} className="bg-brand-orange hover:bg-brand-orange-dark text-white px-8 py-3 rounded-full transition-colors font-medium w-full md:w-auto mt-2 md:mt-0">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-serif font-bold">Explore Categories</h2>
          <Link href="/menu" className="text-brand-orange font-medium hover:underline">View all &rarr;</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((cat, i) => (
            <Link href={`/menu#${cat.name.toLowerCase()}`} key={i} className="bg-white rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:shadow-md cursor-pointer transition-all hover:-translate-y-1">
              <div className="text-4xl">{cat.icon}</div>
              <span className="font-medium text-brand-brown">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Weekly Specials */}
      <section>
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-serif font-bold">Weekly Specials</h2>
          <div className="flex gap-2">
            <button onClick={scrollLeft} className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white">&larr;</button>
            <button onClick={scrollRight} className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white">&rarr;</button>
          </div>
        </div>
        
        {loading ? (
          <div className="h-64 flex items-center justify-center"><p>Loading specials...</p></div>
        ) : (
          <div ref={scrollRef} className="flex gap-6 overflow-x-auto hide-scrollbar pb-4 snap-x">
            {specials.map((item) => (
              <div key={item.id} className="min-w-[280px] md:min-w-[300px] bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer snap-start flex-shrink-0">
                <div className="relative h-48 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 bg-white/90 px-3 py-1 rounded-full text-sm font-bold text-brand-brown">
                    ₹{item.price}
                  </div>
                </div>
                <div className="p-4 flex flex-col h-[120px] justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-lg">{item.name}</h3>
                    <p className="text-brand-brown-light text-sm mt-1 line-clamp-2">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Our Outlets */}
      <section>
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-serif font-bold">Our Different Outlets</h2>
        </div>
        
        {loading ? (
          <div className="h-40 flex items-center justify-center"><p>Loading outlets...</p></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {outlets.map((outlet) => (
              <div key={outlet.id} className="bg-white rounded-2xl overflow-hidden flex flex-col hover:shadow-lg transition-shadow border border-brand-gray">
                <div className="h-48">
                  <img src={outlet.image} alt={outlet.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-serif font-bold text-xl">{outlet.name}</h3>
                      <div className="bg-orange-100 text-brand-orange px-2 py-1 rounded text-xs font-bold flex items-center">
                        <span className="mr-1">★</span> {outlet.rating}
                      </div>
                    </div>
                    <p className="text-brand-brown-light text-sm mt-1">{outlet.type}</p>
                    
                    <div className="flex flex-col gap-1 mt-4 text-sm text-brand-brown-light">
                      <span className="flex items-center gap-1 truncate">📍 {outlet.address}</span>
                      <span className="flex items-center gap-1">⏱ {outlet.deliveryTime}</span>
                    </div>
                  </div>
                  
                  <div className="mt-6 flex gap-3">
                    <Link href={`/menu`} className="flex-1 bg-brand-orange text-white text-center py-2 rounded-lg hover:bg-brand-orange-dark transition-colors font-medium">
                      Order Online
                    </Link>
                    <Link href={`/book?outlet=${outlet.id}`} className="flex-1 border border-brand-orange text-brand-orange text-center py-2 rounded-lg hover:bg-orange-50 transition-colors font-medium">
                      Book Table
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
