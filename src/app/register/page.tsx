'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { ownerService } from '@/services/api';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState({ phone: '', address: '' });

  useEffect(() => {
    if (!user) router.push('/');
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const newOwner = {
      email: user.email,
      fullName: user.displayName,
      phone: formData.phone,
      address: formData.address
    };

    const result = await ownerService.create(newOwner);
    if (result) {
      router.push('/dashboard'); 
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-50 p-4">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full">
        <h2 className="text-2xl font-bold mb-2 text-black">🐾 Completa tu perfil</h2>
        <p className="text-gray-500 mb-6">Hola {user?.displayName}, necesitamos unos datos extra para continuar.</p>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Teléfono</label>
            <input 
              type="text" required
              className="w-full p-3 border rounded-lg mt-1 text-black"
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Dirección</label>
            <input 
              type="text" required
              className="w-full p-3 border rounded-lg mt-1 text-black"
              onChange={(e) => setFormData({...formData, address: e.target.value})}
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700">
            Finalizar Registro
          </button>
        </div>
      </form>
    </div>
  );
}