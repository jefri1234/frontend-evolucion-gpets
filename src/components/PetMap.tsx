'use client';
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet';
import { useEffect, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { usePetLocations } from '@/hooks/usePetLocations';

function MapController({ locations }: { locations: any[] }) {
  const map = useMap();
  const [activePetId, setActivePetId] = useState<string | null>(null);

  useEffect(() => {

    const handleFocus = (e: any) => {
      setActivePetId(e.detail.petId);
      map.setZoom(18); 
    };

    window.addEventListener('focus-pet', handleFocus);
    return () => window.removeEventListener('focus-pet', handleFocus);
  }, [map]);

  useEffect(() => {
    if (activePetId) {
      const activePet = locations.find(p => p.id === activePetId);
      if (activePet) {
        map.panTo([activePet.latitude, activePet.longitude], { animate: true });
      }
    }
  }, [locations, activePetId, map]);

  return null;
}

const petIcon = L.icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
  iconSize: [45, 45],
  iconAnchor: [22, 45],
});

export default function PetMap() {
  const { locations, path } = usePetLocations();

  return (
    <div className="h-full w-full relative">
      <MapContainer 
        center={[-12.046374, -77.042793]} 
        zoom={15} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        
        {/* rastro */}
        <Polyline positions={path} pathOptions={{ color: '#3b82f6', weight: 4, dashArray: '5, 10' }} />

        {/* Controlador de cámara */}
        <MapController locations={locations} />

        {locations.map((pet) => (
          <Marker key={pet.id} position={[pet.latitude, pet.longitude]} icon={petIcon}>
            <Popup><b className="text-blue-600">{pet.petName}</b><br/>En movimiento...</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}