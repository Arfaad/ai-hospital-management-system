import { useState, useEffect } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import StatusBadge from '../../components/ui/StatusBadge';
import PatientIdBadge from '../../components/ui/PatientIdBadge';
import { Link } from 'react-router-dom';
import client from '../../api/client';
import { useAuth } from '../../context/AuthContext';

export default function MyHistory() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const profile = await client.get('/patients/me', { params: { t: Date.now() } });
        const pData = profile.data.data;
        setPatient(pData);
        if (pData) {
          const res = await client.get(`/consultations/patient/${pData.id}`, { params: { t: Date.now() } });
          setHistory(res.data.data || []);
        }
      } catch (err) {
        console.error('Error fetching medical history', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) {
    return <div className="py-12 text-center text-slate">Loading your medical history and prescriptions...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display text-ink">Medical History & Prescriptions</h1>
          <p className="text-slate text-sm mt-1">Review your doctor consultations, clinical notes, and prescribed treatments.</p>
        </div>
        {patient && (
          <div className="flex items-center gap-2">
            <PatientIdBadge id={patient.patient_id || `PAT-${patient.id}`} />
          </div>
        )}
      </div>

      {history.length === 0 ? (
        <Card className="text-center py-12 space-y-4">
          <div className="w-16 h-16 bg-sage/10 rounded-full flex items-center justify-center mx-auto text-sage text-2xl font-bold">
            📋
          </div>
          <h3 className="text-xl font-medium text-ink font-display">No Medical Records Found</h3>
          <p className="text-slate text-sm max-w-md mx-auto">
            You don't have any completed consultations yet. Once you complete a checkup with a doctor, your prescriptions and records will appear here.
          </p>
          <Link to="/patient/book">
            <Button className="mt-2">Book an Appointment</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-6 relative before:absolute before:inset-y-0 before:left-[19px] before:w-0.5 before:bg-surface-hover">
          {history.map((record) => {
            const doctorName = record.doctor?.user?.first_name 
              ? `Dr. ${record.doctor.user.first_name} ${record.doctor.user.last_name}` 
              : `Doctor #${record.doctor_id}`;
            const deptName = record.doctor?.department?.name || record.doctor?.specialization || 'General Healthcare';
            const hasVitals = record.vitals_bp || record.vitals_pulse || record.vitals_temp || record.vitals_weight || record.vitals_spo2;

            return (
              <div key={record.id} className="relative pl-10 sm:pl-12">
                <div className="absolute left-[13px] top-6 w-3.5 h-3.5 rounded-full bg-sage ring-4 ring-paper" />
                <Card className="border border-default bg-surface hover:border-sage/40 transition-all shadow-sm">
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-default pb-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold text-lg text-ink font-display">{doctorName}</h3>
                        <StatusBadge status={record.status} />
                      </div>
                      <p className="text-sm text-sage font-medium mt-0.5">{deptName}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono bg-surface-hover border border-default px-2.5 py-1 rounded text-ink font-medium">
                        🗓️ {record.consultation_date}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {/* Chief Complaint & Diagnosis */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-surface-hover/60 p-3.5 rounded-lg border border-default/60">
                      <div>
                        <span className="text-xs uppercase tracking-wider text-slate font-semibold block mb-1">Chief Complaint</span>
                        <p className="text-sm text-ink font-medium">{record.chief_complaint || 'General Checkup'}</p>
                      </div>
                      <div>
                        <span className="text-xs uppercase tracking-wider text-slate font-semibold block mb-1">Diagnosis</span>
                        <div className="flex items-center gap-2">
                          <p className="text-sm text-ink font-medium">{record.diagnosis || 'Clinical Assessment'}</p>
                          {record.diagnosis_code && (
                            <Badge variant="copper" className="text-[10px]">{record.diagnosis_code}</Badge>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Prescriptions & Treatment Plan (Highlight Section) */}
                    <div className="border border-sage/30 bg-sage/5 rounded-lg p-4 space-y-2">
                      <div className="flex items-center gap-2 text-sage font-semibold text-sm">
                        <span>💊</span> Prescribed Treatment & Medication Plan:
                      </div>
                      <p className="text-sm text-ink whitespace-pre-line leading-relaxed font-medium pl-6">
                        {record.treatment_plan || 'No prescription specified.'}
                      </p>
                    </div>

                    {/* Vitals Recorded */}
                    {hasVitals && (
                      <div className="pt-2 border-t border-default/60">
                        <span className="text-xs uppercase tracking-wider text-slate font-semibold block mb-2">Vitals Recorded During Visit:</span>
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

                    {/* Follow-up instructions */}
                    {(record.follow_up_date || record.follow_up_notes) && (
                      <div className="pt-2 border-t border-default/60 flex items-start gap-2 text-xs text-slate">
                        <span className="font-medium text-ink">📌 Follow-up:</span>
                        <span>
                          {record.follow_up_date ? `Next visit recommended on ${record.follow_up_date}. ` : ''}
                          {record.follow_up_notes || ''}
                        </span>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
