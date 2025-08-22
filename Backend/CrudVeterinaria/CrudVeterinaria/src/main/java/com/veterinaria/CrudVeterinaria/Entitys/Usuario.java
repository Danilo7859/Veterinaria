package com.veterinaria.CrudVeterinaria.Entitys;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "usuario")
public class Usuario {
    @Id
    @Column(name = "id_usuario", nullable = false)
    private Integer id;

    // Muchos usuarios pueden pertenecer a una persona
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_persona", nullable = false)
    @JsonBackReference
    @MapsId
    private Persona persona;

    // Muchos usuarios pueden compartir un tipo
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_tipo", nullable = false)
    @JsonBackReference
    private Tipo idTipo;

    @Column(name = "usuario", nullable = false, length = 45)
    private String usuario;

    @Column(name = "pass", nullable = false, length = 45)
    private String pass;
}
