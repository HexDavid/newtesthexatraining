import { useState } from 'react'
import './App.css'

function App() {
  const [patients, setPatients] = useState([])
  const [form, setForm] = useState({ name: '', age: '', gender: 'Female', complaint: '' })
  const [message, setMessage] = useState('')

  const handleFieldChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleRegister = (event) => {
    event.preventDefault()
    if (!form.name.trim()) {
      setMessage('Patient name is required.')
      return
    }

    const newPatient = {
      id: Date.now(),
      name: form.name.trim(),
      age: form.age.trim() || 'Unknown',
      gender: form.gender,
      complaint: form.complaint.trim() || 'General checkup',
      status: 'Waiting',
      registeredAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setPatients((current) => [newPatient, ...current])
    setForm({ name: '', age: '', gender: 'Female', complaint: '' })
    setMessage('Patient successfully registered.')
  }

  const markTreated = (patientId) => {
    setPatients((current) =>
      current.map((patient) =>
        patient.id === patientId ? { ...patient, status: 'Treated', treatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) } : patient,
      ),
    )
    setMessage('Patient marked as treated.')
  }

  const deletePatient = (patientId) => {
    setPatients((current) => current.filter((patient) => patient.id !== patientId))
    setMessage('Patient record deleted.')
  }

  const waitingPatients = patients.filter((patient) => patient.status === 'Waiting')
  const treatedPatients = patients.filter((patient) => patient.status === 'Treated')

  return (
    <div className="app-shell">
      <header className="hero-banner">
        <div>
          <p className="eyebrow">Medical Portal</p>
          <p className="lead">
            Register patients when they arrive, track their status, and remove records after treatment is complete.
          </p>
        </div>
        <div className="summary-card">
          <div>
            <span>{patients.length}</span>
            <p>Registered</p>
          </div>
          <div>
            <span>{waitingPatients.length}</span>
            <p>Waiting</p>
          </div>
          <div>
            <span>{treatedPatients.length}</span>
            <p>Treated</p>
          </div>
        </div>
      </header>

      <main>
        <section className="form-section">
          <div className="panel">
            <h2>Register a new patient</h2>
            <p>Add patient details before treatment begins.</p>
            <form onSubmit={handleRegister}>
              <label>
                Patient Name
                <input name="name" value={form.name} onChange={handleFieldChange} placeholder="e.g. Jane Doe" />
              </label>
              <label>
                Age
                <input name="age" value={form.age} onChange={handleFieldChange} placeholder="e.g. 32" />
              </label>
              <label>
                Gender
                <select name="gender" value={form.gender} onChange={handleFieldChange}>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                Complaint
                <input name="complaint" value={form.complaint} onChange={handleFieldChange} placeholder="e.g. Fever and cough" />
              </label>
              <button type="submit">Register Patient</button>
            </form>
            {message && <div className="message">{message}</div>}
          </div>
        </section>

        <section className="list-section">
          <div className="panel">
            <h2>Patient queue</h2>
            {patients.length === 0 ? (
              <p className="empty-state">No patients registered yet. Use the form to add a new patient.</p>
            ) : (
              <div className="patient-list">
                {patients.map((patient) => (
                  <article key={patient.id} className={`patient-card ${patient.status.toLowerCase()}`}>
                    <div className="patient-meta">
                      <strong>{patient.name}</strong>
                      <span>{patient.age} yrs • {patient.gender}</span>
                    </div>
                    <p className="complaint">Complaint: {patient.complaint}</p>
                    <div className="patient-footer">
                      <span className={`status-badge ${patient.status.toLowerCase()}`}>{patient.status}</span>
                      <div className="patient-actions">
                        {patient.status === 'Waiting' && (
                          <button type="button" onClick={() => markTreated(patient.id)} className="primary">
                            Mark Treated
                          </button>
                        )}
                        <button type="button" onClick={() => deletePatient(patient.id)} className="danger">
                          Delete
                        </button>
                      </div>
                    </div>
                    <div className="timestamps">
                      <span>Registered: {patient.registeredAt}</span>
                      {patient.status === 'Treated' && <span>Treated: {patient.treatedAt}</span>}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
