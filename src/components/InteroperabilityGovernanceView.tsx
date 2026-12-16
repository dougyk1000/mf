import React, { useState } from 'react';
import {
  RiArrowLeftRightLine as ArrowLeftRight,
  RiHospitalLine as Building,
  RiCheckboxCircleLine as CheckCircle2,
  RiCloudOffLine as CloudOff,
  RiFileCodeLine as FileCode2,
  RiRefreshLine as RefreshCw,
  RiShieldLine as Shield,
  RiSparklingLine as Sparkles,
  RiWifiLine as Wifi,
} from '@remixicon/react';
import {
  AuditLogEntry,
  OfflineSyncItem,
  Organisation,
  PatientRecord,
  ReferralRecord,
} from '../types/medflow';

interface InteroperabilityGovernanceViewProps {
  referrals: ReferralRecord[];
  organisations: Organisation[];
  auditLogs: AuditLogEntry[];
  offlineQueue: OfflineSyncItem[];
  patients: PatientRecord[];
  isOffline: boolean;
  onToggleOffline: () => void;
  onCreateReferral: (referral: ReferralRecord) => void;
  onUpdateReferralStatus: (id: string, status: ReferralRecord['status']) => void;
  onSyncOfflineQueue: () => void;
  onResolveOfflineConflict: (id: string, resolution: 'Keep Server Signed Record' | 'Convert to Addendum') => void;
}

export const InteroperabilityGovernanceView: React.FC<InteroperabilityGovernanceViewProps> = ({
  referrals,
  organisations,
  auditLogs,
  offlineQueue,
  patients,
  isOffline,
  onToggleOffline,
  onCreateReferral,
  onUpdateReferralStatus,
  onSyncOfflineQueue,
  onResolveOfflineConflict,
}) => {
  const [activeTab, setActiveTab] = useState<'referrals' | 'governance' | 'offline' | 'tenants'>('referrals');
  const [selectedReferralId, setSelectedReferralId] = useState<string>(referrals[0]?.id ?? '');
  const [showNewReferral, setShowNewReferral] = useState(false);

  const [refPatientId, setRefPatientId] = useState(patients[0]?.id ?? '');
  const [toFacility, setToFacility] = useState('Mpilo Central Hospital · Bulawayo');
  const [specialty, setSpecialty] = useState('Cardiology & Acute Medicine');
  const [priority, setPriority] = useState<ReferralRecord['priority']>('Urgent Specialist');
  const [summary, setSummary] = useState('');

  const selectedReferral = referrals.find((r) => r.id === selectedReferralId) ?? referrals[0];
  const selectedPatient = patients.find((p) => p.id === selectedReferral?.patientId);

  const handleReferralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = patients.find((x) => x.id === refPatientId);
    if (!p) return;
    const newRef: ReferralRecord = {
      id: `ref-${Date.now()}`,
      patientId: p.id,
      patientName: p.fullName,
      mrn: p.mrn,
      fromFacility: 'Parirenyatwa Group of Hospitals',
      toFacility,
      specialty,
      priority,
      clinicalSummary: summary.trim() || 'Scoped referral summary attached via HL7 FHIR R4 Bundle.',
      status: 'Pending Acknowledgement',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      consentVerified: p.consentInterFacility,
      fhirBundleId: `FHIR-R4-ZW-${Math.floor(88500 + Math.random() * 1400)}`,
    };
    onCreateReferral(newRef);
    setSelectedReferralId(newRef.id);
    setSummary('');
    setShowNewReferral(false);
  };

  const fhirPreview = selectedReferral
    ? JSON.stringify(
        {
          resourceType: 'Bundle',
          id: selectedReferral.fhirBundleId,
          type: 'message',
          meta: {
            profile: ['http://health.gov.zw/fhir/StructureDefinition/zw-referral-bundle'],
            tenantIsolation: 'scoped-export-only',
          },
          entry: [
            {
              resource: {
                resourceType: 'Patient',
                identifier: [{ system: 'urn:medflow-zw:mpi', value: selectedPatient?.mpiId ?? selectedReferral.mrn }],
                name: [{ text: selectedReferral.patientName }],
              },
            },
            {
              resource: {
                resourceType: 'ServiceRequest',
                status: 'active',
                intent: 'order',
                priority: selectedReferral.priority === 'Emergency Transfer' ? 'stat' : 'urgent',
                category: [{ text: selectedReferral.specialty }],
                requester: { display: selectedReferral.fromFacility },
                performer: [{ display: selectedReferral.toFacility }],
                note: [{ text: selectedReferral.clinicalSummary }],
              },
            },
            {
              resource: {
                resourceType: 'Consent',
                status: selectedReferral.consentVerified ? 'active' : 'inactive',
                scope: { text: 'Inter-facility referral scoped clinical summary' },
              },
            },
          ],
        },
        null,
        2
      )
    : '';

  return (
    <div className="space-y-6">
      {/* Header & Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-display font-semibold text-slate-900 dark:text-slate-50">
            Referrals, Offline Sync & Security Log
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Send patient summaries safely to other hospitals, sync offline drafts, and review who accessed records.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {(
            [
              { id: 'referrals', label: 'Hospital Referrals' },
              { id: 'offline', label: `Offline Drafts (${offlineQueue.filter((o) => o.status !== 'Synced').length})` },
              { id: 'governance', label: 'Activity & Security Log' },
              { id: 'tenants', label: 'Partner Directory' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-[#162238] text-slate-900 dark:text-slate-50'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'referrals' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Cross-tenant referrals transmit only explicitly authorised clinical summaries — receiving facilities never
              gain unrestricted access to the sending database.
            </p>
            <button
              type="button"
              onClick={() => setShowNewReferral((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              Create Scoped Referral
            </button>
          </div>

          {showNewReferral && (
            <form
              onSubmit={handleReferralSubmit}
              className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
            >
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Patient</label>
                <select
                  value={refPatientId}
                  onChange={(e) => setRefPatientId(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                >
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.fullName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Receiving Facility
                </label>
                <input
                  type="text"
                  value={toFacility}
                  onChange={(e) => setToFacility(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Specialty</label>
                <input
                  type="text"
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as ReferralRecord['priority'])}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                >
                  <option value="Emergency Transfer">Emergency Transfer</option>
                  <option value="Urgent Specialist">Urgent Specialist</option>
                  <option value="Routine">Routine</option>
                </select>
              </div>
              <div className="sm:col-span-3">
                <input
                  type="text"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Clinical summary & reason for inter-facility transfer"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 cursor-pointer"
              >
                Generate FHIR Referral
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] divide-y divide-slate-200 dark:divide-slate-800">
              {referrals.map((ref) => (
                <div
                  key={ref.id}
                  onClick={() => setSelectedReferralId(ref.id)}
                  className={`p-5 cursor-pointer transition-colors space-y-2 ${
                    selectedReferral?.id === ref.id
                      ? 'bg-teal-50/70 dark:bg-teal-950/30'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-teal-700 dark:text-teal-400">{ref.fhirBundleId}</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">{ref.status}</span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {ref.patientName} → {ref.toFacility}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {ref.specialty} · {ref.priority} · Consent {ref.consentVerified ? 'Verified' : 'Pending'}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{ref.clinicalSummary}</p>
                  {ref.status === 'Pending Acknowledgement' && (
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onUpdateReferralStatus(ref.id, 'Accepted');
                        }}
                        className="px-3 py-1 text-xs font-medium rounded-md bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
                      >
                        Acknowledge & Accept Referral
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="lg:col-span-6 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
                  <FileCode2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  HL7 FHIR R4 Scoped Exchange Payload
                </span>
                <span className="font-mono text-[11px] text-slate-500">application/fhir+json</span>
              </div>
              <pre className="p-4 text-[11px] font-mono leading-relaxed text-slate-700 dark:text-slate-300 overflow-x-auto max-h-[420px]">
                {fhirPreview}
              </pre>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'offline' && (
        <div className="space-y-5">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              {isOffline ? (
                <CloudOff className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              ) : (
                <Wifi className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
              )}
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                  {isOffline
                    ? 'Device Currently Offline — Encrypted Local Draft Store Active'
                    : 'Online Connectivity Restored — Idempotent Sync Available'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Signed clinical notes on the server are never silently overwritten by older offline drafts. Conflicts
                  are flagged for clinician resolution.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onToggleOffline}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {isOffline ? 'Reconnect Network' : 'Simulate Offline Mode'}
              </button>
              <button
                type="button"
                disabled={isOffline}
                onClick={onSyncOfflineQueue}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 disabled:opacity-40 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Run Idempotent Sync
              </button>
            </div>
          </div>

          <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] divide-y divide-slate-200 dark:divide-slate-800">
            {offlineQueue.map((item) => (
              <div key={item.id} className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono">{item.deviceId}</span>
                    <span>·</span>
                    <span>{item.entityType}</span>
                    <span>·</span>
                    <span className="font-mono tabular-nums">{item.createdAt}</span>
                    <span>·</span>
                    <span
                      className={`font-semibold ${
                        item.status === 'Synced'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : item.status === 'Conflict Flagged'
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.summary}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.payloadPreview}</p>
                  {item.conflictNote && (
                    <p className="text-xs font-medium text-red-600 dark:text-red-400 pt-1">{item.conflictNote}</p>
                  )}
                </div>

                {item.status === 'Conflict Flagged' && (
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onResolveOfflineConflict(item.id, 'Keep Server Signed Record')}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      Discard Offline Draft
                    </button>
                    <button
                      type="button"
                      onClick={() => onResolveOfflineConflict(item.id, 'Convert to Addendum')}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
                    >
                      Convert to Clinical Addendum
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'governance' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] flex items-start gap-3">
            <Shield className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong className="text-slate-900 dark:text-slate-100">
                PostgreSQL Row-Level Security (RLS) & Zimbabwe Compliance Architecture:
              </strong>{' '}
              Tenant isolation is enforced at the database layer via transaction-scoped tenant claims, composite foreign
              keys, and zero-PII audit logs aligned with the Cyber and Data Protection Act [Chapter 12:07].
            </div>
          </div>

          <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[12px] font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-4">Timestamp</th>
                    <th className="py-3 px-4">Actor & Role</th>
                    <th className="py-3 px-4">Audited Action</th>
                    <th className="py-3 px-4">Outcome</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                  {auditLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="py-3 px-4 font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {log.timestamp}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-slate-900 dark:text-slate-100">{log.actor}</div>
                        <div className="text-slate-500 dark:text-slate-400">
                          {log.role} · {log.facility}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-mono text-slate-800 dark:text-slate-200">{log.action}</div>
                        <div className="text-slate-500 dark:text-slate-400">{log.target}</div>
                        {log.justification && (
                          <div className="text-red-600 dark:text-red-400 mt-0.5">
                            Justification: {log.justification}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`font-semibold ${
                            log.outcome === 'Break-Glass Override'
                              ? 'text-red-600 dark:text-red-400'
                              : log.outcome === 'Flagged'
                                ? 'text-amber-700 dark:text-amber-400'
                                : 'text-emerald-700 dark:text-emerald-400'
                          }`}
                        >
                          {log.outcome}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'tenants' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">Verified Exchange Directory:</strong> Only active,
              verified facilities can receive HL7 FHIR referrals. New institution approvals and suspensions are managed
              exclusively inside the Platform Super Admin Console.
            </div>
          </div>

          <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[12px] font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-4">Institution & Licence</th>
                    <th className="py-3 px-4">Category & Province</th>
                    <th className="py-3 px-4 text-right">Exchange Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                  {organisations.map((org) => (
                    <tr key={org.id}>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                          <Building className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                          {org.name}
                        </div>
                        <div className="font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                          {org.registrationNumber} · {org.facilitiesCount} facilities
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                        <div>{org.category}</div>
                        <div className="text-slate-500 dark:text-slate-400">
                          {org.city}, {org.province}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span
                          className={`font-semibold ${
                            org.status === 'Active'
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-amber-700 dark:text-amber-400'
                          }`}
                        >
                          {org.status === 'Active' && <CheckCircle2 className="w-3.5 h-3.5 inline mr-1" />}
                          {org.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
