package com.veterinaria.CrudVeterinaria.Service;

import com.veterinaria.CrudVeterinaria.Repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    @Autowired
    private UsuarioRepository usuarioRepository;
    public boolean login(String usuario, String pass){
        return usuarioRepository.findByUsuarioAndPass(usuario, pass).isPresent();
    }
}
