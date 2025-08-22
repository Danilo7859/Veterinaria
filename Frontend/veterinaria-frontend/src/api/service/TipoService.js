import {api} from "../axios";

export const TipoService = {
  crearTipo: async (data) => {
    const response = await api.post(`/tipos/crear`, data);
    return response.data;
  },

  listar: async () => {
    const response = await api.get(`/tipos/listar`);
    return response.data;
  },

  obtenerTipo: async (id) => {
    const response = await api.get(`/tipos/${id}`);
    return response.data;
  },

  actualizarTipo: async (id, data) => {
    const response = await api.put(`/tipos/actualizar/${id}`, data);
    return response.data;
  },

  eliminarTipo: async (id) => {
    const response = await api.delete(`/tipos/eliminar/${id}`);
    return response.data;
  }
};