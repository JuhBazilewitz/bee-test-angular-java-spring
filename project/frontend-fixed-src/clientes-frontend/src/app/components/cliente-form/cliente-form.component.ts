import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ClienteService } from '../../services/cliente.service';

@Component({
  standalone: true,
  selector: 'app-cliente-form',
  templateUrl: './cliente-form.component.html',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
})
export class ClienteFormComponent {
  clienteForm: FormGroup;
  submitting = false;
  error = '';

  constructor(private fb: FormBuilder, private service: ClienteService, private router: Router) {
    this.clienteForm = this.fb.group({
      nome: ['', Validators.required],
      dataNascimento: ['', Validators.required],
      nif: ['', Validators.required],
      enderecos: this.fb.array([this.criarEndereco()])
    });
  }

  get enderecos(): FormArray {
    return this.clienteForm.get('enderecos') as FormArray;
  }

  criarEndereco(): FormGroup {
    return this.fb.group({
      rua: ['', Validators.required],
      numero: ['', Validators.required],
      complemento: [''],
      codigoPostal: ['', Validators.required],
      conselho: ['', Validators.required],
      distrito: ['', Validators.required]
    });
  }

  adicionarEndereco(): void {
    this.enderecos.push(this.criarEndereco());
  }

  removerEndereco(i: number): void {
    if (this.enderecos.length <= 1) return; // garante pelo menos 1
    this.enderecos.removeAt(i);
  }

  salvar(): void {
    this.error = '';
    if (this.clienteForm.invalid) {
      this.clienteForm.markAllAsTouched();
      return;
    }
    // validação idade >= 18
    const dob = new Date(this.clienteForm.value.dataNascimento);
    const age = this._calcAge(dob);
    if (age < 18) {
      this.error = 'Cliente deve ter pelo menos 18 anos.';
      return;
    }

    this.submitting = true;
    this.service.criar(this.clienteForm.value).subscribe({
      next: () => { this.submitting = false; this.router.navigate(['/']); },
      error: err => { this.submitting = false; this.error = err?.message || 'Erro ao salvar'; }
    });
  }

  private _calcAge(dob: Date): number {
    const diff = Date.now() - dob.getTime();
    const ageDt = new Date(diff);
    return Math.abs(ageDt.getUTCFullYear() - 1970);
  }
}
