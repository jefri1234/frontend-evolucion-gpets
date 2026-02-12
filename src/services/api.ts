import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
});

export const ownerService = {
  getByEmail: async (email: string) => {
    try {
      const response = await api.get(`/owners/by-email/${email}`);
      return response.data;
    } catch (error) {
      return null;
    }
  },
  create: async (ownerData: any) => {
    const response = await api.post('/owners', ownerData);
    return response.data;
  }
};

export const petService = {

  getByOwner: async (ownerId: string) => {
    const { data } = await api.get(`/pets/owner/${ownerId}`);
    return data;
  },

  create: async (petData: any) => {
    const { data } = await api.post('/pets', petData);
    return data;
  },

  updateLocation: async (id: string, lat: number, lng: number) => {
    const { data } = await api.patch(`/pets/${id}/location`, {
      latitude: lat,
      longitude: lng,
    });
    return data;
  },

  delete: async (id: string) => {
    const { data } = await api.delete(`/pets/${id}`);
    return data;
  },
};