'use client';
import { useEffect, useState, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';
import { petService, ownerService } from '@/services/api';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';

import PetSimulator from '@/components/PetSimulator';
import RegisterPetModal from '@/components/RegisterPetModal';

const PetMap = dynamic(() => import('@/components/PetMap'), {
    ssr: false,
    loading: () => <div className="h-full w-full flex items-center justify-center bg-gray-100 italic">Cargando mapa...</div>
});

export default function Dashboard() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { user, loading, logout } = useAuth();
    const router = useRouter();
    const [myPets, setMyPets] = useState([]);
    const [ownerData, setOwnerData] = useState<any>(null);
    const [isChecking, setIsChecking] = useState(true);

    const fetchPets = useCallback(async () => {
        if (user?.uid) {
            try {
                const data = await petService.getByOwner(user.uid);
                setMyPets(data);
            } catch (error) {
                console.error("Error cargando mascotas:", error);
            }
        }
    }, [user]);

    useEffect(() => {
        async function verifyAndLoad() {
            if (!loading) {
                if (!user) {
                    router.push('/');
                    return;
                }
                try {
                    const owner = await ownerService.getByEmail(user.email!);
                    if (!owner) {
                        router.push('/register');
                    } else {
                        setOwnerData(owner);
                        await fetchPets();
                        setIsChecking(false);
                    }
                } catch (err) {
                    console.error("Error verificando dueño", err);
                    setIsChecking(false);
                }
            }
        }
        verifyAndLoad();
    }, [user, loading, router, fetchPets]);

    if (loading || isChecking) {
        return <div className="h-screen flex items-center justify-center font-bold">Cargando G-Pets...</div>;
    }

    return (
        <div className="flex h-screen bg-gray-50 font-sans">
            <aside className="w-85 bg-white shadow-2xl p-6 flex flex-col border-r border-gray-100 z-10">
                <div className="flex items-center gap-3 mb-10 px-2">
                    <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-200">
                        <span className="text-2xl text-white">🐾</span>
                    </div>
                    <h2 className="text-2xl font-black text-gray-800 tracking-tight">G-Pets</h2>
                </div>

                <div className="p-5 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl mb-8 border border-blue-100 shadow-sm">
                    <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-3">Tu Perfil de Dueño</p>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 text-gray-700">
                            <span className="bg-white p-1.5 rounded-md shadow-sm text-sm">📍</span>
                            <span className="font-semibold text-sm truncate">{ownerData?.address || 'Lima, Perú'}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600">
                            <span className="bg-white p-1.5 rounded-md shadow-sm text-sm">📞</span>
                            <span className="text-xs font-medium">{ownerData?.phone || 'Sin teléfono'}</span>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto pr-2 space-y-8 custom-scrollbar">
                    {/* Acción Principal */}
                    <section>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-4 rounded-2xl shadow-lg shadow-blue-100 transition-all flex items-center justify-center gap-3 group active:scale-95"
                        >
                            <span className="bg-white/20 rounded-lg p-1 group-hover:rotate-90 transition-transform">➕</span>
                            Registrar Mascota
                        </button>
                    </section>

                    {isModalOpen && (
                        <RegisterPetModal
                            onClose={() => setIsModalOpen(false)}
                            onPetCreated={() => {
                                fetchPets();
                                setIsModalOpen(false);
                            }}
                        />
                    )}

                    {/* Listado de Mascotas */}
                    <section>
                        <div className="flex justify-between items-center mb-5 px-2">
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                                Mis Mascotas ({myPets.length})
                            </h3>
                        </div>

                        <div className="space-y-4">
                            {myPets.length === 0 ? (
                                <p className="text-sm text-gray-400 italic text-center py-10">No hay mascotas registradas.</p>
                            ) : (

                                myPets.map((pet: any) => (
                                    <div key={pet.id} className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm relative flex flex-col gap-4">

                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className="font-black text-gray-800 text-lg leading-tight">{pet.name}</p>
                                                <p className="text-[10px] text-blue-500 font-bold uppercase tracking-wider mt-1">
                                                    {pet.species || 'Mascota'}
                                                </p>
                                            </div>

                                            <button
                                                onClick={() => window.dispatchEvent(new CustomEvent('center-map', { detail: { petId: pet.id } }))}
                                                className="p-2 bg-gray-50 text-gray-400 hover:text-blue-600 rounded-xl transition-colors"
                                            >
                                                📍
                                            </button>
                                        </div>

                                        <PetSimulator petId={pet.id} />

                                        <div className="flex justify-end border-t border-gray-50 pt-2">
                                            <button
                                                onClick={async () => {
                                                    if (confirm(`¿Eliminar a ${pet.name}?`)) {
                                                        await petService.delete(pet.id);
                                                        fetchPets();
                                                    }
                                                }}
                                                className="flex items-center gap-1 text-[10px] font-bold text-gray-300 hover:text-red-500 transition-colors uppercase tracking-tighter"
                                            >
                                                <span>🗑️</span> Eliminar
                                            </button>
                                        </div>
                                    </div>
                                ))

                            )}
                        </div>
                    </section>
                </div>

                {/* Logout */}
                <div className="mt-auto pt-6 border-t border-gray-50">
                    <button
                        onClick={logout}
                        className="w-full p-4 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all font-bold flex items-center justify-center gap-3 text-sm"
                    >
                        <span>🚪</span> Cerrar Sesión
                    </button>
                </div>
            </aside>

            {/* CONTENIDO PRINCIPAL */}
            <main className="flex-1 flex flex-col p-8 relative overflow-hidden">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Mapa en Tiempo Real</h1>
                        <p className="text-gray-500 font-medium mt-1">Monitoreo activo en la ciudad de Lima</p>
                    </div>

                    <div className="flex items-center gap-4 bg-white p-2.5 pr-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="relative">
                            <img
                                src={user?.photoURL || 'https://ui-avatars.com/api/?name=User'}
                                className="w-11 h-11 rounded-xl border-2 border-white shadow-sm object-cover"
                                alt="avatar"
                            />
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase leading-none mb-1">Usuario</p>
                            <p className="text-sm font-bold text-gray-800 leading-none">{user?.displayName}</p>
                        </div>
                    </div>
                </header>

                {/* Contenedor del Mapa con profundidad */}
                <div className="flex-1 bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200 overflow-hidden border-8 border-white relative z-0">
                    <PetMap />
                </div>
            </main>
        </div>
    );
}