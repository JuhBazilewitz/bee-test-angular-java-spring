export interface Endereco {
  rua: string;
  numero: string;
  complemento?: string;
  codigoPostal: string;
  conselho: string;
  distrito: string;
}

export interface Cliente {
  id?: number;
  nome: string;
  dataNascimento: string; // ISO date string YYYY-MM-DD
  nif: string;
  enderecos: Endereco[];
}
