    package com.veterinaria.CrudVeterinaria.Repository;

    import com.veterinaria.CrudVeterinaria.Entitys.Usuario;
    import org.springframework.data.jpa.repository.JpaRepository;

    import java.util.Optional;

    public interface UsuarioRepository extends JpaRepository <Usuario, Integer>{

        Optional<Usuario> findByUsuarioAndPass(String usuario, String pass);
    }
