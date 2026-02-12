'use client';
import { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '@/lib/firebase';

export const usePetLocations = () => {
  const [locations, setLocations] = useState<any[]>([]);
  const [path, setPath] = useState<[number, number][]>([]); 

  useEffect(() => {
    const locationsRef = ref(db, 'locations');

    const unsubscribe = onValue(locationsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const formattedData = Object.entries(data).map(([id, val]: any) => {
          const newPos: [number, number] = [val.lat || 0, val.lng || 0];
          setPath(prev => [...prev.slice(-49), newPos]);

          return {
            id,
            latitude: val.lat || 0,
            longitude: val.lng || 0,
            petName: val.petName || 'Mascota',
          };
        });
        setLocations(formattedData);
      }
    });

    return () => unsubscribe();
  }, []);

  return { locations, path };
};