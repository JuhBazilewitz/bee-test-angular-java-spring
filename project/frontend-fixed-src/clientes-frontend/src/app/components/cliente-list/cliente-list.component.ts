import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../models/cliente';

@Component({
  standalone: true,
  selector: 'app-cliente-list',
  templateUrl: './cliente-list.component.html',
  imports: [CommonModule, RouterLink],
})
export class ClienteListComponent implements OnInit {
  clientes: Cliente[] = [];
  loading = false;
  error = '';

  constructor(private service: ClienteService) { }

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.loading = true;
    this.error = '';
    this.service.listar().subscribe({
      next: data => { this.clientes = data; this.loading = false; },
      error: err => { this.error = err?.message || 'Erro ao carregar clientes'; this.loading = false; }
    });
  }

  excluir(id?: number): void {
    if (!id) return;
    if (!confirm('Confirma exclusão?')) return;
    this.service.excluir(id).subscribe({
      next: () => this.carregar(),
      error: err => alert('Erro ao excluir: ' + (err?.message || err))
    });
  }
}
