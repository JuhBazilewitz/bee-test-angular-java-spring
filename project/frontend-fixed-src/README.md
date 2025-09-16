# Frontend Angular

npm install

Inicie o Backend SpringBoot `http://localhost:8080`

ng serve --open ou `http://localhost:4200`


----

Criar um pequeno sistema de CRUD de clientes

* Cada cliente deve ter:
1. Nome
2. Data de nascimento
3. Número de identificação fiscal
* Lista de endereços:
1. Rua
2. Número
2. Complemento
3. Código postal
4. Conselho
5. Distrito
* Requisitos Funcionais
1. O cliente deve ter mais de 18 anos
2. O cliente deve ter pelo menos um endereço cadastrado
3. Na tela de cadastro de clientes deve ser possível incluir e excluir endereços
4. Todo endereço deve estar associado a um cliente

* Requisitos não funcionais:
1. Frontend: Angular 19
2. Backend: Java 17, Spring Boot, Maven, Base de dados H2 em memória