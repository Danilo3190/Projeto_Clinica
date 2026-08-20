import { Person } from './Person';

export class Patient extends Person {
  constructor(
    id: string,
    name: string,
    email: string,
    phone: string,
    public cpf: string,
    public birthDate: string,
    public mainComplaint: string,
    public medicalHistory: string[] = [],
    isActive: boolean = true
  ) {
    super(id, name, email, phone, isActive);
  }

  override getRole(): string {
    return 'Paciente';
  }

  override getInfo(): string {
    return `${this.name} | CPF: ${this.cpf} | Queixa: ${this.mainComplaint}`;
  }

  addHistoryNote(note: string): void {
    const dataHora = new Date().toLocaleString('pt-BR');
    this.medicalHistory.unshift(`[${dataHora}] ${note}`);
  }
}
