import fs from 'fs';
import path from 'path';
import { Patient, Psychologist, Appointment } from './models.js';

const DATA_FILE = path.join(process.cwd(), 'data.json');

interface DatabaseSchema {
  patients: Patient[];
  psychologists: Psychologist[];
  appointments: Appointment[];
}

const defaultData: DatabaseSchema = {
  patients: [
    {
      id: 'pat-1',
      name: 'Lucas Ferreira',
      email: 'lucas.ferreira@email.com',
      phone: '(16) 98111-2233',
      cpf: '123.456.789-00',
      birthDate: '1995-04-12',
      mainComplaint: 'Crises de Ansiedade no Trabalho e Insônia',
      medicalHistory: ['Paciente relatou início das crises há 3 meses decorrente de sobrecarga profissional.'],
      isActive: true
    },
    {
      id: 'pat-2',
      name: 'Juliana Mendes',
      email: 'juliana.m@email.com',
      phone: '(16) 98222-3344',
      cpf: '987.654.321-11',
      birthDate: '1988-11-23',
      mainComplaint: 'Dificuldades de relacionamento interpessoal e autoconhecimento',
      medicalHistory: [],
      isActive: true
    }
  ],
  psychologists: [
    {
      id: 'psy-1',
      name: 'Dra. Mariana Santos',
      email: 'mariana@psicoclin.com.br',
      phone: '(16) 99123-4567',
      crp: '06/123456',
      approach: 'TCC',
      isActive: true
    },
    {
      id: 'psy-2',
      name: 'Dr. Carlos Eduardo Lima',
      email: 'carlos@psicoclin.com.br',
      phone: '(16) 99876-5432',
      crp: '06/654321',
      approach: 'Psicanalise',
      isActive: true
    },
    {
      id: 'psy-3',
      name: 'Dra. Beatriz Oliveira',
      email: 'beatriz@psicoclin.com.br',
      phone: '(16) 98765-1122',
      crp: '06/987654',
      approach: 'Gestalt-terapia',
      isActive: true
    }
  ],
  appointments: [
    {
      id: 'app-1',
      patientId: 'pat-1',
      psychologistId: 'psy-1',
      dateTime: new Date(Date.now() + 86400000).toISOString(),
      modality: 'Presencial',
      initialNotes: 'Primeira sessão de alinhamento metodológico em TCC',
      status: 'Agendada',
      evolutionNotes: ''
    }
  ]
};

export class Database {
  private static load(): DatabaseSchema {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2), 'utf-8');
      return defaultData;
    }
    try {
      const content = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(content);
    } catch {
      return defaultData;
    }
  }

  private static save(data: DatabaseSchema): void {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  }

  // Pacientes
  static getPatients(): Patient[] {
    return this.load().patients.filter(p => p.isActive);
  }

  static addPatient(patient: Patient): Patient {
    const data = this.load();
    const cleanCPF = patient.cpf.replace(/\D/g, '');
    const exists = data.patients.some(p => p.isActive && p.cpf.replace(/\D/g, '') === cleanCPF);
    if (exists) throw new Error('RN01 Violada: Já existe um paciente ativo cadastrado com este CPF.');
    data.patients.push(patient);
    this.save(data);
    return patient;
  }

  static updatePatient(id: string, update: Partial<Patient>): Patient {
    const data = this.load();
    const patient = data.patients.find(p => p.id === id);
    if (!patient) throw new Error('Paciente não encontrado.');
    Object.assign(patient, update);
    this.save(data);
    return patient;
  }

  static deletePatient(id: string): void {
    const data = this.load();
    const patient = data.patients.find(p => p.id === id);
    if (patient) {
      patient.isActive = false;
      this.save(data);
    }
  }

  // Psicólogos
  static getPsychologists(): Psychologist[] {
    return this.load().psychologists.filter(p => p.isActive);
  }

  static addPsychologist(psy: Psychologist): Psychologist {
    const data = this.load();
    const cleanCRP = psy.crp.trim().toLowerCase();
    const exists = data.psychologists.some(p => p.isActive && p.crp.trim().toLowerCase() === cleanCRP);
    if (exists) throw new Error('RN02 Violada: Já existe um psicólogo ativo com este CRP.');
    data.psychologists.push(psy);
    this.save(data);
    return psy;
  }

  static updatePsychologist(id: string, update: Partial<Psychologist>): Psychologist {
    const data = this.load();
    const psy = data.psychologists.find(p => p.id === id);
    if (!psy) throw new Error('Psicólogo não encontrado.');
    Object.assign(psy, update);
    this.save(data);
    return psy;
  }

  static deletePsychologist(id: string): void {
    const data = this.load();
    const psy = data.psychologists.find(p => p.id === id);
    if (psy) {
      psy.isActive = false;
      this.save(data);
    }
  }

  // Agendamentos
  static getAppointments(): Appointment[] {
    return this.load().appointments;
  }

  static scheduleAppointment(app: Appointment): Appointment {
    const data = this.load();
    const targetTime = new Date(app.dateTime).getTime();

    // RN04: Validação Cronológica
    if (targetTime < (Date.now() - 60000)) {
      throw new Error('RN04 Violada: Não é permitido agendar sessões em horários retroativos.');
    }

    // RN03: Conflito de 50 minutos
    const SESSION_DURATION_MS = 50 * 60 * 1000;
    const hasConflict = data.appointments.some(existing => {
      if (existing.psychologistId !== app.psychologistId || existing.status === 'Cancelada') return false;
      const existingTime = new Date(existing.dateTime).getTime();
      return Math.abs(existingTime - targetTime) < SESSION_DURATION_MS;
    });

    if (hasConflict) {
      throw new Error('RN03 Violada: Conflito de agenda! O profissional já possui uma sessão neste intervalo de 50 minutos.');
    }

    data.appointments.push(app);
    this.save(data);
    return app;
  }

  static updateAppointmentStatus(id: string, status: Appointment['status'], notes?: string): Appointment {
    const data = this.load();
    const app = data.appointments.find(a => a.id === id);
    if (!app) throw new Error('Agendamento não encontrado.');

    app.status = status;
    if (status === 'Concluida') {
      if (!notes || notes.trim().length === 0) {
        throw new Error('Evolução clínica é obrigatória para conclusão da sessão.');
      }
      app.evolutionNotes = notes;

      // Adiciona nota ao histórico do paciente
      const patient = data.patients.find(p => p.id === app.patientId);
      if (patient) {
        const psy = data.psychologists.find(doc => doc.id === app.psychologistId);
        patient.medicalHistory.push(
          `Sessão Concluída (${app.modality}) com Dr(a). ${psy?.name || 'Profissional'}: ${notes}`
        );
      }
    } else if (status === 'Cancelada') {
      app.cancellationReason = notes || 'Cancelado pelo usuário';
    }

    this.save(data);
    return app;
  }
}
