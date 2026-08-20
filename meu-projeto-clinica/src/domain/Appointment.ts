import { Patient } from './Patient';
import { Psychologist } from './Psychologist';

export type AppointmentStatus = 'Agendada' | 'Confirmada' | 'Em Atendimento' | 'Concluida' | 'Cancelada';
export type Modality = 'Presencial' | 'Remoto';

export class Appointment {
  constructor(
    public readonly id: string,
    public patient: Patient,
    public psychologist: Psychologist,
    public dateTime: Date,
    public modality: Modality,
    public initialNotes: string = '',
    public status: AppointmentStatus = 'Agendada',
    public evolutionNotes: string = '',
    public cancellationReason?: string
  ) {}

  cancel(reason: string): void {
    this.status = 'Cancelada';
    this.cancellationReason = reason;
  }

  confirm(): void {
    this.status = 'Confirmada';
  }

  startSession(): void {
    this.status = 'Em Atendimento';
  }

  complete(evolutionNotes: string): void {
    this.status = 'Concluida';
    this.evolutionNotes = evolutionNotes;
    this.patient.addHistoryNote(
      `Sessao Concluida (${this.modality}) com Dr(a). ${this.psychologist.name} [CRP: ${this.psychologist.crp}]: ${evolutionNotes}`
    );
  }
}
