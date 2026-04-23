"use client";

import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix leaflet marker icon issue in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapProps {
  initialAddress: string;
  onAddressSelect: (address: string) => void;
  centerPos?: L.LatLng | null;
  readonly?: boolean;
}

function LocationMarker({ onLocationSelect, centerPos, readonly }: { onLocationSelect: (latlng: L.LatLng) => void, centerPos?: L.LatLng | null, readonly?: boolean }) {
  const [position, setPosition] = useState<L.LatLng | null>(null);
  
  const map = useMapEvents({
    click(e) {
      if (readonly) return;
      setPosition(e.latlng);
      onLocationSelect(e.latlng);
      map.flyTo(e.latlng, map.getZoom());
    },
    locationfound(e) {
      if (!centerPos) {
        setPosition(e.latlng);
        onLocationSelect(e.latlng);
        map.flyTo(e.latlng, map.getZoom());
      }
    },
  });

  useEffect(() => {
    if (centerPos) {
      setPosition(centerPos);
      map.flyTo(centerPos, 15);
    } else {
      map.locate();
    }
  }, [map, centerPos]);

  return position === null ? null : (
    <Marker position={position}></Marker>
  );
}

export default function Map({ initialAddress, onAddressSelect, centerPos, readonly }: MapProps) {
  const [loading, setLoading] = useState(false);

  const handleLocationSelect = async (latlng: L.LatLng) => {
    if (readonly) return;
    setLoading(true);
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latlng.lat}&lon=${latlng.lng}`);
      const data = await response.json();
      if (data && data.display_name) {
        onAddressSelect(data.display_name);
      }
    } catch (error) {
      console.error("Error reverse geocoding:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full h-64 rounded-xl overflow-hidden border border-gray-300">
      <MapContainer 
        center={[19.0760, 72.8777]} // Default to Mumbai
        zoom={13} 
        scrollWheelZoom={true} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker onLocationSelect={handleLocationSelect} centerPos={centerPos} readonly={readonly} />
      </MapContainer>
      {loading && (
        <div className="absolute inset-0 bg-white/50 flex items-center justify-center z-[1000] backdrop-blur-sm">
          <span className="bg-brand-orange text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">Loading Address...</span>
        </div>
      )}
    </div>
  );
}
