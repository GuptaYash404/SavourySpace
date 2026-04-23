"use client";

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';

const MapWithNoSSR = dynamic(() => import('@/components/Map'), { ssr: false });

interface LocationPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (address: string) => void;
  currentAddress: string;
}

export default function LocationPickerModal({ isOpen, onClose, onSave, currentAddress }: LocationPickerModalProps) {
  const [address, setAddress] = useState(currentAddress);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [centerPos, setCenterPos] = useState<any>(null); // To force map to fly to this pos
  const searchTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setAddress(currentAddress);
  }, [currentAddress, isOpen]);

  useEffect(() => {
    if (searchQuery.length > 2) {
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
      searchTimeout.current = setTimeout(async () => {
        setIsSearching(true);
        try {
          // OpenStreetMap Nominatim search
          const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=5&countrycodes=in`);
          const data = await res.json();
          setSuggestions(data);
        } catch (error) {
          console.error("Search failed:", error);
        } finally {
          setIsSearching(false);
        }
      }, 500);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  const handleSuggestionClick = (suggestion: any) => {
    const lat = parseFloat(suggestion.lat);
    const lon = parseFloat(suggestion.lon);
    setCenterPos({ lat, lng: lon });
    setAddress(suggestion.display_name);
    setSearchQuery('');
    setSuggestions([]);
  };

  const handleGPSLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCenterPos({ lat: position.coords.latitude, lng: position.coords.longitude });
          // Map component's LocationMarker will reverse geocode and set address automatically since we pass setAddress to onAddressSelect
        },
        (error) => {
          alert('Failed to get your location. Please check your browser permissions.');
          console.error(error);
        }
      );
    } else {
      alert('Geolocation is not supported by your browser');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 backdrop-blur-sm sm:items-center p-4 pt-10">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden relative">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h3 className="text-xl font-bold font-serif text-brand-brown">Select Delivery Location</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition text-gray-500">
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Search & GPS */}
        <div className="p-4 bg-gray-50/50">
          <div className="relative z-20">
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for area, street name..."
              className="w-full p-4 pl-12 border border-gray-200 rounded-xl shadow-sm focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange outline-none transition"
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-orange">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>

            {/* Suggestions Dropdown */}
            {(suggestions.length > 0 || isSearching) && (
              <div className="absolute w-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 max-h-64 overflow-y-auto z-50">
                {isSearching ? (
                  <div className="p-4 text-center text-sm text-gray-500">Searching...</div>
                ) : (
                  suggestions.map((s, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => handleSuggestionClick(s)}
                      className="p-4 hover:bg-orange-50 border-b border-gray-50 last:border-0 cursor-pointer transition flex items-start gap-3"
                    >
                      <span className="mt-1 text-brand-orange">
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                      </span>
                      <div className="flex-1">
                        <p className="font-bold text-brand-brown text-sm line-clamp-1">{s.display_name.split(',')[0]}</p>
                        <p className="text-xs text-brand-brown-light line-clamp-1 mt-0.5">{s.display_name}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          <button 
            onClick={handleGPSLocation}
            className="mt-4 flex items-center gap-3 w-full p-4 bg-white border border-gray-200 rounded-xl hover:border-brand-orange/50 hover:bg-orange-50/30 transition text-left cursor-pointer group"
          >
            <span className="text-brand-orange group-hover:scale-110 transition-transform">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 5 8.268 7.943 9.542 12-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
            </span>
            <div>
              <p className="font-bold text-brand-brown">Get current location</p>
              <p className="text-xs text-brand-brown-light">Using GPS</p>
            </div>
          </button>
        </div>

        {/* Map & Address Confirm */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-white relative z-10">
          <p className="text-sm font-medium text-brand-brown-light">Or drag the pin to set location:</p>
          <div className="h-48 sm:h-64 rounded-xl overflow-hidden shadow-inner border border-gray-200">
            <MapWithNoSSR initialAddress={address} onAddressSelect={setAddress} centerPos={centerPos} />
          </div>
          
          <div>
            <label className="text-xs font-bold text-brand-brown-light uppercase tracking-wider mb-2 block">Complete Address</label>
            <textarea 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange outline-none text-sm text-brand-brown bg-gray-50/50"
              rows={2}
              placeholder="House/Flat No., Building Name, Landmark..."
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-100 bg-white grid grid-cols-2 gap-4">
          <button onClick={onClose} className="py-3 rounded-xl border border-gray-200 font-bold text-gray-600 hover:bg-gray-50 transition">Cancel</button>
          <button 
            onClick={() => { onSave(address); onClose(); }} 
            className="py-3 rounded-xl bg-brand-orange text-white font-bold hover:bg-brand-orange-dark transition shadow-md hover:shadow-lg disabled:opacity-50"
            disabled={!address}
          >
            Confirm Location
          </button>
        </div>
      </div>
    </div>
  );
}
