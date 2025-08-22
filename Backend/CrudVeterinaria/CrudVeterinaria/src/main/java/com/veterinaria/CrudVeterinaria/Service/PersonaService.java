package com.veterinaria.CrudVeterinaria.Service;

import com.veterinaria.CrudVeterinaria.Entitys.Persona;
import com.veterinaria.CrudVeterinaria.Repository.PersonaRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PersonaService {

    private final PersonaRepository personaRepository;

    public PersonaService(PersonaRepository personaRepository) {
        this.personaRepository = personaRepository;
    }

    public Persona guardarPersona(Persona persona) {
        return personaRepository.save(persona);
    }

    public List<Persona> listarPersonas() {
        return personaRepository.findAll();
    }

    public Optional<Persona> buscarPorId(Integer id) {
        return personaRepository.findById(id);
    }

    public void eliminarPersona(Integer id) {
        personaRepository.deleteById(id);
    }

    public Persona actualizarPersona(Integer id, Persona personaActualizada) {
        return personaRepository.findById(id)
                .map(persona -> {
                    persona.setId(personaActualizada.getId());
                    persona.setNombre(personaActualizada.getNombre());
                    persona.setApellido(personaActualizada.getApellido());
                    return personaRepository.save(persona);
                })
                .orElseThrow(() -> new RuntimeException("Persona no encontrada con id: " + id));
    }
}
