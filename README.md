🎓 Projeto Acadêmico de POO: Cadastro de Usuários

💡 Sobre o Projeto

Este projeto é um trabalho acadêmico da disciplina de Programação Orientada a Objetos (POO).
O objetivo principal é demonstrar proficiência em programação, aplicando os pilares da POO:


🎯 Foco em POO e Estrutura

Modelagem de Classes:
Classes bem definidas para Aluno, Instrutor, Ficha de Treino e Exercício, refletindo o domínio da academia.

Encapsulamento e Servidor:
Uso de Lombok para simplificar getters e setters, e Spring Boot para gerenciar a camada de persistência e controllers.

💻 Tecnologias Utilizadas

O projeto utiliza o ecossistema Spring Boot e Maven como ferramenta de build.

| Categoria        | Tecnologia       | Dependência (Starter) / Uso no Projeto                                         |
|-----------------|-----------------|-------------------------------------------------------------------------------|
| Backend          | Spring Boot 3.x  | spring-boot-starter-web — Servidor embutido (Tomcat) e API REST/MVC           |
| Linguagem        | Java 21          | <java.version>21</java.version> — Linguagem de desenvolvimento                |
| Persistência     | Spring Data JPA  | spring-boot-starter-data-jpa — ORM (Hibernate) para gerenciar dados           |
| Banco de Dados   | H2 Database      | com.h2database:h2 — Banco de dados leve, rápido e em memória para desenvolvimento |
| Front-End        | Thymeleaf        | spring-boot-starter-thymeleaf — Motor de template para renderização de páginas web (HTML dinâmico) |
| Utilidades       | Lombok           | org.projectlombok:lombok — Redução de código boilerplate (getters, setters, construtores) |
| Desenvolvimento  | DevTools         | spring-boot-devtools — Reinicialização automática e recarregamento rápido      |


⚙️ Configuração e Execução do Projeto

Graças ao Spring Boot e ao H2, a execução do projeto é simples.

1. 📋 Requisitos de Sistema

Java Development Kit (JDK): Versão 21

Apache Maven: Versão 3.x

IDE: IntelliJ IDEA, Eclipse STS ou VS Code com suporte a Spring Boot

2. ⬇️ Como Obter o Código

Clone o repositório:
````
git clone https://github.com/diegomoraespro/ProjetoTelaDeCadastroCompleto.git
````

3. 🚀 Iniciar a Aplicação

Importe o projeto como projeto Maven.

Localize e execute o método main() da classe principal:
````
io.github.back.cadastro.CadastroApplication
````
4. 🌐 Acesso ao Sistema

Após inicialização bem-sucedida (o log do console indicará que o Tomcat iniciou na porta 8080):

Acesse o sistema pelo navegador:

http://localhost:8080/


Acesso ao H2 Console:
Para visualizar o banco de dados interno:

    username: admin                     # Usuário do banco
    password: 1234                      # Senha do banco
http://localhost:8080/h2-console