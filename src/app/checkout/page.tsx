"use client";

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useAddress } from '@/context/AddressContext';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import LocationPickerModal from '@/components/LocationPickerModal';

export default function CheckoutPage() {
  const { cart, subtotal, deliveryFee, taxes, total, clearCart } = useCart();
  const { address, setAddress } = useAddress();
  const router = useRouter();
  
  const [deliveryTime, setDeliveryTime] = useState('ASAP');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [placingOrder, setPlacingOrder] = useState(false);
  
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [tempAddress, setTempAddress] = useState(address);

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-serif font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-brand-brown-light mb-8">Add some delicious items from our menu before checking out.</p>
        <button onClick={() => router.push('/menu')} className="bg-brand-orange text-white px-8 py-3 rounded-full font-bold">
          Browse Menu
        </button>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    setPlacingOrder(true);
    try {
      const orderData = {
        items: cart,
        subtotal,
        deliveryFee,
        taxes,
        total,
        address,
        deliveryTime,
        paymentMethod,
        status: 'Order Received',
        createdAt: new Date().toISOString()
      };
      
      const docRef = await addDoc(collection(db, 'orders'), orderData);
      clearCart();
      router.push(`/order/${docRef.id}`);
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Failed to place order. Please try again.");
      setPlacingOrder(false);
    }
  };

  const handleSaveLocation = () => {
    setAddress(tempAddress);
    setIsLocationModalOpen(false);
  };

  return (
    <div className="bg-brand-cream/50 min-h-[calc(100vh-80px)] relative">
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

      <div className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-serif font-bold text-brand-orange-dark mb-8">Secure Checkout</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Details */}
          <div className="flex-1 space-y-8">
            {/* Delivery Address */}
            <section>
              <h2 className="flex items-center gap-2 font-bold mb-4">
                <span className="text-xl">📍</span> Delivery Address
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border-2 border-brand-orange bg-orange-50 rounded-xl p-4 relative">
                  <div className="absolute top-4 right-4 text-brand-orange">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                  </div>
                  <span className="bg-brand-orange text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Default</span>
                  <div className="mt-3 text-sm text-brand-brown whitespace-pre-line leading-relaxed truncate max-h-20 whitespace-normal">
                    {address}
                  </div>
                </div>
                
                <div onClick={() => { setTempAddress(address); setIsLocationModalOpen(true); }} className="border border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-white transition-colors text-brand-brown-light">
                  <span className="text-2xl mb-2">✏️</span>
                  <span className="text-sm font-medium">Edit / Add New Address</span>
                </div>
              </div>
            </section>

            {/* Delivery Time */}
            <section>
              <h2 className="flex items-center gap-2 font-bold mb-4">
                <span className="text-xl">⏱</span> Delivery Time
              </h2>
              <div className="flex bg-brand-gray/50 rounded-full p-1 max-w-md">
                <button 
                  onClick={() => setDeliveryTime('ASAP')}
                  className={`flex-1 py-3 rounded-full text-sm font-medium transition-colors ${deliveryTime === 'ASAP' ? 'bg-white shadow text-brand-brown' : 'text-brand-brown-light hover:bg-brand-gray'}`}
                >
                  ASAP (25–35 min)
                </button>
                <button 
                  onClick={() => setDeliveryTime('LATER')}
                  className={`flex-1 py-3 rounded-full text-sm font-medium transition-colors ${deliveryTime === 'LATER' ? 'bg-white shadow text-brand-brown' : 'text-brand-brown-light hover:bg-brand-gray'}`}
                >
                  Schedule for later
                </button>
              </div>
            </section>

            {/* Payment Method */}
            <section>
              <h2 className="flex items-center gap-2 font-bold mb-4">
                <span className="text-xl">💵</span> Payment Method
              </h2>
              <div className="space-y-3">
                <label className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'card' ? 'border-brand-orange bg-orange-50/50' : 'border-gray-200 bg-white hover:border-brand-orange/30'}`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="text-brand-orange focus:ring-brand-orange" />
                    <span className="font-medium">Credit / Debit Card</span>
                  </div>
                  <span className="text-sm text-gray-500">Visa •••• 4242</span>
                </label>
                
                <label className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'upi' ? 'border-brand-orange bg-orange-50/50' : 'border-gray-200 bg-white hover:border-brand-orange/30'}`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="text-brand-orange focus:ring-brand-orange" />
                    <span className="font-medium">UPI (Google Pay, PhonePe)</span>
                  </div>
                </label>
                
                <label className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'wallet' ? 'border-brand-orange bg-orange-50/50' : 'border-gray-200 bg-white hover:border-brand-orange/30'}`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" checked={paymentMethod === 'wallet'} onChange={() => setPaymentMethod('wallet')} className="text-brand-orange focus:ring-brand-orange" />
                    <span className="font-medium">Digital Wallets</span>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Right Column: Order Summary */}
          <div className="w-full lg:w-96">
            <div className="bg-[#f5ece5] rounded-2xl p-6 sticky top-24">
              <h2 className="font-serif font-bold text-lg mb-6">Order Summary</h2>
              
              <div className="space-y-4 max-h-64 overflow-y-auto hide-scrollbar mb-6">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1 flex flex-col justify-center">
                      <div className="flex justify-between items-start">
                        <h4 className="font-medium text-sm text-brand-brown">{item.name}</h4>
                        <span className="text-sm font-medium">₹{item.price * item.quantity}</span>
                      </div>
                      <span className="text-xs text-brand-brown-light mt-1">Qty: {item.quantity}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 mb-6">
                <input type="text" placeholder="Promo code" className="flex-1 px-4 py-2 rounded-full border border-gray-300 outline-none focus:border-brand-orange bg-white text-sm" />
                <button className="bg-gray-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-700 transition-colors">Apply</button>
              </div>

              <div className="space-y-3 text-sm border-t border-brand-brown/10 pt-4 mb-6">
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
                <div className="flex justify-between font-bold text-base text-brand-brown mt-2">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={handlePlaceOrder}
                disabled={placingOrder}
                className="w-full bg-brand-orange text-white py-4 rounded-xl font-bold hover:bg-brand-orange-dark transition-colors shadow-md disabled:opacity-70"
              >
                {placingOrder ? 'Processing...' : 'Place Order'}
              </button>
              
              <p className="text-xs text-center text-brand-brown-light mt-4 flex items-center justify-center gap-1">
                <span>🔒</span> Secure encrypted transaction
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
