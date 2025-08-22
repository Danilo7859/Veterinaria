package com.veterinaria.CrudVeterinaria.Controller;

import com.veterinaria.CrudVeterinaria.Service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {
    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public String login(@RequestParam String usuario, @RequestParam String pass){
        boolean success = authService.login(usuario, pass);
        return success ? "login exitoso" : "credenciales invalidas";
    }
}
