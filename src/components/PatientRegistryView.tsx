import React, { useMemo, useState } from 'react';
import {
  RiErrorWarningLine as AlertCircle,
  RiCheckLine as Check,
  RiGitMergeLine as GitMerge,
  RiAddLine as Plus,
  RiSearchLine as Search,
  RiShieldCheckLine as ShieldCheck,
  RiUserAddLine as UserPlus,
  RiCloseLine as X,
} from '@remixicon/react';
import { IdentityType, PatientRecord } from '../types/medflow';
import { SafeImage } from './SafeImage';

const CHIEDZA_AVATAR = '/src/assets/images/patient_avatar_chiedza_1797226540933.jpg';

interface PatientRegistryViewProps {
  patients: PatientRecord[];
  isOffline: boolean;
  onRegisterPatient: (patient: PatientRecord) => void;
  onMergeDuplicate: (primaryId: string, duplicateId: string) => void;
  onSeparateDuplicate: (patientId: string) => void;
  onToggleConsent: (patientId: string, field: 'consentInterFacility' | 'consentSmsReminders') => void;
  onOpenEhrForPatient: (patientId: string) => void;
}

const IDENTITY_TYPES: IdentityType[] = [
  'Zimbabwe National ID',
  'Foreign Passport',
  'Birth Notification (Newborn/Child)',
  'Temporary Emergency ID (Unknown)',
];

export const PatientRegistryView: React.FC<PatientRegistryViewProps> = ({
  patients,
  isOffline,
  onRegisterPatient,
  onMergeDuplicate,
  onSeparateDuplicate,
  onToggleConsent,
  onOpenEhrForPatient,
}) => {
  const [search, setSearch] = useState('');
  const [identityFilter, setIdentityFilter] = useState<'All' | IdentityType>('All');
  const [selectedPatientId, setSelectedPatientId] = useState<string>(patients[0]?.id ?? '');
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  // Registration form state
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('1994-06-15');
  const [sex, setSex] = useState<'Female' | 'Male' | 'Unspecified'>('Female');
  const [identityType, setIdentityType] = useState<IdentityType>('Zimbabwe National ID');
  const [identityNumber, setIdentityNumber] = useState('');
  const [phone, setPhone] = useState('+263 77 ');
  const [address, setAddress] = useState('');
  const [nextOfKin, setNextOfKin] = useState('');
  const [medicalAidProvider, setMedicalAidProvider] = useState('None / Cash');
  const [medicalAidNumber, setMedicalAidNumber] = useState('');
  const [allergyInput, setAllergyInput] = useState('');

  const filteredPatients = useMemo(() => {
    const q = search.trim().toLowerCase();
    return patients.filter((p) => {
      const matchesIdentity = identityFilter === 'All' || p.identityType === identityFilter;
      const matchesSearch =
        !q ||
        p.fullName.toLowerCase().includes(q) ||
        p.mrn.toLowerCase().includes(q) ||
        p.mpiId.toLowerCase().includes(q) ||
        p.identityNumber.toLowerCase().includes(q);
      return matchesIdentity && matchesSearch;
    });
  }, [patients, search, identityFilter]);

  const selectedPatient = patients.find((p) => p.id === selectedPatientId) ?? filteredPatients[0] ?? null;

  const duplicatePairs = useMemo(() => {
    return patients.filter((p) => p.duplicateCandidateWith && patients.some((x) => x.id === p.duplicateCandidateWith));
  }, [patients]);

  const handleSubmitRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    const isUnknown = identityType === 'Temporary Emergency ID (Unknown)';
    const cleanName = fullName.trim() || (isUnknown ? `Unknown Emergency Patient #${patients.length + 1}` : 'Unnamed Patient');
    const cleanIdNo =
      identityNumber.trim() ||
      (isUnknown
        ? `EMG-HAR-2026-${String(patients.length + 1).padStart(3, '0')}`
        : `ID-PENDING-${Math.floor(1000 + Math.random() * 9000)}`);

    const newPatient: PatientRecord = {
      id: `pat-${Date.now()}`,
      mrn: `PARI-26-${String(1520 + patients.length).padStart(5, '0')}`,
      mpiId: `MPI-ZW-${String(95500 + patients.length).padStart(7, '0')}`,
      fullName: cleanName,
      dateOfBirth: isUnknown ? 'Approximate / Unknown' : dob,
      sex,
      identityType,
      identityNumber: cleanIdNo,
      phone: phone.trim() || 'Not provided',
      address: address.trim() || 'Address pending verification',
      nextOfKin: nextOfKin.trim() || 'Not recorded',
      medicalAidProvider: medicalAidProvider === 'None / Cash' ? undefined : medicalAidProvider,
      medicalAidNumber: medicalAidNumber.trim() || undefined,
      bloodGroup: 'Pending Crossmatch',
      allergies: allergyInput.trim() ? allergyInput.split(',').map((s) => s.trim()) : ['None Recorded'],
      chronicProgrammes: [],
      consentInterFacility: !isUnknown,
      consentSmsReminders: !isUnknown,
      facilityId: 'org-pari',
      registeredAt: '2026-12-14',
    };

    onRegisterPatient(newPatient);
    setSelectedPatientId(newPatient.id);
    setShowRegisterModal(false);
    setFullName('');
    setIdentityNumber('');
    setAddress('');
    setNextOfKin('');
    setAllergyInput('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-display font-semibold text-slate-900 dark:text-slate-50">
            Patients Directory
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Look up any patient or add a new one — works with National IDs, Passports, Newborn records, or Emergency arrivals.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowRegisterModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          {isOffline ? 'Draft Offline Registration' : 'Register Patient'}
        </button>
      </div>

      {/* Duplicate Candidate Resolution Strip */}
      {duplicatePairs.length > 0 && (
        <div className="p-4 rounded-xl border border-amber-300 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/25 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <GitMerge className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Potential MPI Duplicate Detected for Review (Confidence 84%)
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Record <span className="font-mono font-medium">PARI-26-01495 (Tafadzwa Gumbo)</span> matches National ID
                & DOB with <span className="font-mono font-medium">MPILO-25-09210 (T. Gumbo)</span>. Never auto-merged without human verification.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSeparateDuplicate('pat-2')}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Keep Separate
            </button>
            <button
              type="button"
              onClick={() => onMergeDuplicate('pat-2', 'pat-6')}
              className="px-3 py-1.5 text-xs font-medium rounded-lg bg-amber-700 text-white hover:bg-amber-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Confirm Merge into Primary MPI
            </button>
          </div>
        </div>
      )}

      {/* Search & Identity Type Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Name, MRN, MPI ID, or National/Passport ID..."
            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
          />
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto">
          {(['All', ...IDENTITY_TYPES] as const).map((tab) => {
            const label =
              tab === 'All'
                ? 'All'
                : tab === 'Zimbabwe National ID'
                  ? 'National ID'
                  : tab === 'Foreign Passport'
                    ? 'Passport'
                    : tab === 'Birth Notification (Newborn/Child)'
                      ? 'Newborn'
                      : 'Emergency ID';
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setIdentityFilter(tab)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  identityFilter === tab
                    ? 'bg-white dark:bg-[#162238] text-slate-900 dark:text-slate-50 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Master-Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Patient Table */}
        <div className="lg:col-span-7 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[12px] font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4">Patient & MPI</th>
                  <th className="py-3 px-4">Identity Document</th>
                  <th className="py-3 px-4">Allergies / Flags</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                {filteredPatients.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="py-10 px-4 text-center text-slate-500 dark:text-slate-400">
                      No matching patients in registry. Adjust search or register a new patient.
                    </td>
                  </tr>
                ) : (
                  filteredPatients.map((patient) => {
                    const isSelected = selectedPatient?.id === patient.id;
                    return (
                      <tr
                        key={patient.id}
                        onClick={() => setSelectedPatientId(patient.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-teal-50/70 dark:bg-teal-950/30'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                        }`}
                      >
                        <td className="py-3.5 px-4">
                          <div className="font-medium text-slate-900 dark:text-slate-100">{patient.fullName}</div>
                          <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                            {patient.mrn} · {patient.sex} · DOB {patient.dateOfBirth}
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="text-xs text-slate-700 dark:text-slate-300">{patient.identityType}</div>
                          <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                            {patient.identityNumber}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-xs">
                          <span
                            className={
                              patient.allergies[0]?.includes('Anaphylaxis') || patient.allergies[0]?.includes('Unknown')
                                ? 'font-medium text-red-600 dark:text-red-400'
                                : 'text-slate-600 dark:text-slate-400'
                            }
                          >
                            {patient.allergies.join(', ')}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Patient Detail Card */}
        <div className="lg:col-span-5 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] p-5 space-y-5">
          {selectedPatient ? (
            <>
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-start gap-3">
                  {selectedPatient.id === 'pat-1' ? (
                    <SafeImage
                      src={CHIEDZA_AVATAR}
                      alt={selectedPatient.fullName}
                      className="w-12 h-12 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                      fallbackLabel="CM"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-display font-semibold flex items-center justify-center text-sm shrink-0">
                      {selectedPatient.fullName
                        .split(' ')
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join('')}
                    </div>
                  )}
                  <div>
                    <div className="text-xs font-mono tabular-nums text-teal-700 dark:text-teal-400">
                      {selectedPatient.mrn}
                    </div>
                    <h2 className="text-lg font-display font-semibold text-slate-900 dark:text-slate-50 mt-0.5">
                      {selectedPatient.fullName}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {selectedPatient.sex} · Born {selectedPatient.dateOfBirth} · Blood {selectedPatient.bloodGroup}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenEhrForPatient(selectedPatient.id)}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Medical Notes
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block">Identification</span>
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    {selectedPatient.identityType}
                  </span>
                  <span className="block font-mono tabular-nums text-slate-600 dark:text-slate-300 mt-0.5">
                    {selectedPatient.identityNumber}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block">Contact & Address</span>
                  <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                    {selectedPatient.phone}
                  </span>
                  <span className="block text-slate-600 dark:text-slate-300 mt-0.5">{selectedPatient.address}</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block">Next of Kin / Guardian</span>
                  <span className="text-slate-900 dark:text-slate-100">{selectedPatient.nextOfKin}</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block">Medical Aid Coverage</span>
                  <span className="text-slate-900 dark:text-slate-100">
                    {selectedPatient.medicalAidProvider
                      ? `${selectedPatient.medicalAidProvider} (${selectedPatient.medicalAidNumber})`
                      : 'Self-Pay / Public Schedule'}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  Allergies & Chronic Care Programmes
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  Allergies: <span className="font-medium">{selectedPatient.allergies.join(' · ')}</span>
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  Programmes:{' '}
                  <span className="font-medium">
                    {selectedPatient.chronicProgrammes.length > 0
                      ? selectedPatient.chronicProgrammes.join(' · ')
                      : 'None enrolled'}
                  </span>
                </p>
              </div>

              {/* Privacy & Consent Controls */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  Data Governance & Consent Preferences
                </div>
                <div className="space-y-2">
                  <label className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                    <span>Authorise Scoped Inter-Facility Referral Exchange</span>
                    <button
                      type="button"
                      onClick={() => onToggleConsent(selectedPatient.id, 'consentInterFacility')}
                      className={`px-2.5 py-1 rounded-md font-medium text-xs transition-colors cursor-pointer ${
                        selectedPatient.consentInterFacility
                          ? 'bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {selectedPatient.consentInterFacility ? 'Granted' : 'Restricted'}
                    </button>
                  </label>
                  <label className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                    <span>Non-Clinical SMS Appointment Reminders</span>
                    <button
                      type="button"
                      onClick={() => onToggleConsent(selectedPatient.id, 'consentSmsReminders')}
                      className={`px-2.5 py-1 rounded-md font-medium text-xs transition-colors cursor-pointer ${
                        selectedPatient.consentSmsReminders
                          ? 'bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {selectedPatient.consentSmsReminders ? 'Opted In' : 'Opted Out'}
                    </button>
                  </label>
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">Select a patient record to inspect details.</p>
          )}
        </div>
      </div>

      {/* Patient Registration Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-xl rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-lg font-display font-semibold text-slate-900 dark:text-slate-50">
                  {isOffline ? 'Create Offline Patient Registration Draft' : 'Register New Patient (MPI)'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Supports National ID, Passport, Birth Notification, or Unknown Emergency intake
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowRegisterModal(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close registration modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitRegistration} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Identity Document Type
                  </label>
                  <select
                    value={identityType}
                    onChange={(e) => setIdentityType(e.target.value as IdentityType)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  >
                    {IDENTITY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Document / Temporary Reference
                  </label>
                  <input
                    type="text"
                    value={identityNumber}
                    onChange={(e) => setIdentityNumber(e.target.value)}
                    placeholder={
                      identityType === 'Zimbabwe National ID'
                        ? 'e.g. 63-2041982-A-18'
                        : 'Auto-assigned if unknown emergency'
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Leave blank if Unknown Emergency arrival"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Sex</label>
                  <select
                    value={sex}
                    onChange={(e) => setSex(e.target.value as 'Female' | 'Male' | 'Unspecified')}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Unspecified">Unspecified</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Mobile Phone
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Medical Aid Provider
                  </label>
                  <select
                    value={medicalAidProvider}
                    onChange={(e) => setMedicalAidProvider(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  >
                    <option value="None / Cash">None / Cash / Public</option>
                    <option value="CIMAS">CIMAS</option>
                    <option value="PSMAS">PSMAS</option>
                    <option value="First Mutual Health">First Mutual Health</option>
                    <option value="Generation Health">Generation Health</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Membership No. (Optional)
                  </label>
                  <input
                    type="text"
                    value={medicalAidNumber}
                    onChange={(e) => setMedicalAidNumber(e.target.value)}
                    placeholder="e.g. CIM-440192"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Residential Address & Next of Kin
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Residential address"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                  <input
                    type="text"
                    value={nextOfKin}
                    onChange={(e) => setNextOfKin(e.target.value)}
                    placeholder="Next of kin name & phone"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Known Allergies (comma separated)
                </label>
                <input
                  type="text"
                  value={allergyInput}
                  onChange={(e) => setAllergyInput(e.target.value)}
                  placeholder="e.g. Penicillin, Latex"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowRegisterModal(false)}
                  className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 cursor-pointer"
                >
                  {isOffline ? <Plus className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
                  {isOffline ? 'Save to Encrypted Local Queue' : 'Save to Master Patient Index'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
