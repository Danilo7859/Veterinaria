package com.veterinaria.CrudVeterinaria.Service;

import com.veterinaria.CrudVeterinaria.Entitys.Tipo;
import com.veterinaria.CrudVeterinaria.Repository.TipoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TipoService {

    private final TipoRepository tipoRepository;

    public TipoService(TipoRepository tipoRepository){
        this.tipoRepository = tipoRepository;
    }

    public Tipo guardarTipo(Tipo tipo){
        return  tipoRepository.save(tipo);
    }

    public List<Tipo> listarTipos(){
        return tipoRepository.findAll();
    }

    public Optional<Tipo> buscarTipoId(Integer id){
        return tipoRepository.findById(id);
    }

    public void eliminarTipo(Integer id){
        tipoRepository.deleteById(id);
    }

    public Tipo actualizarTipo(Integer id, Tipo actualizado){
        return tipoRepository.findById(id).map(tipo -> {
            tipo.setCargo(actualizado.getCargo());
            return tipoRepository.save(tipo);
        })
                .orElseThrow(() -> new RuntimeException("Tipo no encontrado"));
    }


}