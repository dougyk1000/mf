import React, { useMemo, useState } from 'react';
import {
  RiFileCheckLine as FileCheck2,
  RiFileAddLine as FilePlus2,
  RiHistoryLine as History,
  RiLockLine as Lock,
  RiCapsuleLine as Pill,
  RiShieldKeyholeLine as ShieldAlert,
  RiLockUnlockLine as Unlock,
} from '@remixicon/react';
import { ClinicalEncounter, PatientRecord, PersonaProfile } from '../types/medflow';
import { SafeImage } from './SafeImage';

const CHIEDZA_AVATAR = '/src/assets/images/patient_avatar_chiedza_1797226540933.jpg';
const CONSULTATION_BANNER = '/src/assets/images/patient_care_consultation_1797226540824.jpg';

interface EhrClinicalViewProps {
  patients: PatientRecord[];
  encounters: ClinicalEncounter[];
  selectedPatientId: string;
  persona: PersonaProfile;
  isOffline: boolean;
  breakGlassUnlockedIds: string[];
  onSelectPatient: (patientId: string) => void;
  onCreateEncounter: (encounter: ClinicalEncounter) => void;
  onSignEncounter: (encounterId: string) => void;
  onAmendEncounter: (encounterId: string, reason: string, addendumNote: string) => void;
  onRequestBreakGlass: (patientId: string, reason: string) => void;
  onCreatePrescriptionQuick: (patientId: string, medicineGeneric: string, strength: string, dose: string) => void;
}

export const EhrClinicalView: React.FC<EhrClinicalViewProps> = ({
  patients,
  encounters,
  selectedPatientId,
  persona,
  isOffline,
  breakGlassUnlockedIds,
  onSelectPatient,
  onCreateEncounter,
  onSignEncounter,
  onAmendEncounter,
  onRequestBreakGlass,
  onCreatePrescriptionQuick,
}) => {
  const patient = patients.find((p) => p.id === selectedPatientId) ?? patients[0];
  const patientEncounters = useMemo(
    () => encounters.filter((e) => e.patientId === patient?.id),
    [encounters, patient?.id]
  );

  const [showNewForm, setShowNewForm] = useState(false);
  const [presentingComplaint, setPresentingComplaint] = useState('');
  const [hpi, setHpi] = useState('');
  const [examination, setExamination] = useState('');
  const [bp, setBp] = useState('130/84');
  const [hr, setHr] = useState('82');
  const [temp, setTemp] = useState('36.8');
  const [spo2, setSpo2] = useState('98');
  const [icd10Code, setIcd10Code] = useState('I10');
  const [diagnosis, setDiagnosis] = useState('Essential (primary) hypertension');
  const [plan, setPlan] = useState('');

  // Amendment modal state
  const [amendingId, setAmendingId] = useState<string | null>(null);
  const [amendReason, setAmendReason] = useState('');
  const [amendNote, setAmendNote] = useState('');

  // Break-glass modal state
  const [showBreakGlassModal, setShowBreakGlassModal] = useState(false);
  const [breakGlassReason, setBreakGlassReason] = useState('');

  // Quick Rx state
  const [showQuickRx, setShowQuickRx] = useState(false);
  const [rxMed, setRxMed] = useState('Amoxicillin');
  const [rxStrength, setRxStrength] = useState('500 mg');
  const [rxDose, setRxDose] = useState('500 mg TDS for 7 days');

  const isBreakGlassActive = patient ? breakGlassUnlockedIds.includes(patient.id) : false;

  const handleSaveEncounter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient) return;
    const newEnc: ClinicalEncounter = {
      id: `enc-${Date.now()}`,
      patientId: patient.id,
      facilityName: persona.organisationName,
      department: persona.department,
      clinicianName: persona.name,
      clinicianReg: persona.registrationNo,
      encounterDate: new Date().toISOString().slice(0, 16).replace('T', ' '),
      presentingComplaint: presentingComplaint.trim() || 'Clinical consultation review',
      hpi: hpi.trim() || 'History documented during outpatient consultation.',
      examination: examination.trim() || 'Alert, oriented, cardiovascular & respiratory exam unremarkable.',
      vitals: {
        bp: bp.trim() || '120/80',
        hr: Number(hr) || 80,
        temp: Number(temp) || 36.7,
        spo2: Number(spo2) || 98,
      },
      assessment: diagnosis,
      icd10Code: icd10Code.trim() || 'Z00.0',
      diagnosis: diagnosis.trim() || 'General clinical assessment',
      plan: plan.trim() || 'Supportive care and follow-up review.',
      status: 'Draft',
      amendments: [],
    };
    onCreateEncounter(newEnc);
    setShowNewForm(false);
    setPresentingComplaint('');
    setHpi('');
    setExamination('');
    setPlan('');
  };

  const handleAmendSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amendingId || !amendReason.trim() || !amendNote.trim()) return;
    onAmendEncounter(amendingId, amendReason.trim(), amendNote.trim());
    setAmendingId(null);
    setAmendReason('');
    setAmendNote('');
  };

  const handleBreakGlassSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient || !breakGlassReason.trim()) return;
    onRequestBreakGlass(patient.id, breakGlassReason.trim());
    setShowBreakGlassModal(false);
    setBreakGlassReason('');
  };

  const handleQuickRxSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient) return;
    onCreatePrescriptionQuick(patient.id, rxMed.trim(), rxStrength.trim(), rxDose.trim());
    setShowQuickRx(false);
  };

  if (!patient) return null;

  return (
    <div className="space-y-6">
      {/* Header + Patient Selector */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <h1 className="text-2xl font-display font-semibold text-slate-900 dark:text-slate-50">
            Patient Medical Records
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Write visit notes, check allergies, sign off consultations, or safely add follow-up updates.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={patient.id}
            onChange={(e) => onSelectPatient(e.target.value)}
            className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1626] text-slate-900 dark:text-slate-100"
            aria-label="Select patient for EHR"
          >
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.fullName} · {p.mrn}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setShowQuickRx((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Pill className="w-3.5 h-3.5" />
            Prescribe Medicine
          </button>

          <button
            type="button"
            onClick={() => setShowNewForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FilePlus2 className="w-3.5 h-3.5" />
            {isOffline ? 'Draft Offline Note' : 'New Clinical Encounter'}
          </button>
        </div>
      </div>

      {/* Patient Clinical Banner */}
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          {patient.id === 'pat-1' ? (
            <SafeImage
              src={CHIEDZA_AVATAR}
              alt={patient.fullName}
              className="w-12 h-12 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
              fallbackLabel="CM"
            />
          ) : (
            <SafeImage
              src={CONSULTATION_BANNER}
              alt="Clinical consultation"
              className="w-12 h-12 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
              fallbackLabel={patient.fullName.slice(0, 2)}
            />
          )}
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              <span className="text-teal-700 dark:text-teal-400 font-medium">{patient.mrn}</span>
              <span>·</span>
              <span>{patient.sex}</span>
              <span>·</span>
              <span>Born {patient.dateOfBirth}</span>
              <span>·</span>
              <span>Blood {patient.bloodGroup}</span>
            </div>
            <h2 className="text-lg font-display font-semibold text-slate-900 dark:text-slate-50">{patient.fullName}</h2>
          </div>
        </div>

        <div className="text-xs space-y-1 md:text-right">
          <div>
            <span className="text-slate-500 dark:text-slate-400">Allergies: </span>
            <span
              className={
                patient.allergies[0]?.includes('Anaphylaxis') || patient.allergies[0]?.includes('Unknown')
                  ? 'font-semibold text-red-600 dark:text-red-400'
                  : 'font-medium text-slate-800 dark:text-slate-200'
              }
            >
              {patient.allergies.join(', ')}
            </span>
          </div>
          <div className="text-slate-500 dark:text-slate-400">
            Programmes: {patient.chronicProgrammes.length ? patient.chronicProgrammes.join(' · ') : 'None'}
          </div>
        </div>
      </div>

      {/* Quick Prescribe Drawer with Live Allergy Check */}
      {showQuickRx && (
        <form
          onSubmit={handleQuickRxSubmit}
          className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Electronic Prescription Order (Safety Checks Active)
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Prescriber: {persona.name} ({persona.registrationNo})
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Generic Medicine
              </label>
              <input
                type="text"
                value={rxMed}
                onChange={(e) => setRxMed(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Strength</label>
              <input
                type="text"
                value={rxStrength}
                onChange={(e) => setRxStrength(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Regimen & Duration
              </label>
              <input
                type="text"
                value={rxDose}
                onChange={(e) => setRxDose(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 cursor-pointer"
            >
              Sign & Transmit Rx
            </button>
          </div>
          {patient.allergies.some((a) => a.toLowerCase().includes('penicillin')) &&
            rxMed.toLowerCase().includes('amoxicillin') && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">
                Warning: Amoxicillin triggers Penicillin Anaphylaxis conflict on {patient.fullName}. Transmitting will
                flag the prescription for mandatory Pharmacist hold & audit logging.
              </p>
            )}
        </form>
      )}

      {/* New Encounter Composer */}
      {showNewForm && (
        <form
          onSubmit={handleSaveEncounter}
          className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50">
              New Clinical Consultation Note
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Author: {persona.name} · {persona.registrationNo}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Presenting Complaint
              </label>
              <input
                type="text"
                value={presentingComplaint}
                onChange={(e) => setPresentingComplaint(e.target.value)}
                placeholder="Primary reason for clinical encounter"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                required
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div>
                <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">BP</label>
                <input
                  type="text"
                  value={bp}
                  onChange={(e) => setBp(e.target.value)}
                  className="w-full px-2 py-2 font-mono text-xs tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">HR</label>
                <input
                  type="number"
                  value={hr}
                  onChange={(e) => setHr(e.target.value)}
                  className="w-full px-2 py-2 font-mono text-xs tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">Temp</label>
                <input
                  type="number"
                  step="0.1"
                  value={temp}
                  onChange={(e) => setTemp(e.target.value)}
                  className="w-full px-2 py-2 font-mono text-xs tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">SpO₂</label>
                <input
                  type="number"
                  value={spo2}
                  onChange={(e) => setSpo2(e.target.value)}
                  className="w-full px-2 py-2 font-mono text-xs tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                History of Presenting Illness (HPI)
              </label>
              <textarea
                rows={3}
                value={hpi}
                onChange={(e) => setHpi(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Physical Examination
              </label>
              <textarea
                rows={3}
                value={examination}
                onChange={(e) => setExamination(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">ICD-10 Code</label>
              <input
                type="text"
                value={icd10Code}
                onChange={(e) => setIcd10Code(e.target.value)}
                className="w-full px-3 py-2 font-mono text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Working / Confirmed Diagnosis
              </label>
              <input
                type="text"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Treatment Plan & Follow-up
            </label>
            <textarea
              rows={2}
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              Discard
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 cursor-pointer"
            >
              {isOffline ? 'Save Draft to Local Offline Queue' : 'Save Encounter Draft'}
            </button>
          </div>
        </form>
      )}

      {/* Encounters Timeline */}
      <div className="space-y-4">
        {patientEncounters.length === 0 ? (
          <div className="p-8 text-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] space-y-2">
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
              No clinical encounters recorded yet for {patient.fullName}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Start a new consultation note above to document vitals, diagnosis, and treatment plan.
            </p>
          </div>
        ) : (
          patientEncounters.map((enc) => {
            const lockedByPrivacy = enc.restrictedRecord && !isBreakGlassActive;

            return (
              <article
                key={enc.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] overflow-hidden"
              >
                <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono tabular-nums">{enc.encounterDate}</span>
                      <span>·</span>
                      <span>{enc.facilityName}</span>
                      <span>·</span>
                      <span>{enc.department}</span>
                      <span>·</span>
                      <span
                        className={`font-medium ${
                          enc.status === 'Draft'
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {enc.status}
                      </span>
                    </div>
                    <h3 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50 mt-1">
                      {lockedByPrivacy ? 'Confidential Behavioural Health Record (Access Restricted)' : enc.diagnosis}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {lockedByPrivacy ? (
                      <button
                        type="button"
                        onClick={() => setShowBreakGlassModal(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                      >
                        <ShieldAlert className="w-3.5 h-3.5" />
                        Break-Glass Access
                      </button>
                    ) : enc.status === 'Draft' ? (
                      <button
                        type="button"
                        disabled={isOffline}
                        onClick={() => onSignEncounter(enc.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 disabled:opacity-40 cursor-pointer"
                      >
                        <FileCheck2 className="w-3.5 h-3.5" />
                        {isOffline ? 'Online Required to Sign' : 'Sign & Lock Note'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setAmendingId(enc.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        <History className="w-3.5 h-3.5" />
                        Add Addendum
                      </button>
                    )}
                  </div>
                </div>

                {lockedByPrivacy ? (
                  <div className="p-6 flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400 bg-slate-50/60 dark:bg-slate-900/30">
                    <Lock className="w-5 h-5 text-slate-400 shrink-0" />
                    <p>
                      This mental health encounter has heightened confidentiality safeguards under Zimbabwe healthcare
                      privacy policy. Emergency break-glass access requires clinical justification, emits an immediate
                      audit event, and auto-expires after this session.
                    </p>
                  </div>
                ) : (
                  <div className="p-5 space-y-4 text-sm">
                    {enc.restrictedRecord && isBreakGlassActive && (
                      <div className="p-3 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/25 flex items-center gap-2 text-xs text-red-700 dark:text-red-300">
                        <Unlock className="w-4 h-4 shrink-0" />
                        Unlocked via Break-Glass Override — Access logged and queued for post-event governance review.
                      </div>
                    )}

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 font-mono text-xs tabular-nums">
                      <div>
                        <span className="text-slate-500 dark:text-slate-400 block">BP</span>
                        <span className="text-slate-900 dark:text-slate-100 font-medium">{enc.vitals.bp} mmHg</span>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400 block">Heart Rate</span>
                        <span className="text-slate-900 dark:text-slate-100 font-medium">{enc.vitals.hr} bpm</span>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400 block">Temperature</span>
                        <span className="text-slate-900 dark:text-slate-100 font-medium">{enc.vitals.temp} °C</span>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400 block">SpO₂ / ICD-10</span>
                        <span className="text-slate-900 dark:text-slate-100 font-medium">
                          {enc.vitals.spo2}% · {enc.icd10Code}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                      <div>
                        <span className="font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                          Presenting Complaint & HPI
                        </span>
                        <p className="text-slate-600 dark:text-slate-300">
                          {enc.presentingComplaint}. {enc.hpi}
                        </p>
                      </div>
                      <div>
                        <span className="font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                          Examination & Treatment Plan
                        </span>
                        <p className="text-slate-600 dark:text-slate-300">
                          {enc.examination} <strong className="font-medium text-slate-800 dark:text-slate-200">Plan:</strong>{' '}
                          {enc.plan}
                        </p>
                      </div>
                    </div>

                    <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                      <span>
                        Clinician: {enc.clinicianName} ({enc.clinicianReg})
                      </span>
                      {enc.signedAt && (
                        <span className="font-mono tabular-nums">Digitally Signed · {enc.signedAt}</span>
                      )}
                    </div>

                    {/* Immutable Amendments History */}
                    {enc.amendments.length > 0 && (
                      <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 block">
                          Clinical Amendments & Addenda (Original Signed Record Preserved)
                        </span>
                        {enc.amendments.map((am) => (
                          <div
                            key={am.id}
                            className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 text-xs space-y-1"
                          >
                            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                              <span>
                                {am.amendedBy} · Reason: {am.reason}
                              </span>
                              <span className="font-mono tabular-nums">{am.amendedAt}</span>
                            </div>
                            <p className="text-slate-800 dark:text-slate-200">{am.addendumNote}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>

      {/* Addendum Modal */}
      {amendingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <form
            onSubmit={handleAmendSubmit}
            className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-6 space-y-4"
          >
            <h3 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50">
              Append Clinical Addendum
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Signed clinical records are immutable. Your amendment will be appended with author identity and timestamp.
            </p>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Amendment Reason
              </label>
              <input
                type="text"
                value={amendReason}
                onChange={(e) => setAmendReason(e.target.value)}
                placeholder="e.g. Updated urine dipstick reading received post-signoff"
                required
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Addendum Note
              </label>
              <textarea
                rows={3}
                value={amendNote}
                onChange={(e) => setAmendNote(e.target.value)}
                required
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setAmendingId(null)}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
              >
                Append Signed Addendum
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Break-Glass Justification Modal */}
      {showBreakGlassModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <form
            onSubmit={handleBreakGlassSubmit}
            className="w-full max-w-md rounded-xl border border-red-300 dark:border-red-900 bg-white dark:bg-[#0D1626] p-6 space-y-4"
          >
            <div className="flex items-center gap-2 text-red-700 dark:text-red-400">
              <ShieldAlert className="w-5 h-5" />
              <h3 className="text-base font-display font-semibold">Emergency Break-Glass Access</h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              You are requesting emergency override access to restricted clinical records for{' '}
              <strong>{patient.fullName}</strong>. This action creates a permanent security audit record reviewed by
              Clinical Governance.
            </p>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Mandatory Clinical Emergency Justification
              </label>
              <textarea
                rows={3}
                value={breakGlassReason}
                onChange={(e) => setBreakGlassReason(e.target.value)}
                placeholder="e.g. Acute hypoglycaemic emergency — verifying current psychotropic interactions"
                required
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowBreakGlassModal(false)}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium rounded-lg bg-red-600 text-white hover:bg-red-700 cursor-pointer"
              >
                Confirm Break-Glass & Log Audit
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
