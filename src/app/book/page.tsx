"use client";

import { useState, useEffect, Suspense } from 'react';
import { collection, addDoc, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useSearchParams, useRouter } from 'next/navigation';

function BookingForm() {
  const searchParams = useSearchParams();
  const defaultOutlet = searchParams.get('outlet') || '';
  const router = useRouter();

  const [outlets, setOutlets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    outletId: defaultOutlet,
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: ''
  });

  useEffect(() => {
    async function fetchOutlets() {
      try {
        const snapshot = await getDocs(collection(db, 'outlets'));
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setOutlets(items);
        if (!defaultOutlet && items.length > 0) {
          setFormData(prev => ({ ...prev, outletId: items[0].id }));
        }
      } catch (error) {
        console.error("Error fetching outlets:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchOutlets();
  }, [defaultOutlet]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        ...formData,
        createdAt: new Date().toISOString(),
        status: 'Confirmed'
      });
      setSuccess(true);
    } catch (error) {
      console.error("Error booking table:", error);
      alert("There was an error booking your table. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-brand-gray text-center max-w-lg mx-auto mt-12">
        <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <h2 className="text-3xl font-serif font-bold mb-4">Table Reserved!</h2>
        <p className="text-brand-brown-light mb-8">
          Thank you, {formData.name}. Your table for {formData.guests} on {formData.date} at {formData.time} is confirmed. We look forward to serving you!
        </p>
        <button 
          onClick={() => router.push('/')}
          className="bg-brand-orange text-white px-8 py-3 rounded-full font-bold hover:bg-brand-orange-dark transition-colors"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-serif font-bold mb-4">Reserve Your Experience</h1>
        <p className="text-brand-brown-light">Join us for an unforgettable culinary journey. Secure your table in advance.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-md border border-brand-gray">
        {loading ? (
          <div className="h-64 flex items-center justify-center">Loading options...</div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Outlet Selection */}
              <div className="md:col-span-2 space-y-2">
                <label className="block text-sm font-medium text-brand-brown">Select Outlet</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {outlets.map((outlet) => (
                    <div 
                      key={outlet.id}
                      onClick={() => setFormData({ ...formData, outletId: outlet.id })}
                      className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${formData.outletId === outlet.id ? 'border-brand-orange bg-orange-50' : 'border-gray-200 hover:border-brand-orange/50'}`}
                    >
                      <h3 className="font-bold">{outlet.name}</h3>
                      <p className="text-xs text-gray-500 mt-1">{outlet.address}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-brand-brown">Full Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-3 rounded-lg border border-gray-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none bg-brand-gray/30" />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-brand-brown">Email Address</label>
                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-3 rounded-lg border border-gray-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none bg-brand-gray/30" />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-brand-brown">Phone Number</label>
                <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full p-3 rounded-lg border border-gray-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none bg-brand-gray/30" />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-brand-brown">Number of Guests</label>
                <select name="guests" value={formData.guests} onChange={handleChange} className="w-full p-3 rounded-lg border border-gray-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none bg-brand-gray/30">
                  {[1,2,3,4,5,6,7,8].map(num => <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>)}
                  <option value="9+">9+ (Contact us directly)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-brand-brown">Date</label>
                <input required type="date" name="date" value={formData.date} onChange={handleChange} className="w-full p-3 rounded-lg border border-gray-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none bg-brand-gray/30" />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-brand-brown">Time</label>
                <select name="time" value={formData.time} onChange={handleChange} className="w-full p-3 rounded-lg border border-gray-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none bg-brand-gray/30">
                  <option value="">Select a time</option>
                  <option value="18:00">18:00 (6:00 PM)</option>
                  <option value="18:30">18:30 (6:30 PM)</option>
                  <option value="19:00">19:00 (7:00 PM)</option>
                  <option value="19:30">19:30 (7:30 PM)</option>
                  <option value="20:00">20:00 (8:00 PM)</option>
                  <option value="20:30">20:30 (8:30 PM)</option>
                  <option value="21:00">21:00 (9:00 PM)</option>
                </select>
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="block text-sm font-medium text-brand-brown">Special Requests (Optional)</label>
                <textarea name="specialRequests" value={formData.specialRequests} onChange={handleChange} rows={3} className="w-full p-3 rounded-lg border border-gray-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none bg-brand-gray/30 placeholder-gray-400" placeholder="Anniversary, Dietary requirements, etc."></textarea>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={submitting || !formData.outletId || !formData.time || !formData.date}
              className="w-full bg-brand-orange text-white py-4 rounded-xl font-bold hover:bg-brand-orange-dark transition-colors disabled:bg-brand-orange/50 shadow-md"
            >
              {submitting ? 'Confirming...' : 'Confirm Reservation'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading Booking Flow...</div>}>
      <BookingForm />
    </Suspense>
  );
}
