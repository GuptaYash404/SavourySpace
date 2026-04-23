"use client";

import { useEffect, useState, useMemo, Suspense } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useCart } from '@/context/CartContext';
import { useSearchParams, useRouter } from 'next/navigation';

function MenuContent() {
  const searchParams = useSearchParams();
  const search = searchParams.get('search') || '';
  const router = useRouter();

  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { cart, addToCart, updateQuantity, subtotal, deliveryFee, taxes, total } = useCart();

  useEffect(() => {
    async function fetchMenu() {
      try {
        const snapshot = await getDocs(collection(db, 'menuItems'));
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setMenuItems(items);
      } catch (error) {
        console.error("Error fetching menu:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchMenu();
  }, []);

  const filteredItems = useMemo(() => {
    if (!search) return menuItems;
    const lowerSearch = search.toLowerCase();
    return menuItems.filter(item => 
      item.name.toLowerCase().includes(lowerSearch) || 
      item.description.toLowerCase().includes(lowerSearch) ||
      item.category.toLowerCase().includes(lowerSearch)
    );
  }, [menuItems, search]);

  const categories = useMemo(() => {
    const cats = new Set(filteredItems.map(item => item.category));
    return Array.from(cats);
  }, [filteredItems]);

  const getItemsByCategory = (category: string) => {
    return filteredItems.filter(item => item.category === category);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Banner */}
      <div className="relative rounded-2xl overflow-hidden h-64 mb-8">
        <img 
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1600" 
          alt="SavorySpace Main Outlet"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-4xl font-serif font-bold mb-2">SavorySpace Main</h1>
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="flex items-center text-brand-orange"><span className="mr-1">★</span> 4.9 (500+ ratings)</span>
            <span>•</span>
            <span>Authentic Indian • Fine Dining</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content (Categories & Items) */}
        <div className="flex-1 flex gap-8">
          {/* Sidebar */}
          <div className="w-48 hidden md:block">
            <div className="sticky top-24 space-y-2">
              <div className="bg-brand-orange text-white px-4 py-2 rounded-lg font-medium cursor-pointer shadow-md">
                Best Sellers
              </div>
              {categories.map((cat) => (
                <a href={`#${cat.toLowerCase().replace(' ', '-')}`} key={cat} className="block px-4 py-2 text-brand-brown-light hover:text-brand-orange hover:bg-white rounded-lg cursor-pointer transition-colors">
                  {cat}
                </a>
              ))}
            </div>
          </div>

          {/* Menu Sections */}
          <div className="flex-1 space-y-12">
            {loading ? (
              <div className="h-64 flex items-center justify-center">Loading menu...</div>
            ) : filteredItems.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-center">
                <span className="text-4xl mb-4">🔍</span>
                <h3 className="text-xl font-bold">No items found</h3>
                <p className="text-brand-brown-light mt-2">We couldn't find anything matching "{search}".</p>
                <button onClick={() => router.push('/menu')} className="mt-4 text-brand-orange hover:underline font-medium">Clear search</button>
              </div>
            ) : (
              categories.map((cat) => {
                const items = getItemsByCategory(cat as string);
                if (items.length === 0) return null;
                
                return (
                  <div key={cat as string} id={(cat as string).toLowerCase().replace(' ', '-')}>
                    <h2 className="text-2xl font-serif font-bold mb-6 border-b border-brand-gray pb-2">{cat as string}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {items.map((item) => (
                        <div key={item.id} className="bg-white rounded-xl p-4 flex gap-4 hover:shadow-md transition-shadow border border-brand-gray">
                          <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg" />
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <h3 className="font-serif font-bold text-lg leading-tight">{item.name}</h3>
                              <p className="text-xs text-brand-brown-light mt-1 line-clamp-2">{item.description}</p>
                            </div>
                            <div className="flex justify-between items-center mt-2">
                              <span className="font-bold text-brand-brown">₹{item.price}</span>
                              <button 
                                onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, image: item.image })}
                                className="bg-brand-gray hover:bg-orange-100 text-brand-orange px-4 py-1 rounded-full text-sm font-bold transition-colors"
                              >
                                + ADD
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Cart Sidebar */}
        <div className="w-full lg:w-80">
          <div className="sticky top-24 bg-white rounded-2xl p-6 shadow-sm border border-brand-gray">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-serif font-bold">Your Order</h2>
              {cart.length > 0 && (
                <span className="bg-brand-orange text-white text-xs font-bold px-2 py-1 rounded-md">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)} ITEMS
                </span>
              )}
            </div>

            {cart.length === 0 ? (
              <div className="text-center py-8 text-brand-brown-light flex flex-col items-center">
                <span className="text-4xl mb-2">🍽️</span>
                <p>Your cart is empty.</p>
                <p className="text-sm mt-1">Add items to get started.</p>
              </div>
            ) : (
              <>
                <div className="space-y-4 max-h-64 overflow-y-auto hide-scrollbar pr-2 mb-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center">
                      <div className="flex-1 pr-2">
                        <h4 className="font-medium text-sm text-brand-brown truncate">{item.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="font-bold text-xs">₹{item.price * item.quantity}</span>
                        </div>
                      </div>
                      <div className="flex items-center bg-brand-gray rounded-md border border-gray-200">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 text-brand-brown hover:text-brand-orange transition-colors"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 text-brand-brown hover:text-brand-orange transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 border-t border-brand-gray pt-4 mb-6 text-sm">
                  <div className="flex justify-between text-brand-brown-light">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-brand-brown-light">
                    <span>Delivery Fee</span>
                    <span>₹{deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-brand-brown-light">
                    <span>Taxes & Charges</span>
                    <span>₹{taxes.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg text-brand-brown mt-2 pt-2 border-t border-brand-gray">
                    <span>Total</span>
                    <span className="text-brand-orange">₹{total.toFixed(2)}</span>
                  </div>
                </div>

                <button 
                  onClick={() => router.push('/checkout')}
                  className="w-full bg-brand-orange text-white py-3 rounded-xl font-bold hover:bg-brand-orange-dark transition-colors shadow-md hover:shadow-lg"
                >
                  Checkout Now
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="h-screen flex items-center justify-center text-xl font-serif">Loading Menu...</div>}>
      <MenuContent />
    </Suspense>
  );
}
