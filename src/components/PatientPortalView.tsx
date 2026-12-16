import React, { useState } from 'react';
import {
  RiCalendarLine as Calendar,
  RiCheckboxCircleLine as CheckCircle2,
  RiFileTextLine as FileText,
  RiFlaskLine as FlaskConical,
  RiCapsuleLine as Pill,
  RiShieldCheckLine as ShieldCheck,
} from '@remixicon/react';
import { MedFlowState, PatientRecord } from '../types/medflow';
import { SafeImage } from './SafeImage';

interface PatientPortalViewProps {
  state: MedFlowState;
  activePatientId?: string;
  onToggleConsent: (patientId: string, field: 'consentInterFacility' | 'consentSmsReminders') => void;
  onBookAppointment: (patientId: string, department: string, dateStr: string, reason: string) => void;
}

const PATIENT_PORTRAIT = '/src/assets/images/patient_avatar_chiedza_1797226540933.jpg';

export const PatientPortalView: React.FC<PatientPortalViewProps> = ({
  state,
  activePatientId,
  onToggleConsent,
  onBookAppointment,
}) => {
  const patient: PatientRecord =
    state.patients.find((p) => p.id === activePatientId) ?? state.patients[0];
  const myLabs = state.labOrders.filter((l) => l.patientId === patient.id);
  const myRx = state.prescriptions.filter((r) => r.patientId === patient.id);
  const myInvoices = state.invoices.filter((i) => i.patientId === patient.id);
  const myEncounters = state.encounters.filter((e) => e.patientId === patient.id && !e.restrictedRecord);

  const [dept, setDept] = useState('Antenatal & Obstetric Medicine');
  const [dateStr, setDateStr] = useState('2026-12-21');
  const [reason, setReason] = useState('Scheduled clinic consultation follow-up');
  const [bookedNotice, setBookedNotice] = useState(false);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    onBookAppointment(patient.id, dept, dateStr, reason);
    setBookedNotice(true);
    setTimeout(() => setBookedNotice(false), 4000);
  };

  return (
    <div className="space-y-8">
      <div className="pb-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {patient.id === 'pat-1' ? (
            <SafeImage
              src={PATIENT_PORTRAIT}
              alt={patient.fullName}
              className="w-16 h-16 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
              fallbackLabel="CM"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 font-display font-semibold flex items-center justify-center text-lg shrink-0">
              {patient.fullName
                .split(' ')
                .map((n) => n[0])
                .slice(0, 2)
                .join('')}
            </div>
          )}
          <div>
            <div className="text-xs font-mono text-teal-700 dark:text-teal-400">
              My Health Record · {patient.mrn}
            </div>
            <h1 className="text-2xl font-display font-semibold text-slate-900 dark:text-slate-50 mt-0.5">
              Hello, {patient.fullName}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Book visits, check your prescriptions and lab results, see your bills, and control who views your records.
            </p>
          </div>
        </div>
        <div className="text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
          Medical Aid: {patient.medicalAidProvider} ({patient.medicalAidNumber})
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Appointments & Prescriptions */}
        <div className="lg:col-span-7 space-y-6">
          <section className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
              <Calendar className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              Book a Clinic Visit
            </div>
            <form onSubmit={handleBook} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
              <div>
                <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1">Which Clinic?</label>
                <select
                  value={dept}
                  onChange={(e) => setDept(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                >
                  <option>Antenatal & Obstetric Medicine</option>
                  <option>General Outpatient</option>
                  <option>Chronic Care & Endocrine</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1">Choose Date</label>
                <input
                  type="date"
                  value={dateStr}
                  onChange={(e) => setDateStr(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
              >
                Book Visit
              </button>
              <div className="sm:col-span-3">
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Reason for visit"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
            </form>
            {bookedNotice && (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" /> Your appointment has been added to the clinic queue.
              </p>
            )}
          </section>

          <section className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
              <Pill className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              My Medicines & Prescriptions
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {myRx.map((rx) => (
                <div key={rx.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      {rx.medicineGeneric} {rx.strength}
                    </div>
                    <div className="text-slate-500 dark:text-slate-400">
                      {rx.dose} · {rx.frequency} · {rx.duration}
                    </div>
                  </div>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{rx.status}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
              <FlaskConical className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              My Lab Results & Doctor Notes
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {myLabs.map((lab) => (
                <div key={lab.id} className="p-4 space-y-1 text-xs">
                  <div className="flex justify-between font-medium text-slate-900 dark:text-slate-100">
                    <span>{lab.testName}</span>
                    <span className="font-mono text-slate-500">{lab.status}</span>
                  </div>
                  {lab.resultValue && (
                    <p className="font-mono tabular-nums text-slate-700 dark:text-slate-300">{lab.resultValue}</p>
                  )}
                </div>
              ))}
              {myEncounters.map((enc) => (
                <div key={enc.id} className="p-4 space-y-1 text-xs">
                  <div className="flex justify-between font-medium text-slate-900 dark:text-slate-100">
                    <span>{enc.diagnosis}</span>
                    <span className="font-mono text-slate-500">{enc.encounterDate}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">{enc.plan}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Consent & Invoices */}
        <div className="lg:col-span-5 space-y-6">
          <section className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
              <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              Who Can See My Records
            </div>
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-600 dark:text-slate-300">
                  Let other hospitals see my summary when I am referred
                </span>
                <button
                  type="button"
                  onClick={() => onToggleConsent(patient.id, 'consentInterFacility')}
                  className={`px-3 py-1.5 rounded-md font-medium shrink-0 cursor-pointer ${
                    patient.consentInterFacility
                      ? 'bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {patient.consentInterFacility ? 'Allowed' : 'Blocked'}
                </button>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-600 dark:text-slate-300">Send me SMS visit reminders</span>
                <button
                  type="button"
                  onClick={() => onToggleConsent(patient.id, 'consentSmsReminders')}
                  className={`px-3 py-1.5 rounded-md font-medium shrink-0 cursor-pointer ${
                    patient.consentSmsReminders
                      ? 'bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {patient.consentSmsReminders ? 'On' : 'Off'}
                </button>
              </div>
            </div>
          </section>

          <section className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
              <FileText className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              My Bills & Receipts
            </div>
            {myInvoices.map((inv) => (
              <div key={inv.id} className="pt-2 border-t border-slate-200 dark:border-slate-800 text-xs space-y-1">
                <div className="flex justify-between font-mono">
                  <span className="text-slate-900 dark:text-slate-100">{inv.invoiceNumber}</span>
                  <span className="font-semibold text-teal-700 dark:text-teal-400">
                    {inv.currency} {inv.totalAmount.toFixed(2)}
                  </span>
                </div>
                <div className="text-slate-500 dark:text-slate-400">
                  {inv.facilityName} · {inv.status} ({inv.paymentMethod})
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
};
