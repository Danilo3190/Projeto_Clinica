import express from 'express';
import cors from 'cors';
import { Database } from './database.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Rota de Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), system: 'PsicoClin API' });
});

// ====== ROTAS: PACIENTES ======
app.get('/api/patients', (req, res) => {
  try {
    const patients = Database.getPatients();
    res.json(patients);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/patients', (req, res) => {
  try {
    const newPatient = Database.addPatient({
      ...req.body,
      id: req.body.id || `pat-${Date.now()}`,
      medicalHistory: req.body.medicalHistory || [],
      isActive: true
    });
    res.status(201).json(newPatient);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/patients/:id', (req, res) => {
  try {
    const updated = Database.updatePatient(req.params.id, req.body);
    res.json(updated);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/patients/:id', (req, res) => {
  try {
    Database.deletePatient(req.params.id);
    res.json({ message: 'Paciente inativado com sucesso.' });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// ====== ROTAS: PSICÓLOGOS ======
app.get('/api/psychologists', (req, res) => {
  try {
    const psychologists = Database.getPsychologists();
    res.json(psychologists);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/psychologists', (req, res) => {
  try {
    const newPsy = Database.addPsychologist({
      ...req.body,
      id: req.body.id || `psy-${Date.now()}`,
      isActive: true
    });
    res.status(201).json(newPsy);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/psychologists/:id', (req, res) => {
  try {
    const updated = Database.updatePsychologist(req.params.id, req.body);
    res.json(updated);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/psychologists/:id', (req, res) => {
  try {
    Database.deletePsychologist(req.params.id);
    res.json({ message: 'Psicólogo inativado com sucesso.' });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// ====== ROTAS: AGENDAMENTOS ======
app.get('/api/appointments', (req, res) => {
  try {
    const appointments = Database.getAppointments();
    res.json(appointments);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/appointments', (req, res) => {
  try {
    const newApp = Database.scheduleAppointment({
      ...req.body,
      id: req.body.id || `app-${Date.now()}`,
      status: req.body.status || 'Agendada',
      evolutionNotes: req.body.evolutionNotes || ''
    });
    res.status(201).json(newApp);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.patch('/api/appointments/:id/status', (req, res) => {
  try {
    const { status, notes } = req.body;
    const updated = Database.updateAppointmentStatus(req.params.id, status, notes);
    res.json(updated);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`[PsicoClin API] Servidor rodando com sucesso em http://localhost:${PORT}`);
});
