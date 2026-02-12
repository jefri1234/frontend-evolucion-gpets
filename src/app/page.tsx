'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LoginPage() {
  const { user, loginWithGoogle, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  if (loading) return <div className="flex h-screen items-center justify-center">Cargando...</div>;

  return (
    <div className="flex flex-col h-screen items-center justify-center bg-gray-50">
      <div className="p-8 bg-white shadow-xl rounded-2xl border border-gray-100 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">🐾 G-Pets</h1>
        <p className="text-gray-500 mb-6">Inicia sesión para cuidar a tu mascota</p>
        
        <button
          onClick={loginWithGoogle}
          className="flex items-center gap-3 px-6 py-3 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-all font-medium"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
          Continuar con Google
        </button>
      </div>
    </div>
  );
}