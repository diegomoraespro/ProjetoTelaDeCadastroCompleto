package io.github.back.cadastro.controller;

import io.github.back.cadastro.model.Usuario;
import io.github.back.cadastro.repository.UsuarioRepository;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/usuario")
public class UsuarioController {

    private final UsuarioRepository usuarioRepository;

    public UsuarioController(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @PostMapping
    public Usuario salvar(@ModelAttribute Usuario usuario) {
        Usuario usuarioSalvo = usuarioRepository.save(usuario);
        System.out.println("Usuario Cadastrado com ID: " + usuarioSalvo.getId());
        return usuarioSalvo;
    }

}
