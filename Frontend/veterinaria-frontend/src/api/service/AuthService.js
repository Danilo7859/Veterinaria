import Usuarios from "../../Page/usuarios/Usuarios";
import { api } from "../axios";

export const AuthService = {
    login : async (credentials) => {
        // El backend espera los datos como parámetros, no como JSON
        return await api.post('/auth/login', null, {
            params: {
                usuario: credentials.usuario,
                pass: credentials.pass
            }
        });
    }
}