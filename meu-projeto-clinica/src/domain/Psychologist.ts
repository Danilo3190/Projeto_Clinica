import { Person } from './Person';

export type TheoreticalApproach = 'TCC' | 'Psicanalise' | 'Humanista' | 'Gestalt-terapia';

export class Psychologist extends Person {
  constructor(
    id: string,
    name: string,
    email: string,
    phone: string,
    public crp: string,
    public approach: TheoreticalApproach,
    isActive: boolean = true
  ) {
    super(id, name, email, phone, isActive);
  }

  override getRole(): string {
    return 'Psicologo(a)';
  }

  override getInfo(): string {
    return `Dr(a). ${this.name} | CRP: ${this.crp} | Linha: ${this.approach}`;
  }
}
