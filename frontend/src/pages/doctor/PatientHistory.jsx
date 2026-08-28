import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import StatusBadge from '../../components/ui/StatusBadge';
import PatientIdBadge from '../../components/ui/PatientIdBadge';
import client from '../../api/client';

export default function PatientHistory() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [history, setHistory] = useState([]);
  const [allergies, setAllergies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPatientData = async () => {
      try {
        const [patRes, consRes, allRes] = await Promise.allSettled([
          client.get(`/patients/${id}`),
          client.get(`/consultations/patient/${id}`, { params: { t: Date.now() } }),
          client.get(`/patients/${id}/allergies`)
        ]);

        if (patRes.status === 'fulfilled') setPatient(patRes.value.data.data);
        if (consRes.status === 'fulfilled') setHistory(consRes.value.data.data || []);
        if (allRes.status === 'fulfilled') setAllergies(allRes.value.data.data || []);
      } catch (err) {
        console.error('Failed to load patient history', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPatientData();
  }, [id]);

  if (loading) {
    return <div className="py-12 text-center text-slate">Loading patient clinical history...</div>;
  }

  const patientName = patient?.user ? `${patient.user.first_name} ${patient.user.last_name}` : `Patient #${id}`;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link to="/doctor/patients" className="text-sm text-sage hover:underline flex items-center gap-1 mb-2">
            ← Back to My Patients
          </Link>
          <h1 className="text-3xl font-display text-ink">Clinical History & Prescriptions</h1>
        </div>
      </div>

      {/* Patient Summary Header Card */}
      {patient && (
        <Card className="bg-surface border-default">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-default pb-4 mb-4">
            <div>
              <h2 className="text-2xl font-semibold text-ink font-display">{patientName}</h2>
              <PatientIdBadge id={patient.patient_id || `PAT-${patient.id}`} className="mt-1" />
            </div>
            <div className="flex gap-2">
              <Badge variant={patient.status === 'ACTIVE' ? 'sage' : 'slate'}>{patient.status || 'ACTIVE'}</Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-slate text-xs uppercase tracking-wider block">Gender</span>
              <span className="font-medium text-ink">{patient.gender || 'N/A'}</span>
            </div>
            <div>
              <span className="text-slate text-xs uppercase tracking-wider block">Blood Group</span>
              <span className="font-semibold text-rose">{patient.blood_group || 'N/A'}</span>
            </div>
            <div>
              <span className="text-slate text-xs uppercase tracking-wider block">Date of Birth</span>
              <span className="font-medium text-ink font-mono">{patient.date_of_birth || 'N/A'}</span>
            </div>
            <div>
              <span className="text-slate text-xs uppercase tracking-wider block">Phone</span>
              <span className="font-medium text-ink">{patient.user?.phone || 'N/A'}</span>
            </div>
          </div>

          {/* Allergies Alert Bar */}
          <div className="mt-4 pt-3 border-t border-default/60 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate font-semibold">Known Allergies:</span>
            {allergies.length === 0 ? (
              <span className="text-xs text-slate italic">None recorded</span>
            ) : (
              allergies.map(a => (
                <span key={a.id} className="px-2 py-0.5 bg-rose/15 text-rose border border-rose/30 rounded text-xs font-semibold">
                  ⚠️ {a.allergy} ({a.severity})
                </span>
              ))
            )}
          </div>
        </Card>
      )}

      {/* Consultation & Prescriptions Timeline */}
      <div className="space-y-4">
        <h2 className="text-xl font-display text-ink">Past Checkups & Prescriptions</h2>

        {history.length === 0 ? (
          <Card className="text-center py-8 text-slate">
            No consultations recorded for this patient yet.
          </Card>
        ) : (
          history.map((record) => {
            const docName = record.doctor?.user 
              ? `Dr. ${record.doctor.user.first_name} ${record.doctor.user.last_name}` 
              : `Doctor #${record.doctor_id}`;
            const dept = record.doctor?.department?.name || record.doctor?.specialization || 'Clinical';
            const hasVitals = record.vitals_bp || record.vitals_pulse || record.vitals_temp || record.vitals_weight || record.vitals_spo2;

            return (
              <Card key={record.id} className="border border-default bg-surface hover:border-sage/40 transition-all shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-default pb-3 mb-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-lg text-ink font-display">{docName}</h3>
                      <StatusBadge status={record.status} />
                    </div>
                    <p className="text-xs text-sage font-medium mt-0.5">{dept}</p>
                  </div>
                  <span className="text-xs font-mono bg-surface-hover border border-default px-2.5 py-1 rounded text-ink font-medium">
                    🗓️ {record.consultation_date}
                  </span>
                </div>

                <div className="space-y-4">
                  {/* Diagnosis & Complaints */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-surface-hover/60 p-3.5 rounded-lg border border-default/60">
                    <div>
                      <span className="text-xs uppercase tracking-wider text-slate font-semibold block mb-1">Chief Complaint</span>
                      <p className="text-sm text-ink font-medium">{record.chief_complaint || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-wider text-slate font-semibold block mb-1">Diagnosis</span>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-ink font-medium">{record.diagnosis || 'Clinical assessment'}</p>
                        {record.diagnosis_code && <Badge variant="copper" className="text-[10px]">{record.diagnosis_code}</Badge>}
                      </div>
                    </div>
                  </div>

                  {/* Treatment Plan & Prescriptions */}
                  <div className="border border-sage/30 bg-sage/5 rounded-lg p-4 space-y-2">
                    <div className="flex items-center gap-2 text-sage font-semibold text-sm">
                      <span>💊</span> Prescribed Treatment & Medication Plan:
                    </div>
                    <p className="text-sm text-ink whitespace-pre-line leading-relaxed font-medium pl-6">
                      {record.treatment_plan || 'No prescription written.'}
                    </p>
                  </div>

                  {/* Vitals */}
                  {hasVitals && (
                    <div className="pt-2 border-t border-default/60">
                      <span className="text-xs uppercase tracking-wider text-slate font-semibold block mb-2">Vitals Recorded:</span>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-center text-xs">
                        {record.vitals_bp && (
                          <div className="p-2 bg-surface-hover rounded border border-default">
                            <span className="text-slate block">BP</span>
                            <span className="font-semibold text-ink font-mono">{record.vitals_bp}</span>
                          </div>
                        )}
                        {record.vitals_pulse && (
                          <div className="p-2 bg-surface-hover rounded border border-default">
                            <span className="text-slate block">Pulse</span>
                            <span className="font-semibold text-ink font-mono">{record.vitals_pulse} bpm</span>
                          </div>
                        )}
                        {record.vitals_temp && (
                          <div className="p-2 bg-surface-hover rounded border border-default">
                            <span className="text-slate block">Temp</span>
                            <span className="font-semibold text-ink font-mono">{record.vitals_temp}°F</span>
                          </div>
                        )}
                        {record.vitals_weight && (
                          <div className="p-2 bg-surface-hover rounded border border-default">
                            <span className="text-slate block">Weight</span>
                            <span className="font-semibold text-ink font-mono">{record.vitals_weight} kg</span>
                          </div>
                        )}
                        {record.vitals_height && (
                          <div className="p-2 bg-surface-hover rounded border border-default">
                            <span className="text-slate block">Height</span>
                            <span className="font-semibold text-ink font-mono">{record.vitals_height} cm</span>
                          </div>
                        )}
                        {record.vitals_spo2 && (
                          <div className="p-2 bg-surface-hover rounded border border-default">
                            <span className="text-slate block">SpO2</span>
                            <span className="font-semibold text-ink font-mono">{record.vitals_spo2}%</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Private Doctor Notes */}
                  {record.doctor_notes && (
                    <div className="p-3 bg-surface-hover/80 rounded border border-default text-xs space-y-1">
                      <span className="font-semibold text-slate uppercase tracking-wider block">Doctor Clinical Notes:</span>
                      <p className="text-ink">{record.doctor_notes}</p>
                    </div>
                  )}

                  {/* Follow-up */}
                  {(record.follow_up_date || record.follow_up_notes) && (
                    <div className="pt-2 border-t border-default/60 flex items-start gap-2 text-xs text-slate">
                      <span className="font-medium text-ink">📌 Follow-up:</span>
                      <span>
                        {record.follow_up_date ? `Recommended on ${record.follow_up_date}. ` : ''}
                        {record.follow_up_notes || ''}
                      </span>
                    </div>
                  )}
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
