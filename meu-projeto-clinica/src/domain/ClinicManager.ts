import { Patient } from './Patient';
import { Psychologist } from './Psychologist';
import { Appointment, Modality, AppointmentStatus } from './Appointment';

export class ClinicManager {
  private patients: Patient[] = [];
  private psychologists: Psychologist[] = [];
  private appointments: Appointment[] = [];

  // ================= CRUD 1: PACIENTES =================
  addPatient(patient: Patient): void {
    // RN01: Unicidade de CPF
    const exists = this.patients.some(p => p.cpf.replace(/\D/g, '') === patient.cpf.replace(/\D/g, '') && p.isActive);
    if (exists) throw new Error('RN01 Violada: Ja existe um paciente ativo cadastrado com este CPF.');
    this.patients.push(patient);
  }

  updatePatient(id: string, updatedData: Partial<Patient>): void {
    const patient = this.patients.find(p => p.id === id);
    if (!patient) throw new Error('Paciente nao encontrado.');
    Object.assign(patient, updatedData);
  }

  deletePatient(id: string): void {
    const patient = this.patients.find(p => p.id === id);
    if (patient) {
      patient.isActive = false; // Inativacao logica (RN05)
    }
  }

  getPatients(searchTerm: string = ''): Patient[] {
    const term = searchTerm.toLowerCase().trim();
    return this.patients.filter(p =>
      p.isActive && (
        p.name.toLowerCase().includes(term) ||
        p.cpf.includes(term) ||
        p.email.toLowerCase().includes(term)
      )
    );
  }

  getPatientById(id: string): Patient | undefined {
    return this.patients.find(p => p.id === id);
  }

  // ================= CRUD 2: PSICOLOGOS =================
  addPsychologist(psy: Psychologist): void {
    // RN02: Unicidade de CRP
    const exists = this.psychologists.some(p => p.crp.trim().toLowerCase() === psy.crp.trim().toLowerCase() && p.isActive);
    if (exists) throw new Error('RN02 Violada: Ja existe um profissional cadastrado com este registro CRP.');
    this.psychologists.push(psy);
  }

  updatePsychologist(id: string, updatedData: Partial<Psychologist>): void {
    const psy = this.psychologists.find(p => p.id === id);
    if (!psy) throw new Error('Psicologo nao encontrado.');
    Object.assign(psy, updatedData);
  }

  deletePsychologist(id: string): void {
    const psy = this.psychologists.find(p => p.id === id);
    if (psy) {
      psy.isActive = false;
    }
  }

  getPsychologists(): Psychologist[] {
    return this.psychologists.filter(p => p.isActive);
  }

  getPsychologistById(id: string): Psychologist | undefined {
    return this.psychologists.find(p => p.id === id);
  }

  // ================= CRUD 3: AGENDAMENTOS =================
  scheduleAppointment(
    id: string,
    patientId: string,
    psyId: string,
    dateTime: Date,
    modality: Modality,
    initialNotes: string
  ): Appointment {
    const patient = this.patients.find(p => p.id === patientId && p.isActive);
    const psychologist = this.psychologists.find(p => p.id === psyId && p.isActive);

    if (!patient) throw new Error('Paciente selecionado nao foi encontrado ou esta inativo.');
    if (!psychologist) throw new Error('Psicologo selecionado nao foi encontrado ou esta inativo.');

    // RN04: Validacao Cronologica (Rejeicao de datas passadas)
    if (dateTime.getTime() < (Date.now() - 60000)) {
      throw new Error('RN04 Violada: Nao e permitido agendar sessoes em horarios retroativos.');
    }

    // RN03: Bloqueio de Conflito de Horarios (Janela de 50 minutos por sessao)
    const SESSION_DURATION_MS = 50 * 60 * 1000;
    const targetTime = dateTime.getTime();

    const hasConflict = this.appointments.some(app => {
      if (app.psychologist.id !== psyId || app.status === 'Cancelada') return false;
      const appTime = app.dateTime.getTime();
      return Math.abs(appTime - targetTime) < SESSION_DURATION_MS;
    });

    if (hasConflict) {
      throw new Error('RN03 Violada: Conflito de agenda! O profissional ja possui uma sessao agendada dentro deste intervalo de 50 minutos.');
    }

    const appointment = new Appointment(id, patient, psychologist, dateTime, modality, initialNotes);
    this.appointments.push(appointment);
    return appointment;
  }

  getAppointments(filter?: { psyId?: string; patientId?: string; startDate?: Date; endDate?: Date }): Appointment[] {
    return this.appointments.filter(app => {
      if (filter?.psyId && app.psychologist.id !== filter.psyId) return false;
      if (filter?.patientId && app.patient.id !== filter.patientId) return false;
      if (filter?.startDate && app.dateTime < filter.startDate) return false;
      if (filter?.endDate && app.dateTime > filter.endDate) return false;
      return true;
    }).sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime());
  }

  updateAppointmentStatus(id: string, status: AppointmentStatus, notes?: string): void {
    const app = this.appointments.find(a => a.id === id);
    if (!app) throw new Error('Agendamento nao encontrado.');

    switch (status) {
      case 'Cancelada':
        app.cancel(notes || 'Cancelado pelo usuario');
        break;
      case 'Confirmada':
        app.confirm();
        break;
      case 'Em Atendimento':
        app.startSession();
        break;
      case 'Concluida':
        if (!notes || notes.trim().length === 0) {
          throw new Error('Evolucao clinica e obrigatoria para concluir a sessao (Sigilo/LGPD).');
        }
        app.complete(notes);
        break;
      default:
        app.status = status;
    }
  }

  // Carga e Exportacao de Dados para Persistencia
  loadData(patients: Patient[], psychologists: Psychologist[], appointments: Appointment[]): void {
    this.patients = patients;
    this.psychologists = psychologists;
    this.appointments = appointments;
  }

  exportData(): { patients: Patient[]; psychologists: Psychologist[]; appointments: Appointment[] } {
    return {
      patients: this.patients,
      psychologists: this.psychologists,
      appointments: this.appointments
    };
  }
}
