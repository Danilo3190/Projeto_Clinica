export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  birthDate: string;
  mainComplaint: string;
  medicalHistory: string[];
  isActive: boolean;
}

export interface Psychologist {
  id: string;
  name: string;
  email: string;
  phone: string;
  crp: string;
  approach: 'TCC' | 'Psicanalise' | 'Humanista' | 'Gestalt-terapia';
  isActive: boolean;
}

export type AppointmentStatus = 'Agendada' | 'Confirmada' | 'Em Atendimento' | 'Concluida' | 'Cancelada';
export type Modality = 'Presencial' | 'Remoto';

export interface Appointment {
  id: string;
  patientId: string;
  psychologistId: string;
  dateTime: string;
  modality: Modality;
  initialNotes: string;
  status: AppointmentStatus;
  evolutionNotes: string;
  cancellationReason?: string;
}
