'use client';
import { useState } from 'react';
import { petService } from '@/services/api';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPetForm({ onPetCreated }: { onPetCreated: () => void }) {
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [type, setType] = useState('Dog');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await petService.create({
        name,
        type,
        ownerId: user?.uid, 
        status: 'active'
      });
      alert('¡Mascota registrada!');
      setName('');
      onPetCreated(); 
    } catch (error) {
      console.error("Error al registrar mascota:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow-sm border mb-4">
      <h3 className="font-bold mb-2">Registrar Nueva Mascota</h3>
      <div className="flex gap-2">
        <input 
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nombre (ej. Firulais)"
          className="flex-1 p-2 border rounded"
          required
        />
        <select value={type} onChange={(e) => setType(e.target.value)} className="p-2 border rounded">
          <option value="Dog">Perro</option>
          <option value="Cat">Gato</option>
        </select>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Añadir
        </button>
      </div>
    </form>
  );
}