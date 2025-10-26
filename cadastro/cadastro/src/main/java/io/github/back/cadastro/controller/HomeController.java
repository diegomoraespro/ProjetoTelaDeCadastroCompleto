package io.github.back.cadastro.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller // 1. Marca a classe como um Controller Spring MVC
public class HomeController {

    // 2. Mapeia a requisição GET para a URL raiz (http://localhost:8080/)
    @GetMapping("/")
    public String home() {
        // 3. Retorna o nome do arquivo HTML (sem a extensão)
        // O Spring buscará por 'index.html' DENTRO da pasta 'src/main/resources/templates/'
        return "index";
    }
}