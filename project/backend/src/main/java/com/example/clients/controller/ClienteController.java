package com.example.clients.controller;

import com.example.clients.entity.Cliente;
import com.example.clients.service.ClienteService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/clientes")
@CrossOrigin(origins = "*")
public class ClienteController {
    private final ClienteService service;

    public ClienteController(ClienteService service) {
        this.service = service;
    }

    @GetMapping
    public List<Cliente> listar() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Cliente buscar(@PathVariable(name = "id") Long id) {
        return service.getById(id);
    }

    @PostMapping
    public Cliente criar(@RequestBody Cliente cliente) {
        return service.save(cliente);
    }

    @PutMapping("/{id}")
    public Cliente atualizar(@PathVariable(name = "id") Long id, @RequestBody Cliente cliente) {
        cliente.setId(id);
        return service.save(cliente);
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable(name = "id") Long id) {
        service.delete(id);
    }
}
