package com.veterinaria.CrudVeterinaria.Controller;

import com.veterinaria.CrudVeterinaria.Entitys.Tipo;
import com.veterinaria.CrudVeterinaria.Service.TipoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tipos")
@CrossOrigin(origins = "http://localhost:5173")
public class TipoController {

    private final TipoService tipoService;

    public TipoController(TipoService tipoService) {
        this.tipoService = tipoService;
    }


    @PostMapping("/crear")
    public ResponseEntity<Tipo> crearTipo(@RequestBody Tipo tipo) {
        return ResponseEntity.ok(tipoService.guardarTipo(tipo));
    }

    @GetMapping("/listar")
    public ResponseEntity<List<Tipo>> listarTipos() {
        return ResponseEntity.ok(tipoService.listarTipos());
    }

    @GetMapping("/tipo/{id}")
    public ResponseEntity<Tipo> obtenerTipo(@PathVariable Integer id) {
        return tipoService.buscarTipoId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/actualizar/{id}")
    public ResponseEntity<Tipo> actualizarTipo(@PathVariable Integer id,
                                               @RequestBody Tipo tipo) {
        return ResponseEntity.ok(tipoService.actualizarTipo(id, tipo));
    }

    @DeleteMapping("/eliminar/{id}")
    public ResponseEntity<Void> eliminarTipo(@PathVariable Integer id) {
        tipoService.eliminarTipo(id);
        return ResponseEntity.noContent().build();
    }
}
