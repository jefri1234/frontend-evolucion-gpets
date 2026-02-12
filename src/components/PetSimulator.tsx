'use client';
import { petService } from '@/services/api';
import { useState, useEffect } from 'react';

export default function PetSimulator({ petId }: { petId: string }) {
  const [isMoving, setIsMoving] = useState(false);

  const simulate = async () => {
    if (isMoving) return; 
    setIsMoving(true);
    

    let lat = -12.046374;
    let lng = -77.042793;

    window.dispatchEvent(new CustomEvent('focus-pet', { detail: { petId } }));

    const interval = setInterval(async () => {

      lat += (Math.random() - 0.5) * 0.0005;
      lng += (Math.random() - 0.5) * 0.0005;


      const safeLat = lat > 0 ? -lat : lat;
      const safeLng = lng > 0 ? -lng : lng;

      try {
        await petService.updateLocation(petId, safeLat, safeLng);
      } catch (err) {
        console.error("Error actualizando", err);
      }
    }, 2000);

    setTimeout(() => {
      clearInterval(interval);
      setIsMoving(false);
    }, 30000);
  };

  return (
    <button 
      onClick={simulate} 
      className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-[10px] transition-all ${
        isMoving 
        ? 'bg-red-100 text-red-600 animate-pulse border border-red-200' 
        : 'bg-green-500 text-white hover:bg-green-600 shadow-md'
      }`}
    >
      {isMoving ? '🛰️ EN VIVO...' : '📍 RASTREAR'}
    </button>
  );
}