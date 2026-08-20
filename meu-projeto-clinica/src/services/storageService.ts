import { ClinicManager } from '../domain/ClinicManager';
import { Patient } from '../domain/Patient';
import { Psychologist } from '../domain/Psychologist';
import { Appointment } from '../domain/Appointment';

const STORAGE_KEY = 'psicoclin_data_v1';

export class StorageService {
  static saveClinic(clinic: ClinicManager): void {
    const data = clinic.exportData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  static loadClinic(): ClinicManager {
    const clinic = new ClinicManager();
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      // Executa Carga Inicial (Seed Data) para facilitar a apresentacao do TG
      this.seedInitialData(clinic);
      this.saveClinic(clinic);
      return clinic;
    }

    try {
      const parsed = JSON.parse(raw);

      // 1. Reidratar Pacientes
      const patientsMap = new Map<string, Patient>();
      const patients: Patient[] = (parsed.patients || []).map((p: any) => {
        const patientInstance = new Patient(
          p.id,
          p.name,
          p.email,
          p.phone,
          p.cpf,
          p.birthDate,
          p.mainComplaint,
          p.medicalHistory || [],
          p.isActive ?? true
        );
        patientsMap.set(patientInstance.id, patientInstance);
        return patientInstance;
      });

      // 2. Reidratar Psicologos
      const psychologistsMap = new Map<string, Psychologist>();
      const psychologists: Psychologist[] = (parsed.psychologists || []).map((doc: any) => {
        const psyInstance = new Psychologist(
          doc.id,
          doc.name,
          doc.email,
          doc.phone,
          doc.crp,
          doc.approach,
          doc.isActive ?? true
        );
        psychologistsMap.set(psyInstance.id, psyInstance);
        return psyInstance;
      });

      // 3. Reidratar Sessoes / Agendamentos com vinculo aos objetos reais
      const appointments: Appointment[] = (parsed.appointments || []).map((app: any) => {
        const patient = patientsMap.get(app.patient.id) || app.patient;
        const psychologist = psychologistsMap.get(app.psychologist.id) || app.psychologist;
        return new Appointment(
          app.id,
          patient,
          psychologist,
          new Date(app.dateTime),
          app.modality,
          app.initialNotes || '',
          app.status,
          app.evolutionNotes || '',
          app.cancellationReason
        );
      });

      clinic.loadData(patients, psychologists, appointments);
    } catch (e) {
      console.error('Falha ao restaurar dados do LocalStorage, reiniciando com Seed Data:', e);
      this.seedInitialData(clinic);
      this.saveClinic(clinic);
    }

    return clinic;
  }

  private static seedInitialData(clinic: ClinicManager): void {
    // Mock inicial com as abordagens teoricas do TG
    const psy1 = new Psychologist('psy-1', 'Dra. Mariana Santos', 'mariana@psicoclin.com.br', '(16) 99123-4567', '06/123456', 'TCC');
    const psy2 = new Psychologist('psy-2', 'Dr. Carlos Eduardo Lima', 'carlos@psicoclin.com.br', '(16) 99876-5432', '06/654321', 'Psicanalise');
    const psy3 = new Psychologist('psy-3', 'Dra. Beatriz Oliveira', 'beatriz@psicoclin.com.br', '(16) 98765-1122', '06/987654', 'Gestalt-terapia');

    clinic.addPsychologist(psy1);
    clinic.addPsychologist(psy2);
    clinic.addPsychologist(psy3);

    const pat1 = new Patient('pat-1', 'Lucas Ferreira', 'lucas.ferreira@email.com', '(16) 98111-2233', '123.456.789-00', '1995-04-12', 'Crises de Ansiedade no Trabalho e Insonia');
    pat1.addHistoryNote('Paciente relatou inicio das crises ha 3 meses decorrente de sobrecarga profissional.');

    const pat2 = new Patient('pat-2', 'Juliana Mendes', 'juliana.m@email.com', '(16) 98222-3344', '987.654.321-11', '1988-11-23', 'Dificuldades de relacionamento e autoconhecimento');
    
    clinic.addPatient(pat1);
    clinic.addPatient(pat2);

    // Agendamento futuro de demonstracao
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(14, 0, 0, 0);

    clinic.scheduleAppointment(
      'app-1',
      pat1.id,
      psy1.id,
      tomorrow,
      'Presencial',
      'Primeira sessao de alinhamento metodologico em TCC'
    );
  }
}
