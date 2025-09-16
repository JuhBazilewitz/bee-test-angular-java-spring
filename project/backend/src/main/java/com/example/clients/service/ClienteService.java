package com.example.clients.service;

import com.example.clients.entity.Cliente;
import com.example.clients.repository.ClienteRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.Period;
import java.util.List;

@Service
public class ClienteService {
    private final ClienteRepository repository;

    public ClienteService(ClienteRepository repository) {
        this.repository = repository;
    }

    public List<Cliente> getAll() {
        return repository.findAll();
    }

    public Cliente getById(Long id) {
        return repository.findById(id).orElseThrow(() -> new RuntimeException("Cliente não encontrado"));
    }

    public Cliente save(Cliente cliente) {
        if (Period.between(cliente.getDataNascimento(), LocalDate.now()).getYears() < 18) {
            throw new RuntimeException("O cliente deve ter mais de 18 anos.");
        }
        if (cliente.getEnderecos() == null || cliente.getEnderecos().isEmpty()) {
            throw new RuntimeException("O cliente deve ter pelo menos um endereço.");
        }
        cliente.getEnderecos().forEach(e -> e.setCliente(cliente));
        return repository.save(cliente);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
