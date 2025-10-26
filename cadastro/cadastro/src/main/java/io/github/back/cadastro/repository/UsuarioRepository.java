package io.github.back.cadastro.repository;

import io.github.back.cadastro.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {


    List<Usuario> findByNomeCompleto(String nomeCompleto);
}
