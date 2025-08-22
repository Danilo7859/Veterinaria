package com.veterinaria.CrudVeterinaria.Entitys;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "tipo")
public class Tipo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_tipo", nullable = false)
    private Integer id;

    @Column(name = "cargo", nullable = false, length = 45)
    private String cargo;

    // Un tipo puede tener muchos usuarios
    @OneToMany(mappedBy = "idTipo", fetch = FetchType.LAZY)
    @JsonManagedReference
    private List<Usuario> usuarios;
}
