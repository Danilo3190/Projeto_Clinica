// Logica.ts - Sistema de Clínica com POO

// 1. CLASSE ABSTRATA: Pessoa
export abstract class Person {
    public name: string;
    public id: string;

    constructor(name: string, id: string) {
        this.name = name;
        this.id = id;
    }

    // 2. MÉTODO ABSTRATO
    abstract getRole(): string;

    // Método comum
    getInfo(): string {
        return `${this.name} (ID: ${this.id}) - ${this.getRole()}`;
    }
}

// 3. HERANÇA: Paciente
export class Patient extends Person {
    public cpf: string;
    public medicalHistory: string[] = [];

    constructor(name: string, id: string, cpf: string) {
        super(name, id);
        this.cpf = cpf;
    }

    // 4. SOBRESCRITA (OVERRIDE)
    getRole(): string {
        return "Paciente";
    }

    // Sobrescreve getInfo para mostrar CPF sem exibir ID duplicado
    getInfo(): string {
        return `${this.name} (CPF: ${this.cpf}) - ${this.getRole()}`;
    }

    // Método específico
    addMedicalEntry(entry: string): void {
        this.medicalHistory.push(entry);
    }

    getMedicalHistory(): string {
        return this.medicalHistory.join('; ');
    }
}

// 3. HERANÇA: Médico
export class Doctor extends Person {
    public specialty: string;

    constructor(name: string, id: string, specialty: string) {
        super(name, id);
        this.specialty = specialty;
    }

    // 4. SOBRESCRITA (OVERRIDE)
    getRole(): string {
        return "Médico";
    }

    // Método específico
    getSpecialtyInfo(): string {
        return `${this.name} - ${this.specialty}`;
    }
}

// Classe concreta: Consulta
export class Appointment {
    public patient: Patient;
    public doctor: Doctor;
    public date: Date;
    public notes: string;

    constructor(patient: Patient, doctor: Doctor, date: Date, notes: string = "") {
        this.patient = patient;
        this.doctor = doctor;
        this.date = date;
        this.notes = notes;
    }

    // Método
    getSummary(): string {
        return `Consulta: ${this.patient.name} com Dr. ${this.doctor.name} (${this.doctor.specialty}) em ${this.date.toLocaleString('pt-BR')}. Notas: ${this.notes}`;
    }

    // Método para atualizar notas
    updateNotes(newNotes: string): void {
        this.notes = newNotes;
    }
}

// Classe concreta: Clínica (gerencia objetos)
export class Clinic {
    public patients: Patient[] = [];
    public doctors: Doctor[] = [];
    public appointments: Appointment[] = [];

    // Métodos para adicionar objetos
    addPatient(patient: Patient): void {
        this.patients.push(patient);
    }

    addDoctor(doctor: Doctor): void {
        this.doctors.push(doctor);
    }

    scheduleAppointment(appointment: Appointment): void {
        this.appointments.push(appointment);
    }

    // Método para listar consultas de um paciente
    getPatientAppointments(patientId: string): Appointment[] {
        return this.appointments.filter(app => app.patient.id === patientId);
    }

    // Método para listar consultas de um médico
    getDoctorAppointments(doctorId: string): Appointment[] {
        return this.appointments.filter(app => app.doctor.id === doctorId);
    }
}