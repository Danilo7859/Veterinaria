import {api} from "../axios";

export const UsuarioService = {
  crearUsuario: async (data) => {
    const response = await api.post(`/usuarios/crear`, data);
    return response.data;
  },

  listar: async () => {
    const response = await api.get(`/usuarios/listar`);
    return response.data;
  },

  obtenerUsuario: async (id) => {
    const response = await api.get(`/usuarios/obtener/${id}`);
    return response.data;
  },

  actualizarUsuario: async (id, data) => {
    const response = await api.put(`/usuarios/actualizar/${id}`, data);
    return response.data;
  },

  eliminarUsuario: async (id) => {
    const response = await api.delete(`/usuarios/eliminar/${id}`);
    return response.data;
  }
};