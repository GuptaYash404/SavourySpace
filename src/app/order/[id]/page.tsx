"use client";

import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';

const MapWithNoSSR = dynamic(() => import('@/components/Map'), { ssr: false });

export default function OrderTrackingPage() {
  const params = useParams();
  const router = useRouter();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      if (!params.id) return;
      try {
        const docRef = doc(db, 'orders', params.id as string);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setOrder({ id: docSnap.id, ...docSnap.data() });
        } else {
          console.error("Order not found");
        }
      } catch (error) {
        console.error("Error fetching order:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchOrder();
  }, [params.id]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading your order...</div>;
  }

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-2xl font-bold mb-4">Order Not Found</h1>
        <button onClick={() => router.push('/')} className="text-brand-orange hover:underline">Return Home</button>
      </div>
    );
  }

  return (
    <div className="bg-brand-cream/30 min-h-[calc(100vh-80px)]">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Tracking */}
          <div className="flex-1 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-brand-orange rounded-full flex items-center justify-center text-white shrink-0 mt-1 shadow-md">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <div>
                <h1 className="text-2xl font-serif font-bold text-brand-brown">Order Placed Successfully!</h1>
                <p className="text-brand-brown-light mt-1">Your culinary journey has begun. We'll have it ready shortly.</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-brand-gray overflow-hidden">
              <div className="flex justify-between items-start mb-8 border-b border-gray-100 pb-6">
                <div>
                  <p className="text-sm text-brand-orange font-bold uppercase tracking-wide mb-1">Estimated Delivery</p>
                  <p className="text-xl font-medium">{order.deliveryTime === 'ASAP' ? '25-35 minutes' : order.deliveryTime}</p>
                </div>
                <div className="bg-orange-50 text-brand-orange px-4 py-2 rounded-lg font-mono text-sm border border-orange-100">
                  Order ID: #{order.id.slice(0, 6).toUpperCase()}
                </div>
              </div>

              {/* Timeline */}
              <div className="relative pt-6 pb-12 px-4">
                <div className="absolute top-10 left-10 right-10 h-0.5 bg-gray-200">
                  <div className="h-full bg-brand-orange w-1/3"></div>
                </div>
                
                <div className="relative flex justify-between">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-brand-orange rounded-full text-white flex items-center justify-center relative z-10 shadow-md">
                      <span className="text-xs">1</span>
                    </div>
                    <span className="text-xs font-bold text-brand-brown mt-3">Order Received</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-brand-orange rounded-full text-white flex items-center justify-center relative z-10 shadow-md ring-4 ring-orange-100">
                      <span className="text-xs">2</span>
                    </div>
                    <span className="text-xs font-bold text-brand-brown mt-3">Preparing</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-white border-2 border-gray-300 rounded-full text-gray-400 flex items-center justify-center relative z-10">
                      <span className="text-xs">3</span>
                    </div>
                    <span className="text-xs font-medium text-gray-400 mt-3">On the way</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-white border-2 border-gray-300 rounded-full text-gray-400 flex items-center justify-center relative z-10">
                      <span className="text-xs">4</span>
                    </div>
                    <span className="text-xs font-medium text-gray-400 mt-3">Delivered</span>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="relative h-64 rounded-2xl overflow-hidden mt-6 bg-brand-brown-light group">
                <MapWithNoSSR 
                  initialAddress={order.address || ''} 
                  onAddressSelect={() => {}} 
                  readonly={true}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-[400]" />
                <div className="absolute bottom-4 right-4 bg-white p-3 rounded-xl shadow-lg flex items-center gap-3 z-[500]">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-xl">
                    🛵
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-tight">Rahul is nearby</p>
                    <p className="text-xs text-brand-brown-light flex items-center gap-1">
                      <span className="text-yellow-500">★</span> 4.9 <span className="mx-1">•</span> Gold Partner
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <button className="flex-1 bg-brand-orange text-white py-3 rounded-xl font-bold shadow-md hover:bg-brand-orange-dark transition-colors">
                  Track Order Status
                </button>
                <button onClick={() => router.push('/')} className="flex-1 border border-brand-brown text-brand-brown py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors">
                  Go to Home
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="w-full lg:w-[350px] space-y-6">
            {/* Delivery Address Card */}
            <div className="bg-[#faece0] rounded-2xl p-6 border border-brand-orange/20 shadow-sm">
              <p className="text-xs text-brand-orange font-bold uppercase tracking-wider mb-3">Delivery Address</p>
              <div className="flex gap-3">
                <span className="text-brand-orange mt-0.5">📍</span>
                <p className="text-sm font-medium text-brand-brown whitespace-pre-line leading-relaxed">
                  {order.address}
                </p>
              </div>
            </div>

            {/* Receipt Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-gray">
              <p className="text-xs text-brand-orange font-bold uppercase tracking-wider mb-6">Order Summary</p>
              
              <div className="space-y-4 mb-6 border-b border-dashed border-gray-200 pb-6">
                {order.items.map((item: any) => (
                  <div key={item.id} className="flex gap-3">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm text-brand-brown">{item.name}</h4>
                      <p className="text-xs text-brand-brown-light mt-0.5">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-medium">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm mb-6 border-b border-dashed border-gray-200 pb-6">
                <div className="flex justify-between text-brand-brown-light">
                  <span>Subtotal</span>
                  <span>₹{order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-brand-brown-light">
                  <span>Delivery Fee</span>
                  <span className="text-green-600 font-medium">{order.deliveryFee === 0 ? 'FREE' : `₹${order.deliveryFee.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-brand-brown-light">
                  <span>Taxes & Charges</span>
                  <span>₹{order.taxes.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between font-bold text-lg text-brand-brown mb-6">
                <span>Total Paid</span>
                <span>₹{order.total.toFixed(2)}</span>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 flex items-center justify-between border border-gray-100">
                <div className="flex items-center gap-2 text-sm text-brand-brown-light">
                  <span>🎧</span> Need help with your order?
                </div>
                <button className="text-brand-orange text-sm font-bold hover:underline">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
