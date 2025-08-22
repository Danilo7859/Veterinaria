package com.veterinaria.CrudVeterinaria.Service;

import com.veterinaria.CrudVeterinaria.Entitys.Persona;
import com.veterinaria.CrudVeterinaria.Entitys.Tipo;
import com.veterinaria.CrudVeterinaria.Entitys.Usuario;
import com.veterinaria.CrudVeterinaria.Repository.UsuarioRepository;
import com.veterinaria.CrudVeterinaria.dto.UsuarioDTO;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    // Guardar usuario desde DTO
    public UsuarioDTO guardarUsuario(UsuarioDTO usuarioDTO) {
        Usuario usuario = convertToEntity(usuarioDTO);
        Usuario guardado = usuarioRepository.save(usuario);
        return convertToDTO(guardado);
    }

    // Listar todos los usuarios como DTO
    public List<UsuarioDTO> listarUsuarios() {
        return usuarioRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Buscar por id → devolver DTO
    public Optional<UsuarioDTO> buscarPorId(Integer id) {
        return usuarioRepository.findById(id)
                .map(this::convertToDTO);
    }

    // Eliminar
    public void eliminarUsuario(Integer id) {
        usuarioRepository.deleteById(id);
    }

    // Actualizar usuario con DTO
    public UsuarioDTO actualizarUsuario(Integer id, UsuarioDTO usuarioActualizado) {
        return usuarioRepository.findById(id)
                .map(usuario -> {
                    usuario.setUsuario(usuarioActualizado.getUsuario());

                    if (usuarioActualizado.getIdPersona() != null) {
                        Persona persona = new Persona();
                        persona.setId(usuarioActualizado.getIdPersona());
                        usuario.setPersona(persona);
                    }

                    if (usuarioActualizado.getIdTipo() != null) {
                        Tipo tipo = new Tipo();
                        tipo.setId(usuarioActualizado.getIdTipo());
                        usuario.setIdTipo(tipo);
                    }

                    Usuario actualizado = usuarioRepository.save(usuario);
                    return convertToDTO(actualizado);
                })
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado con id: " + id));
    }

    // -----------------------
    // Conversores DTO ↔ Entidad
    // -----------------------


    public UsuarioDTO convertToDTO(Usuario usuario) {
        UsuarioDTO dto = new UsuarioDTO();
        dto.setId(usuario.getId());
        dto.setUsuario(usuario.getUsuario());
        dto.setIdPersona(usuario.getPersona().getId());
        dto.setIdTipo(usuario.getIdTipo().getId());
        return dto;
    }

    private Usuario convertToEntity(UsuarioDTO dto) {
        Usuario usuario = new Usuario();

        if (dto.getIdPersona() != null) {
            Persona persona = new Persona();
            persona.setId(dto.getIdPersona());
            usuario.setPersona(persona);
            usuario.setId(dto.getIdPersona()); // importante: el mismo id
        }

        if (dto.getIdTipo() != null) {
            Tipo tipo = new Tipo();
            tipo.setId(dto.getIdTipo());
            usuario.setIdTipo(tipo);
        }

        usuario.setUsuario(dto.getUsuario());

        return usuario;
    }

}
