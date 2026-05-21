import { useState } from 'react';
import { Clinic, Patient, Doctor, Appointment } from './Logica';

function App() {
  const [clinic] = useState(new Clinic()); // Instanciação de objeto Clinic
  const [, setRefresh] = useState(0);

  // Estados para formulários
  const [patientName, setPatientName] = useState('');
  const [patientCpf, setPatientCpf] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [doctorSpecialty, setDoctorSpecialty] = useState('');
  const [appPatientId, setAppPatientId] = useState('');
  const [appDoctorId, setAppDoctorId] = useState('');
  const [appDoctorCrm, setAppDoctorCrm] = useState('');
  const [appDate, setAppDate] = useState('');
  const [appNotes, setAppNotes] = useState('');

  // Estados para exibir listas
  const [showPatients, setShowPatients] = useState(false);
  const [showDoctors, setShowDoctors] = useState(false);
  const [showAppointments, setShowAppointments] = useState(false);

  const addPatient = (e: React.FormEvent) => {
    e.preventDefault();
    const patient = new Patient(patientName, patientCpf, patientCpf); // Instanciação usando CPF como ID interno
    clinic.addPatient(patient); // Chamada de método
    setPatientName('');
    setPatientCpf('');
    setRefresh(prev => prev + 1);
  };

  const addDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    const doctor = new Doctor(doctorName, doctorId, doctorSpecialty); // Instanciação
    clinic.addDoctor(doctor); // Chamada de método
    setDoctorName('');
    setDoctorId('');
    setDoctorSpecialty('');
    setRefresh(prev => prev + 1);
  };

  const scheduleAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const patient = clinic.patients.find(p => p.id === appPatientId);
    const doctor = clinic.doctors.find(d => d.id === appDoctorId);
    if (patient && doctor) {
      const appointment = new Appointment(patient, doctor, new Date(appDate), appNotes); // Instanciação
      clinic.scheduleAppointment(appointment); // Chamada de método
    }
    setAppPatientId('');
    setAppDoctorId('');
    setAppDoctorCrm('');
    setAppDate('');
    setAppNotes('');
    setRefresh(prev => prev + 1);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>🏥 Sistema de Clínica - POO em TypeScript</h1>
        <p style={styles.headerText}>Demonstrando Classes, Herança, Abstração, Polimorfismo e Instanciação</p>
      </header>

      <main style={styles.main}>
        {/* Adicionar Paciente */}
        <section style={styles.card}>
          <h2 style={styles.cardTitle}>Adicionar Paciente</h2>
          <form onSubmit={addPatient} style={styles.form}>
            <input type="text" placeholder="Nome" value={patientName} onChange={e => setPatientName(e.target.value)} required style={styles.input} />
            <input type="text" placeholder="CPF" value={patientCpf} onChange={e => setPatientCpf(e.target.value)} required style={styles.input} />
            <button type="submit" style={styles.button}>Adicionar</button>
          </form>
        </section>

        {/* Adicionar Médico */}
        <section style={styles.card}>
          <h2 style={styles.cardTitle}>Adicionar Médico</h2>
          <form onSubmit={addDoctor} style={styles.form}>
            <input type="text" placeholder="Nome" value={doctorName} onChange={e => setDoctorName(e.target.value)} required style={styles.input} />
            <input type="text" placeholder="CRM" value={doctorId} onChange={e => setDoctorId(e.target.value)} required style={styles.input} />
            <select value={doctorSpecialty} onChange={e => setDoctorSpecialty(e.target.value)} required style={styles.input}>
              <option value="">Selecionar Especialidade</option>
              <option value="Cardiologia">Cardiologia</option>
              <option value="Dermatologia">Dermatologia</option>
              <option value="Pediatria">Pediatria</option>
              <option value="Ortopedia">Ortopedia</option>
              <option value="Ginecologia">Ginecologia</option>
              <option value="Oftalmologia">Oftalmologia</option>
              <option value="Neurologia">Neurologia</option>
            </select>
            <button type="submit" style={styles.button}>Adicionar</button>
          </form>
        </section>

        {/* Agendar Consulta */}
        <section style={styles.card}>
          <h2 style={styles.cardTitle}>Agendar Consulta</h2>
          <form onSubmit={scheduleAppointment} style={styles.form}>
            <select value={appPatientId} onChange={e => setAppPatientId(e.target.value)} required style={styles.input}>
              <option value="">Selecionar Paciente</option>
              {clinic.patients.map(p => <option key={p.id} value={p.id}>{p.getInfo()}</option>)}
            </select>
            <select value={appDoctorId} onChange={e => {
              setAppDoctorId(e.target.value);
              const selected = clinic.doctors.find(d => d.id === e.target.value);
              setAppDoctorCrm(selected ? selected.id : '');
            }} required style={styles.input}>
              <option value="">Selecionar Médico</option>
              {clinic.doctors.map(d => <option key={d.id} value={d.id}>{`Dr. ${d.name} - ${d.specialty} (CRM ${d.id})`}</option>)}
            </select>
            <input type="text" placeholder="CRM do médico" value={appDoctorCrm} readOnly style={styles.input} />
            <input type="datetime-local" value={appDate} onChange={e => setAppDate(e.target.value)} required style={styles.input} />
            <textarea placeholder="Notas" value={appNotes} onChange={e => setAppNotes(e.target.value)} style={styles.input} />
            <button type="submit" style={styles.button}>Agendar</button>
          </form>
        </section>

        {/* Visualizar */}
        <section style={styles.card}>
          <h2 style={styles.cardTitle}>Visualizar Dados</h2>
          <div style={styles.buttonGroup}>
            <button onClick={() => setShowPatients(!showPatients)} style={styles.toggleButton}>Pacientes ({clinic.patients.length})</button>
            <button onClick={() => setShowDoctors(!showDoctors)} style={styles.toggleButton}>Médicos ({clinic.doctors.length})</button>
            <button onClick={() => setShowAppointments(!showAppointments)} style={styles.toggleButton}>Consultas ({clinic.appointments.length})</button>
          </div>
          {showPatients && (
            <div style={styles.list}>
              {clinic.patients.map(p => <div key={p.id} style={styles.listItem}>{p.getInfo()}</div>)}
            </div>
          )}
          {showDoctors && (
            <div style={styles.list}>
              {clinic.doctors.map(d => <div key={d.id} style={styles.listItem}>{d.getSpecialtyInfo()}</div>)}
            </div>
          )}
          {showAppointments && (
            <div style={styles.list}>
              {clinic.appointments.map((a, i) => <div key={i} style={styles.listItem}>{a.getSummary()}</div>)}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

// ESTILIZAÇÃO DARK MODE (UI/UX)
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    background: 'radial-gradient(circle at top, rgba(3, 218, 198, 0.14), transparent 20%), #0F172A',
    color: '#E0E0E0',
    minHeight: '100vh',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    padding: '30px 20px'
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
    padding: '30px 20px',
    maxWidth: '960px',
    marginLeft: 'auto',
    marginRight: 'auto',
    borderRadius: '16px',
    background: 'rgba(15, 23, 42, 0.92)',
    boxShadow: '0 16px 40px rgba(0,0,0,0.35)'
  },
  headerTitle: {
    fontSize: '2.4rem',
    margin: 0,
    color: '#7C3AED'
  },
  headerText: {
    fontSize: '1rem',
    margin: '10px auto 0',
    maxWidth: '720px',
    color: '#CBD5E1'
  },
  main: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '24px',
    alignItems: 'start',
    maxWidth: '1240px',
    margin: '0 auto'
  },
  card: {
    backgroundColor: '#111827',
    padding: '28px',
    borderRadius: '18px',
    minHeight: '320px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.45)',
    border: '1px solid rgba(148, 163, 184, 0.08)'
  },
  cardTitle: {
    fontSize: '1.45rem',
    marginBottom: '22px',
    color: '#A78BFA'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  input: {
    padding: '14px 16px',
    borderRadius: '12px',
    border: '1px solid rgba(148, 163, 184, 0.2)',
    backgroundColor: '#1E293B',
    color: '#E2E8F0',
    fontSize: '1rem',
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box'
  },
  inputFocus: {
    borderColor: '#7C3AED'
  },
  button: {
    marginTop: '10px',
    padding: '14px 18px',
    borderRadius: '12px',
    border: 'none',
    backgroundColor: '#8B5CF6',
    color: '#FFF',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'transform 0.2s ease, background-color 0.2s ease'
  },
  buttonHover: {
    transform: 'translateY(-1px)',
    backgroundColor: '#7C3AED'
  },
  buttonGroup: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    marginTop: '10px'
  },
  toggleButton: {
    flex: 1,
    padding: '12px 14px',
    borderRadius: '12px',
    border: '1px solid rgba(148, 163, 184, 0.25)',
    backgroundColor: '#0F172A',
    color: '#F8FAFC',
    cursor: 'pointer'
  },
  list: {
    marginTop: '16px',
    maxHeight: '240px',
    overflowY: 'auto'
  },
  listItem: {
    padding: '12px',
    borderRadius: '10px',
    border: '1px solid rgba(148, 163, 184, 0.12)',
    marginBottom: '10px',
    backgroundColor: '#111827',
    fontSize: '0.95rem',
    color: '#E2E8F0'
  }
};

export default App;

