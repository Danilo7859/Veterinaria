package com.veterinaria.CrudVeterinaria.Repository;

import com.veterinaria.CrudVeterinaria.Entitys.Persona;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PersonaRepository extends JpaRepository<Persona, Integer> {
}
