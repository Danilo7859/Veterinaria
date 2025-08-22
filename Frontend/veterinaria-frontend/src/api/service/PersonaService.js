import {api} from "../axios";

export const PersonaService = {
  crearPersona: async (data) => {
    const response = await api.post(`/personas/crear`, data);
    return response.data;
  },

  listarPersonas: async () => {
    const response = await api.get(`/personas/listar`);
    return response.data;
  },

  obtenerPersonaPorId: async (id) => {
    const response = await api.get(`/personas/${id}`);
    return response.data;
  },

  actualizarPersonas: async (id, data) => {
    const response = await api.put(`/personas/actualizar/${id}`, data);
    return response.data;
  },

  eliminarPersona: async (id) => {
    const response = await api.delete(`/personas/eliminar/${id}`);
    return response.data;
  }
};