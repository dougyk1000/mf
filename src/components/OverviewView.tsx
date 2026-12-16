import React from 'react';
import {
  RiArrowRightLine as ArrowRight,
  RiAlertLine as AlertTriangle,
  RiBuilding2Line as Building2,
  RiCheckboxCircleLine as CheckCircle2,
  RiTimeLine as Clock,
  RiStethoscopeLine as FileHeart,
  RiFlaskLine as FlaskConical,
  RiQuestionLine as HelpCircle,
  RiShieldKeyholeLine as ShieldAlert,
  RiGroupLine as Users,
  RiWifiOffLine as WifiOff,
} from '@remixicon/react';
import { MedFlowState, NavSection, PersonaProfile } from '../types/medflow';
import { SafeImage } from './SafeImage';

interface OverviewViewProps {
  state: MedFlowState;
  persona: PersonaProfile;
  isOffline: boolean;
  onNavigate: (section: NavSection) => void;
  onTriggerBreakGlass: () => void;
}

const HERO_CLINIC_IMG = '/src/assets/images/hero_zimbabwe_clinic_1797226540608.jpg';
const CONSULTATION_IMG = '/src/assets/images/patient_care_consultation_1797226540824.jpg';
const PHARMACY_LAB_IMG = '/src/assets/images/pharmacy_lab_diagnostics_1797226541406.jpg';
const DOCTOR_AVATAR_IMG = '/src/assets/images/clinician_avatar_moyo_1797226542376.jpg';

export const OverviewView: React.FC<OverviewViewProps> = ({
  state,
  persona,
  isOffline,
  onNavigate,
  onTriggerBreakGlass,
}) => {
  const waitingCount = state.queue.filter((q) => q.status !== 'Completed').length;
  const urgentTriageCount = state.queue.filter(
    (q) => q.priority.startsWith('Red') || q.priority.startsWith('Orange')
  ).length;
  const criticalLabs = state.labOrders.filter((l) => l.status === 'Critical Alert' || l.criticalFlag);
  const rxBlockedCount = state.prescriptions.filter((p) => p.safetyAlerts.length > 0).length;
  const occupiedBeds = state.beds.filter((b) => b.status === 'Occupied').length;
  const availableBeds = state.beds.filter((b) => b.status === 'Available').length;
  const totalUsdBilled = state.invoices
    .filter((i) => i.currency === 'USD')
    .reduce((acc, i) => acc + i.totalAmount, 0);
  const totalZigBilled = state.invoices
    .filter((i) => i.currency === 'ZiG')
    .reduce((acc, i) => acc + i.totalAmount, 0);
  const pendingOffline = state.offlineQueue.filter((o) => o.status !== 'Synced').length;

  return (
    <div className="space-y-8">
      {/* Visual Welcome Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              {persona.role === 'clinician' ? (
                <SafeImage
                  src={DOCTOR_AVATAR_IMG}
                  alt={persona.name}
                  className="w-12 h-12 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                  fallbackLabel={persona.name.slice(0, 2)}
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 font-display font-semibold flex items-center justify-center text-sm shrink-0">
                  {persona.name
                    .split(' ')
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join('')}
                </div>
              )}
              <div className="min-w-0">
                <div className="text-xs font-medium text-teal-700 dark:text-teal-400 truncate">
                  {persona.organisationName}
                </div>
                <div className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                  {persona.name} · {persona.title}
                </div>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
              {persona.role === 'super_admin'
                ? 'Welcome to the Zimbabwe Healthcare Network'
                : `Welcome back — ${persona.department}`}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Everything you need for daily care is organised below in plain steps: check who is waiting, open patient
              medical notes, safely send medicines or lab tests, and handle USD or ZiG bills accurately.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onNavigate(
                  persona.role === 'pharmacist' || persona.role === 'lab_scientist'
                    ? 'pharmacy_lab'
                    : persona.role === 'billing_officer' || persona.role === 'org_admin'
                      ? 'wards_billing'
                      : 'triage'
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {persona.role === 'pharmacist'
                ? 'Open Pharmacy Queue'
                : persona.role === 'lab_scientist'
                  ? 'Open Lab & Imaging Queue'
                  : persona.role === 'billing_officer'
                    ? 'Open Patient Bills (USD / ZiG)'
                    : persona.role === 'org_admin'
                      ? 'Open Wards & Billing'
                      : 'See Waiting Patients'}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            {(persona.role === 'clinician' || persona.role === 'org_admin') && (
              <button
                type="button"
                onClick={() => onNavigate('patients')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Users className="w-3.5 h-3.5" />
                Find or Register a Patient
              </button>
            )}
            {persona.role === 'org_admin' && (
              <button
                type="button"
                onClick={() => onNavigate('facility_staff')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg border border-teal-300 dark:border-teal-800 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Users className="w-3.5 h-3.5" />
                Register Staff & Handlers
              </button>
            )}
            {persona.role === 'clinician' && (
              <button
                type="button"
                onClick={onTriggerBreakGlass}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-medium rounded-lg border border-red-200 dark:border-red-900/60 text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                Emergency Unlock
              </button>
            )}
          </div>
        </div>

        {/* Facility Architectural Photograph */}
        <div className="lg:col-span-5 relative rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden min-h-[240px]">
          <SafeImage
            src={HERO_CLINIC_IMG}
            alt="Modern Zimbabwe healthcare facility reception and courtyard"
            className="w-full h-full object-cover lg:absolute lg:inset-0"
            fallbackLabel="MedFlow ZW Facility Network"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent flex flex-col justify-end p-5">
            <p className="text-xs font-medium text-teal-300">{persona.facilityName}</p>
            <p className="text-sm font-medium text-white mt-0.5">
              Connected across hospitals, clinics, labs, and pharmacies in Zimbabwe.
            </p>
          </div>
        </div>
      </section>

      {/* Offline Notice */}
      {isOffline && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-amber-300 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/30">
          <div className="flex items-start gap-3">
            <WifiOff className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Working Offline — Your Drafts Are Safe
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                You can still register patients and write notes. They are saved safely on this device and will sync when
                the internet returns.
              </p>
            </div>
          </div>
          {(persona.role === 'clinician' || persona.role === 'org_admin') && (
            <button
              type="button"
              onClick={() => onNavigate('interoperability')}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-amber-400 dark:border-amber-700 text-amber-900 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/40 whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Saved Drafts ({pendingOffline})
            </button>
          )}
        </div>
      )}

      {/* Plain-English 4-Metric Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
        <div className="p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Patients Waiting Now</span>
            <Clock className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          </div>
          <div className="text-2xl font-display font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {waitingCount} Waiting
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
            {urgentTriageCount} need urgent attention first
          </p>
        </div>

        <div className="p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Safety & Lab Alerts</span>
            <FlaskConical className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          </div>
          <div className="text-2xl font-display font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {criticalLabs.length} Lab / {rxBlockedCount} Medicine
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Automatic allergy & critical result checks
          </p>
        </div>

        <div className="p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Hospital Beds</span>
            <Building2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          </div>
          <div className="text-2xl font-display font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {availableBeds} Open ({occupiedBeds} Used)
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
            Out of {state.beds.length} total ward beds
          </p>
        </div>

        <div className="p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Today's Bills (USD & ZiG)</span>
            <FileHeart className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          </div>
          <div className="text-2xl font-display font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            USD {totalUsdBilled.toFixed(2)} <span className="text-slate-400 font-normal">/</span> ZiG{' '}
            {totalZigBilled.toLocaleString()}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Each currency kept cleanly separate
          </p>
        </div>
      </section>

      {/* Role-Scoped Visual Quick Guide */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <HelpCircle className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span>Quick Guide — Modules enabled for your verified role</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(persona.role === 'clinician' || persona.role === 'org_admin') && (
            <button
              type="button"
              onClick={() => onNavigate(persona.role === 'clinician' ? 'ehr' : 'patients')}
              className="group text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] overflow-hidden hover:border-teal-500/60 transition-colors flex flex-col sm:flex-row cursor-pointer"
            >
              <div className="sm:w-44 h-40 sm:h-auto shrink-0 overflow-hidden">
                <SafeImage
                  src={CONSULTATION_IMG}
                  alt="Doctor reviewing digital medical record with patient"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  fallbackLabel="Consultations & Records"
                />
              </div>
              <div className="p-5 flex flex-col justify-between gap-2">
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-teal-700 dark:text-teal-400">
                    {persona.role === 'clinician' ? 'Clinical Care' : 'Patient Directory'}
                  </span>
                  <h2 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50">
                    {persona.role === 'clinician' ? 'Consultations & Medical Records' : 'Patient Directory & Intake'}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {persona.role === 'clinician'
                      ? 'Check allergies, record vital signs, write consultation notes, sign records safely, and prescribe medicines.'
                      : 'Look up registered patients, resolve duplicate records, and verify consent preferences.'}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-800 dark:text-slate-200">
                  {persona.role === 'clinician' ? 'Open Medical Records' : 'Open Patient Directory'}{' '}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          )}

          {(persona.role === 'clinician' || persona.role === 'pharmacist' || persona.role === 'lab_scientist') && (
            <button
              type="button"
              onClick={() => onNavigate('pharmacy_lab')}
              className="group text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] overflow-hidden hover:border-teal-500/60 transition-colors flex flex-col sm:flex-row cursor-pointer"
            >
              <div className="sm:w-44 h-40 sm:h-auto shrink-0 overflow-hidden">
                <SafeImage
                  src={PHARMACY_LAB_IMG}
                  alt="Modern laboratory diagnostics and pharmacy counter"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  fallbackLabel="Pharmacy & Lab"
                />
              </div>
              <div className="p-5 flex flex-col justify-between gap-2">
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-teal-700 dark:text-teal-400">Medicines & Tests</span>
                  <h2 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50">
                    Pharmacy Stock & Lab Results
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Dispense prescriptions safely by batch, track every stock movement, and approve urgent lab & X-ray
                    results.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-800 dark:text-slate-200">
                  Open Pharmacy & Lab <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          )}

          {(persona.role === 'billing_officer' || persona.role === 'org_admin') && (
            <button
              type="button"
              onClick={() => onNavigate('wards_billing')}
              className="group text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] overflow-hidden hover:border-teal-500/60 transition-colors flex flex-col sm:flex-row cursor-pointer"
            >
              <div className="p-5 flex flex-col justify-between gap-2">
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-teal-700 dark:text-teal-400">Accounts & Beds</span>
                  <h2 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50">
                    USD / ZiG Billing & Wards
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Issue invoices in USD or ZiG without silent currency mixing, process EcoCash receipts, and submit
                    CIMAS/PSMAS claims.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-800 dark:text-slate-200">
                  Open Wards & Billing <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          )}

          {persona.role === 'org_admin' && (
            <button
              type="button"
              onClick={() => onNavigate('facility_staff')}
              className="group text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] overflow-hidden hover:border-teal-500/60 transition-colors flex flex-col sm:flex-row cursor-pointer"
            >
              <div className="p-5 flex flex-col justify-between gap-2">
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-teal-700 dark:text-teal-400">Team Onboarding</span>
                  <h2 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50">
                    Register Staff & Send Login Links
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Add doctors, pharmacists, lab scientists, or billing officers to your hospital and request extra
                    co-handlers from the Platform Super Admin.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-800 dark:text-slate-200">
                  Open Staff & Handlers <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          )}
        </div>
      </section>

      {/* Role-Scoped Live Activity & Connected Facilities */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {persona.role === 'billing_officer' ? (
          <section className="lg:col-span-7 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">Recent Patient Invoices</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Separate USD and ZiG ledgers — clinical notes stay locked to clinicians
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('wards_billing')}
                className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Manage All Bills
              </button>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {state.invoices.slice(0, 4).map((inv) => (
                <div
                  key={inv.id}
                  className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">{inv.invoiceNumber}</div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{inv.patientName}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {inv.status} · {inv.claimStatus}
                    </p>
                  </div>
                  <div className="text-sm font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100 shrink-0">
                    {inv.currency} {inv.totalAmount.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section className="lg:col-span-7 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">Who Needs Attention Next</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Emergency and urgent patients appear at the top automatically
                </p>
              </div>
              {persona.role === 'clinician' && (
                <button
                  type="button"
                  onClick={() => onNavigate('triage')}
                  className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Full Waiting Room
                </button>
              )}
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {state.queue.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-medium text-slate-900 dark:text-slate-100 tabular-nums">
                        {item.ticketNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          item.priority.startsWith('Red')
                            ? 'font-semibold text-red-600 dark:text-red-400'
                            : item.priority.startsWith('Orange')
                              ? 'font-semibold text-amber-600 dark:text-amber-400'
                              : 'font-medium text-slate-600 dark:text-slate-300'
                        }
                      >
                        {item.priority}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      {item.patientName}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                      {persona.role === 'clinician' ? item.chiefComplaint : item.department}
                    </p>
                  </div>
                  {persona.role === 'clinician' && (
                    <button
                      type="button"
                      onClick={() => onNavigate('ehr')}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      See Patient Chart
                    </button>
                  )}
                </div>
              ))}

              {criticalLabs.map((lab) => (
                <div
                  key={lab.id}
                  className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-red-50/40 dark:bg-red-950/15"
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <div className="text-xs font-medium text-red-700 dark:text-red-400">
                        Urgent Lab Result · {lab.patientName}
                      </div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{lab.testName}</p>
                      <p className="text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300">
                        {lab.resultValue}
                      </p>
                    </div>
                  </div>
                  {(persona.role === 'clinician' ||
                    persona.role === 'lab_scientist' ||
                    persona.role === 'pharmacist') && (
                    <button
                      type="button"
                      onClick={() => onNavigate('pharmacy_lab')}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 hover:bg-red-100/70 dark:hover:bg-red-950/50 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Check Lab
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="lg:col-span-5 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">Connected Zimbabwe Clinics</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Hospitals and clinics verified on the national network
              </p>
            </div>
            {(persona.role === 'clinician' || persona.role === 'org_admin') && (
              <button
                type="button"
                onClick={() => onNavigate('interoperability')}
                className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Referrals
              </button>
            )}
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {state.organisations.slice(0, 4).map((org) => (
              <div key={org.id} className="px-5 py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{org.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {org.category} · {org.city}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap shrink-0 ${
                    org.status === 'Active'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-amber-700 dark:text-amber-400'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {org.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
