package com.veterinaria.CrudVeterinaria.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UsuarioDTO {
    private Integer id;
    private Integer idTipo;
    private String usuario;
    private Integer idPersona;

}
