import React, { useEffect, useState } from 'react';
import {
  RiAddLine,
  RiBuilding2Line,
  RiCheckboxCircleLine,
  RiCloseCircleLine,
  RiDownloadLine,
  RiErrorWarningLine,
  RiExternalLinkLine,
  RiFileCopyLine,
  RiLinksLine,
  RiMailLine,
  RiMegaphoneLine,
  RiPulseLine,
  RiShieldCheckLine,
  RiShieldLine,
  RiUserAddLine,
  RiUserFollowLine,
} from '@remixicon/react';
import {
  AuditLogEntry,
  InvitationRecord,
  NavSection,
  Organisation,
  PlatformAnnouncement,
  RegisteredAccount,
  UserRole,
} from '../types/medflow';
import { SeoConsolePanel } from './SeoConsolePanel';

interface AdminHealthReport {
  ok: boolean;
  adminUser: string;
  uptimeSeconds: number;
  nodeVersion: string;
  environment: string;
  memoryRssMb: number;
  mailTransport: { configured: boolean; provider: 'resend' | 'smtp' | 'none' };
  searchVerification: { google: boolean; bing: boolean };
  rateLimiterActiveBuckets: number;
  recentAdminLoginFailures: { timestamp: string; username: string; ip: string }[];
}

interface SuperAdminConsoleViewProps {
  activeSubSection:
    | 'super_admin_overview'
    | 'super_admin_orgs'
    | 'super_admin_staff'
    | 'super_admin_health'
    | 'super_admin_comms'
    | 'super_admin_security'
    | 'super_admin_seo';
  adminBearerToken: string | null;
  organisations: Organisation[];
  accounts: RegisteredAccount[];
  invitations: InvitationRecord[];
  auditLogs: AuditLogEntry[];
  announcements: PlatformAnnouncement[];
  maintenanceMode: boolean;
  registrationsPaused: boolean;
  onNavigate: (section: NavSection) => void;
  onSuperAdminRegisterHospital: (payload: {
    name: string;
    category: Organisation['category'];
    city: string;
    province: string;
    registrationNumber: string;
    handlerName: string;
    handlerEmail: string;
  }) => { ok: boolean; message: string; token?: string };
  onSuperAdminAddHandler: (payload: {
    organisationId: string;
    fullName: string;
    email: string;
    title: string;
  }) => { ok: boolean; message: string; token?: string };
  onSuperAdminApproveCoHandler: (inviteId: string, approve: boolean) => void;
  onSuperAdminInviteStaff: (payload: {
    organisationId: string;
    fullName: string;
    email: string;
    role: Exclude<UserRole, 'patient' | 'super_admin' | 'org_admin'>;
    registrationNo: string;
    department: string;
  }) => { ok: boolean; message: string; token?: string };
  onUpdateOrganisationStatus: (orgId: string, status: Organisation['status']) => void;
  onUpdateAccountStatus: (accountId: string, status: RegisteredAccount['status']) => void;
  onRevokeInvitation: (inviteId: string) => void;
  onResendInviteEmail: (inviteId: string) => void;
  onOpenLoginLinkForTesting: (token: string) => void;
  onCreateAnnouncement: (payload: {
    title: string;
    message: string;
    category: PlatformAnnouncement['category'];
  }) => void;
  onToggleAnnouncement: (id: string) => void;
  onToggleMaintenanceMode: () => void;
  onToggleRegistrationsPaused: () => void;
  onForceRevokeNonAdminSessions: () => void;
}

export const SuperAdminConsoleView: React.FC<SuperAdminConsoleViewProps> = ({
  activeSubSection,
  adminBearerToken,
  organisations,
  accounts,
  invitations,
  auditLogs,
  announcements,
  maintenanceMode,
  registrationsPaused,
  onNavigate,
  onSuperAdminRegisterHospital,
  onSuperAdminAddHandler,
  onSuperAdminApproveCoHandler,
  onSuperAdminInviteStaff,
  onUpdateOrganisationStatus,
  onUpdateAccountStatus,
  onRevokeInvitation,
  onResendInviteEmail,
  onOpenLoginLinkForTesting,
  onCreateAnnouncement,
  onToggleAnnouncement,
  onToggleMaintenanceMode,
  onToggleRegistrationsPaused,
  onForceRevokeNonAdminSessions,
}) => {
  const activeOrgs = organisations.filter((o) => o.status === 'Active');
  const pendingCoHandlerInvites = invitations.filter((i) => i.status === 'Pending Super Admin Approval');
  const sentInvites = invitations.filter((i) => i.status === 'Sent');
  const monthlyMrrUsd = activeOrgs.reduce((acc, o) => acc + o.monthlyFeeUsd, 0);
  const activeSuperAdminsCount = accounts.filter((a) => a.role === 'super_admin' && a.status === 'Active').length;

  // Register Hospital Form State
  const [showRegisterHospital, setShowRegisterHospital] = useState(false);
  const [hospName, setHospName] = useState('');
  const [hospCategory, setHospCategory] = useState<Organisation['category']>('Private Hospital');
  const [hospCity, setHospCity] = useState('Harare');
  const [hospProvince, setHospProvince] = useState('Harare Metropolitan');
  const [hospRegNo, setHospRegNo] = useState('');
  const [primaryHandlerName, setPrimaryHandlerName] = useState('');
  const [primaryHandlerEmail, setPrimaryHandlerEmail] = useState('');

  // Add Extra Handler to Existing Hospital State
  const [addHandlerOrgId, setAddHandlerOrgId] = useState<string | null>(null);
  const [extraHandlerName, setExtraHandlerName] = useState('');
  const [extraHandlerEmail, setExtraHandlerEmail] = useState('');
  const [extraHandlerTitle, setExtraHandlerTitle] = useState('Co-Handler / Operations Director');

  // Assist Hospital with Staff Registration State
  const [staffOrgId, setStaffOrgId] = useState(activeOrgs[0]?.id ?? organisations[0]?.id ?? 'org-pari');
  const [staffName, setStaffName] = useState('');
  const [staffEmail, setStaffEmail] = useState('');
  const [staffRole, setStaffRole] = useState<Exclude<UserRole, 'patient' | 'super_admin' | 'org_admin'>>('clinician');
  const [staffLicence, setStaffLicence] = useState('');
  const [staffDept, setStaffDept] = useState('General Care');

  // Announcements state
  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');
  const [annCategory, setAnnCategory] = useState<PlatformAnnouncement['category']>('Important Update');

  // Live Health & Diagnostics State
  const [healthReport, setHealthReport] = useState<AdminHealthReport | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);
  const [healthLoading, setHealthLoading] = useState(false);

  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string; token?: string } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const loadHealthDiagnostics = async () => {
    if (!adminBearerToken) {
      setHealthReport(null);
      setHealthError(
        'Sign in through /admin/login with your Central Admin passphrase to stream live server diagnostics.'
      );
      return;
    }
    setHealthLoading(true);
    setHealthError(null);
    try {
      const res = await fetch('/api/admin/health', {
        headers: {
          Authorization: `Bearer ${adminBearerToken}`,
        },
      });
      if (!res.ok) {
        const errData = (await res.json().catch(() => ({}))) as { error?: string };
        setHealthError(errData.error || 'Could not load server health report.');
        setHealthReport(null);
      } else {
        const data = (await res.json()) as AdminHealthReport;
        setHealthReport(data);
      }
    } catch {
      setHealthError('Network error while checking server diagnostics.');
    } finally {
      setHealthLoading(false);
    }
  };

  useEffect(() => {
    if (activeSubSection === 'super_admin_health') {
      void loadHealthDiagnostics();
    }
  }, [activeSubSection, adminBearerToken]);

  const downloadRedactedDiagnostics = () => {
    const payload = {
      generatedAt: new Date().toISOString(),
      platform: 'MedFlow ZW Central Administration',
      owner: 'Douglas Kowo',
      maintenanceMode,
      registrationsPaused,
      tenantSummary: {
        totalOrganisations: organisations.length,
        activeOrganisations: activeOrgs.length,
        totalAccounts: accounts.length,
        pendingApprovals: pendingCoHandlerInvites.length,
        auditEntries: auditLogs.length,
      },
      serverDiagnostics: healthReport
        ? {
            uptimeSeconds: healthReport.uptimeSeconds,
            nodeVersion: healthReport.nodeVersion,
            environment: healthReport.environment,
            memoryRssMb: healthReport.memoryRssMb,
            mailProvider: healthReport.mailTransport.provider,
            searchVerification: healthReport.searchVerification,
            rateLimiterActiveBuckets: healthReport.rateLimiterActiveBuckets,
            recentFailedAdminAttempts: healthReport.recentAdminLoginFailures.length,
          }
        : 'Unavailable without server Bearer session',
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `medflow-zw-diagnostics-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleRegisterHospitalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onSuperAdminRegisterHospital({
      name: hospName,
      category: hospCategory,
      city: hospCity,
      province: hospProvince,
      registrationNumber: hospRegNo,
      handlerName: primaryHandlerName,
      handlerEmail: primaryHandlerEmail,
    });
    if (res.ok) {
      setFeedback({ type: 'ok', text: res.message, token: res.token });
      setHospName('');
      setHospRegNo('');
      setPrimaryHandlerName('');
      setPrimaryHandlerEmail('');
      setShowRegisterHospital(false);
    } else {
      setFeedback({ type: 'err', text: res.message });
    }
  };

  const handleAddExtraHandlerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addHandlerOrgId) return;
    const res = onSuperAdminAddHandler({
      organisationId: addHandlerOrgId,
      fullName: extraHandlerName,
      email: extraHandlerEmail,
      title: extraHandlerTitle,
    });
    if (res.ok) {
      setFeedback({ type: 'ok', text: res.message, token: res.token });
      setExtraHandlerName('');
      setExtraHandlerEmail('');
      setAddHandlerOrgId(null);
    } else {
      setFeedback({ type: 'err', text: res.message });
    }
  };

  const handleAssistStaffSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onSuperAdminInviteStaff({
      organisationId: staffOrgId,
      fullName: staffName,
      email: staffEmail,
      role: staffRole,
      registrationNo: staffLicence,
      department: staffDept,
    });
    if (res.ok) {
      setFeedback({ type: 'ok', text: res.message, token: res.token });
      setStaffName('');
      setStaffEmail('');
      setStaffLicence('');
    } else {
      setFeedback({ type: 'err', text: res.message });
    }
  };

  const handlePublishAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annMessage.trim()) return;
    onCreateAnnouncement({
      title: annTitle.trim(),
      message: annMessage.trim(),
      category: annCategory,
    });
    setAnnTitle('');
    setAnnMessage('');
    setFeedback({ type: 'ok', text: 'Platform announcement published to active portal headers.' });
  };

  const copyLink = (invite: InvitationRecord) => {
    const url = `${window.location.origin}/?invite=${encodeURIComponent(invite.token)}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedId(invite.id);
    setTimeout(() => setCopiedId((curr) => (curr === invite.id ? null : curr)), 2000);
  };

  const buildMailtoHref = (invite: InvitationRecord) => {
    const loginUrl = `${window.location.origin}/?invite=${encodeURIComponent(invite.token)}`;
    const subject = encodeURIComponent(`MedFlow ZW Login Link — ${invite.roleTitle} at ${invite.organisationName}`);
    const body = encodeURIComponent(
      `Hello ${invite.recipientName},\n\nYou have been granted ${invite.kind} access to ${invite.organisationName} as ${invite.roleTitle}.\n\nOpen your personal login link to set your password and enter:\n${loginUrl}\n\nToken: ${invite.token}`
    );
    return `mailto:${encodeURIComponent(invite.email)}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-5 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-teal-700 dark:text-teal-400">
            MedFlow ZW Central Administration Control Centre
          </div>
          <h1 className="text-2xl font-display font-semibold text-slate-900 dark:text-slate-50 mt-0.5">
            {activeSubSection === 'super_admin_overview' && 'Central Control Centre Overview'}
            {activeSubSection === 'super_admin_orgs' && 'Register Hospitals & Assign Handlers'}
            {activeSubSection === 'super_admin_staff' && 'Co-Handler Approvals & Staff Login Links'}
            {activeSubSection === 'super_admin_health' && 'System Health & Diagnostics'}
            {activeSubSection === 'super_admin_comms' && 'Announcements & Emergency Switches'}
            {activeSubSection === 'super_admin_security' && 'Security Audit & Account Governance'}
            {activeSubSection === 'super_admin_seo' && 'SEO, Social Cards & Google Search Console'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Register hospitals and clinics, dispatch private handler login links, monitor system health, publish
            emergency notices, and audit platform security.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0">
          {(
            [
              { id: 'super_admin_overview', label: 'Overview' },
              { id: 'super_admin_orgs', label: `Hospitals (${organisations.length})` },
              {
                id: 'super_admin_staff',
                label: `Links (${pendingCoHandlerInvites.length + sentInvites.length})`,
              },
              { id: 'super_admin_health', label: 'Health' },
              { id: 'super_admin_comms', label: 'Controls' },
              { id: 'super_admin_security', label: 'Security' },
              { id: 'super_admin_seo', label: 'SEO' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSubSection === tab.id
                  ? 'bg-white dark:bg-[#162238] text-slate-900 dark:text-slate-50'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Privacy Firewall Reminder */}
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] flex items-start gap-3">
        <RiShieldCheckLine className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <strong className="text-slate-900 dark:text-slate-100">Clinical Privacy Boundary Active:</strong> Central
          Administration registers hospitals/clinics, assigns handlers, and oversees infrastructure health — patient
          charts, diagnoses, and prescriptions remain strictly isolated to treating facility clinicians.
        </p>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            feedback.type === 'ok'
              ? 'border-emerald-300 dark:border-emerald-900/70 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
              : 'border-red-300 dark:border-red-900/70 bg-red-50/70 dark:bg-red-950/30 text-red-700 dark:text-red-300'
          }`}
        >
          <span>{feedback.text}</span>
          {feedback.token && (
            <button
              type="button"
              onClick={() => onOpenLoginLinkForTesting(feedback.token!)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RiExternalLinkLine className="w-3.5 h-3.5" aria-hidden="true" />
              Test Opening Sent Login Link
            </button>
          )}
        </div>
      )}

      {activeSubSection === 'super_admin_overview' && (
        <div className="space-y-6">
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
            <div className="p-5 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Registered Hospitals &amp; Clinics</span>
                <RiBuilding2Line className="w-4 h-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              </div>
              <div className="text-2xl font-display font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                {activeOrgs.length} Active
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {organisations.length} total institutions onboarded
              </p>
            </div>

            <div className="p-5 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Co-Handler Approval Queue</span>
                <RiUserFollowLine className="w-4 h-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              </div>
              <div className="text-2xl font-display font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                {pendingCoHandlerInvites.length} Pending
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Extra handlers require your sign-off
              </p>
            </div>

            <div className="p-5 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Active Sent Login Links</span>
                <RiLinksLine className="w-4 h-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              </div>
              <div className="text-2xl font-display font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                {sentInvites.length} Waiting
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Platform MRR: USD {monthlyMrrUsd.toLocaleString()}/mo
              </p>
            </div>

            <div className="p-5 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Security &amp; Audit Events</span>
                <RiShieldLine className="w-4 h-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              </div>
              <div className="text-2xl font-display font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                {auditLogs.length} Logged
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {auditLogs.filter((l) => l.outcome === 'Break-Glass Override').length} emergency overrides
              </p>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                    Additional Handler Approval Requests
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Hospitals requesting more than one handler need your approval
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('super_admin_staff')}
                  className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                >
                  Open Queue
                </button>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {pendingCoHandlerInvites.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                    No pending additional handler requests.
                  </div>
                ) : (
                  pendingCoHandlerInvites.map((inv) => (
                    <div key={inv.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          {inv.recipientName} -&gt; {inv.organisationName}
                        </div>
                        <div className="text-slate-500 dark:text-slate-400">
                          {inv.roleTitle} · Requested by {inv.invitedByName} · {inv.email}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onSuperAdminApproveCoHandler(inv.id, true)}
                          className="px-3 py-1.5 rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 font-medium cursor-pointer"
                        >
                          Approve &amp; Send Link
                        </button>
                        <button
                          type="button"
                          onClick={() => onSuperAdminApproveCoHandler(inv.id, false)}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>

            <section className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                    Registered Hospitals &amp; Clinics
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Only Central Administration can register institutions or add handlers
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowRegisterHospital(true);
                    onNavigate('super_admin_orgs');
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
                >
                  <RiAddLine className="w-3.5 h-3.5" aria-hidden="true" />
                  Register Hospital
                </button>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {organisations.slice(0, 4).map((org) => {
                  const handlerCount = accounts.filter(
                    (a) => a.organisationId === org.id && a.role === 'org_admin' && a.status !== 'Suspended'
                  ).length;
                  return (
                    <div key={org.id} className="p-4 flex items-center justify-between gap-3 text-xs">
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-slate-100">{org.name}</div>
                        <div className="text-slate-500 dark:text-slate-400">
                          {org.category} · {org.city} · {handlerCount} handler(s)
                        </div>
                      </div>
                      <span
                        className={`font-medium ${
                          org.status === 'Active'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {org.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      )}

      {activeSubSection === 'super_admin_orgs' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              When you register a hospital or clinic, the login link is sent directly to the designated handler&apos;s
              email. Adding extra handlers to the same hospital also requires your action or approval.
            </p>
            <button
              type="button"
              onClick={() => setShowRegisterHospital((v) => !v)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RiAddLine className="w-3.5 h-3.5" aria-hidden="true" />
              {showRegisterHospital ? 'Close Form' : 'Register New Hospital / Clinic'}
            </button>
          </div>

          {showRegisterHospital && (
            <form
              onSubmit={handleRegisterHospitalSubmit}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-6 space-y-4"
            >
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                Register Hospital / Clinic &amp; Send Primary Handler Login Link
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Hospital / Clinic Name
                  </label>
                  <input
                    type="text"
                    required
                    value={hospName}
                    onChange={(e) => setHospName(e.target.value)}
                    placeholder="e.g. Chitungwiza Central Hospital"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Category</label>
                  <select
                    value={hospCategory}
                    onChange={(e) => setHospCategory(e.target.value as Organisation['category'])}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  >
                    <option value="Private Hospital">Private Hospital</option>
                    <option value="Public Hospital">Public Hospital</option>
                    <option value="Rural Health Centre">Rural Health Centre</option>
                    <option value="Diagnostic Centre">Diagnostic Centre</option>
                    <option value="Pharmacy Network">Pharmacy Network</option>
                    <option value="Specialist Practice">Specialist Practice</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    HPA / MoHCC Reg. No.
                  </label>
                  <input
                    type="text"
                    required
                    value={hospRegNo}
                    onChange={(e) => setHospRegNo(e.target.value)}
                    placeholder="e.g. MOHCC-2026-119"
                    className="w-full px-3 py-2 font-mono text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5 items-end">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={hospCity}
                    onChange={(e) => setHospCity(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Province</label>
                  <input
                    type="text"
                    required
                    value={hospProvince}
                    onChange={(e) => setHospProvince(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Designated Handler Name
                  </label>
                  <input
                    type="text"
                    required
                    value={primaryHandlerName}
                    onChange={(e) => setPrimaryHandlerName(e.target.value)}
                    placeholder="Person meant to handle it"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Handler Email (Receives Login Link)
                  </label>
                  <input
                    type="email"
                    required
                    value={primaryHandlerEmail}
                    onChange={(e) => setPrimaryHandlerEmail(e.target.value)}
                    placeholder="handler@hospital.zw"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
                >
                  <RiMailLine className="w-4 h-4" aria-hidden="true" />
                  Register Hospital &amp; Email Handler Login Link
                </button>
              </div>
            </form>
          )}

          {addHandlerOrgId && (
            <form
              onSubmit={handleAddExtraHandlerSubmit}
              className="rounded-xl border border-teal-300 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/20 p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                  Add Additional Handler to{' '}
                  {organisations.find((o) => o.id === addHandlerOrgId)?.name}
                </h3>
                <button
                  type="button"
                  onClick={() => setAddHandlerOrgId(null)}
                  className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Handler Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={extraHandlerName}
                    onChange={(e) => setExtraHandlerName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Handler Email
                  </label>
                  <input
                    type="email"
                    required
                    value={extraHandlerEmail}
                    onChange={(e) => setExtraHandlerEmail(e.target.value)}
                    placeholder="cohandler@hospital.zw"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Role Title
                  </label>
                  <input
                    type="text"
                    required
                    value={extraHandlerTitle}
                    onChange={(e) => setExtraHandlerTitle(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
                >
                  Approve &amp; Send Login Link
                </button>
              </div>
            </form>
          )}

          <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[12px] font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-4">Hospital / Clinic &amp; Licence</th>
                    <th className="py-3 px-4">Designated Handlers</th>
                    <th className="py-3 px-4">Plan</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                  {organisations.map((org) => {
                    const orgHandlers = accounts.filter(
                      (a) => a.organisationId === org.id && a.role === 'org_admin'
                    );
                    return (
                      <tr key={org.id}>
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-900 dark:text-slate-100">{org.name}</div>
                          <div className="font-mono text-slate-500 dark:text-slate-400">
                            {org.registrationNumber} · {org.city}, {org.province}
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          {orgHandlers.length === 0 ? (
                            <span className="text-slate-400">No handler assigned yet</span>
                          ) : (
                            <div className="space-y-1">
                              {orgHandlers.map((h) => (
                                <div key={h.id} className="flex items-center gap-2">
                                  <span className="font-medium text-slate-800 dark:text-slate-200">
                                    {h.fullName}
                                  </span>
                                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                                    ({h.status})
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-4 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                          <div>{org.subscriptionPlan}</div>
                          <div className="text-slate-500 dark:text-slate-400">USD {org.monthlyFeeUsd}/mo</div>
                        </td>
                        <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setAddHandlerOrgId(org.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-teal-300 dark:border-teal-800 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40 font-medium cursor-pointer"
                          >
                            <RiUserAddLine className="w-3.5 h-3.5" aria-hidden="true" />
                            Add Handler
                          </button>
                          {org.status !== 'Active' ? (
                            <button
                              type="button"
                              onClick={() => onUpdateOrganisationStatus(org.id, 'Active')}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 font-medium cursor-pointer"
                            >
                              <RiCheckboxCircleLine className="w-3.5 h-3.5" aria-hidden="true" />
                              Activate
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onUpdateOrganisationStatus(org.id, 'Suspended')}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                            >
                              <RiCloseCircleLine className="w-3.5 h-3.5" aria-hidden="true" />
                              Suspend
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeSubSection === 'super_admin_staff' && (
        <div className="space-y-6">
          {/* Co-Handler Requests Awaiting Super Admin Approval */}
          <section className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                Additional Hospital Handler Requests ({pendingCoHandlerInvites.length})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Approving adds the handler to the same hospital and emails them a login link.
              </p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {pendingCoHandlerInvites.length === 0 ? (
                <div className="p-5 text-xs text-slate-500 dark:text-slate-400">
                  No pending additional handler requests.
                </div>
              ) : (
                pendingCoHandlerInvites.map((inv) => (
                  <div
                    key={inv.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">
                        {inv.recipientName} ({inv.roleTitle}) -&gt; {inv.organisationName}
                      </div>
                      <div className="text-slate-500 dark:text-slate-400">
                        Email: <span className="font-mono">{inv.email}</span> · Requested by {inv.invitedByName} on{' '}
                        {inv.sentAt}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSuperAdminApproveCoHandler(inv.id, true)}
                        className="px-3 py-1.5 rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 font-medium cursor-pointer"
                      >
                        Approve &amp; Send Login Link
                      </button>
                      <button
                        type="button"
                        onClick={() => onSuperAdminApproveCoHandler(inv.id, false)}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Assist Hospital With Staff Registration */}
          <form
            onSubmit={handleAssistStaffSubmit}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-6 space-y-4"
          >
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                Assist a Hospital With Staff Registration
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Hospitals can register their own staff inside their workspace, or you can register and email a staff
                login link on their behalf here.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Hospital / Clinic
                </label>
                <select
                  value={staffOrgId}
                  onChange={(e) => setStaffOrgId(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                >
                  {activeOrgs.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name} ({o.city})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Staff Full Name
                </label>
                <input
                  type="text"
                  required
                  value={staffName}
                  onChange={(e) => setStaffName(e.target.value)}
                  placeholder="e.g. Dr. Kudakwashe Mupfumi"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Staff Email (Receives Login Link)
                </label>
                <input
                  type="email"
                  required
                  value={staffEmail}
                  onChange={(e) => setStaffEmail(e.target.value)}
                  placeholder="staff@hospital.zw"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5 items-end">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Role</label>
                <select
                  value={staffRole}
                  onChange={(e) =>
                    setStaffRole(e.target.value as Exclude<UserRole, 'patient' | 'super_admin' | 'org_admin'>)
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                >
                  <option value="clinician">Doctor / Nurse / Clinician</option>
                  <option value="pharmacist">Pharmacist</option>
                  <option value="lab_scientist">Laboratory Scientist</option>
                  <option value="billing_officer">Billing &amp; Medical Aid Officer</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Licence / Reg. No.
                </label>
                <input
                  type="text"
                  required
                  value={staffLicence}
                  onChange={(e) => setStaffLicence(e.target.value)}
                  placeholder="e.g. MDPCZ-55010"
                  className="w-full px-3 py-2 font-mono text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Department</label>
                <input
                  type="text"
                  value={staffDept}
                  onChange={(e) => setStaffDept(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
              >
                <RiMailLine className="w-4 h-4" aria-hidden="true" />
                Send Staff Login Link
              </button>
            </div>
          </form>

          {/* All Sent Login Links Across Platform */}
          <section className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                Sent Email Login Links ({invitations.length})
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[12px] font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-4">Recipient &amp; Role</th>
                    <th className="py-3 px-4">Hospital / Clinic</th>
                    <th className="py-3 px-4">Status &amp; Token</th>
                    <th className="py-3 px-4 text-right">Login Link Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                  {invitations.map((inv) => (
                    <tr key={inv.id}>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-900 dark:text-slate-100">{inv.recipientName}</div>
                        <div className="font-mono text-slate-500 dark:text-slate-400">
                          {inv.email} · {inv.kind}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                        <div>{inv.organisationName}</div>
                        <div className="text-slate-500 dark:text-slate-400">{inv.roleTitle}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div
                          className={`font-semibold ${
                            inv.status === 'Accepted'
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : inv.status === 'Sent'
                                ? 'text-teal-700 dark:text-teal-400'
                                : inv.status === 'Pending Super Admin Approval'
                                  ? 'text-amber-700 dark:text-amber-400'
                                  : 'text-red-600 dark:text-red-400'
                          }`}
                        >
                          {inv.status}
                        </div>
                        <div className="font-mono text-slate-500 dark:text-slate-400">{inv.token}</div>
                        {inv.emailDeliveryState && (
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            Email:{' '}
                            <span className="font-medium text-slate-700 dark:text-slate-300">
                              {inv.emailDeliveryState}
                            </span>
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                        {inv.status === 'Sent' && (
                          <>
                            <button
                              type="button"
                              onClick={() => onResendInviteEmail(inv.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                            >
                              <RiMailLine className="w-3 h-3" aria-hidden="true" />
                              Resend
                            </button>
                            <a
                              href={buildMailtoHref(inv)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                            >
                              Email App
                            </a>
                            <button
                              type="button"
                              onClick={() => copyLink(inv)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                            >
                              <RiFileCopyLine className="w-3 h-3" aria-hidden="true" />
                              {copiedId === inv.id ? 'Copied' : 'Copy'}
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenLoginLinkForTesting(inv.token)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 font-medium cursor-pointer"
                            >
                              <RiExternalLinkLine className="w-3 h-3" aria-hidden="true" />
                              Test Link
                            </button>
                            <button
                              type="button"
                              onClick={() => onRevokeInvitation(inv.id)}
                              className="px-2 py-1.5 rounded-md text-red-600 dark:text-red-400 cursor-pointer"
                            >
                              Revoke
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {activeSubSection === 'super_admin_health' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-5">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                <RiPulseLine className="w-4 h-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                Live Runtime &amp; Infrastructure Diagnostics
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Reads authenticated server health from <span className="font-mono">/api/admin/health</span> (zero
                secret values or patient PII exported).
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void loadHealthDiagnostics()}
                disabled={healthLoading}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {healthLoading ? 'Refreshing...' : 'Refresh Diagnostics'}
              </button>
              <button
                type="button"
                onClick={downloadRedactedDiagnostics}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
              >
                <RiDownloadLine className="w-3.5 h-3.5" aria-hidden="true" />
                Download Redacted Report
              </button>
            </div>
          </div>

          {healthError && (
            <div className="p-4 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 text-xs text-amber-900 dark:text-amber-200">
              {healthError}
            </div>
          )}

          {healthReport && (
            <>
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
                <div className="p-5 space-y-1">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Runtime &amp; Uptime</div>
                  <div className="text-xl font-display font-semibold tabular-nums">
                    {healthReport.uptimeSeconds}s
                  </div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    Node {healthReport.nodeVersion} · {healthReport.memoryRssMb} MB RSS
                  </div>
                </div>
                <div className="p-5 space-y-1">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Email Transport</div>
                  <div className="text-xl font-display font-semibold">
                    {healthReport.mailTransport.configured
                      ? healthReport.mailTransport.provider.toUpperCase()
                      : 'Fallback Only'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {healthReport.mailTransport.configured
                      ? 'Outbound login link delivery active'
                      : 'Add RESEND_API_KEY or SMTP secrets'}
                  </div>
                </div>
                <div className="p-5 space-y-1">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Search Verification</div>
                  <div className="text-xl font-display font-semibold">
                    {healthReport.searchVerification.google ? 'Google Ready' : 'Needs Token'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Bing: {healthReport.searchVerification.bing ? 'Configured' : 'Optional'}
                  </div>
                </div>
                <div className="p-5 space-y-1">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Rate Limit Buckets</div>
                  <div className="text-xl font-display font-semibold tabular-nums">
                    {healthReport.rateLimiterActiveBuckets} Active
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {healthReport.recentAdminLoginFailures.length} failed admin login(s)
                  </div>
                </div>
              </section>

              <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                    Recent Failed Central Admin Login Attempts
                  </h3>
                </div>
                {healthReport.recentAdminLoginFailures.length === 0 ? (
                  <div className="p-5 text-xs text-slate-500 dark:text-slate-400">
                    No failed Central Administration login attempts recorded in this runtime.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                    {healthReport.recentAdminLoginFailures.map((fail, idx) => (
                      <div key={`${fail.timestamp}-${idx}`} className="px-5 py-3 flex items-center justify-between">
                        <span className="font-mono text-slate-700 dark:text-slate-200">
                          Attempted identifier: {fail.username}
                        </span>
                        <span className="font-mono text-slate-500 dark:text-slate-400">
                          {fail.timestamp} · {fail.ip}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      )}

      {activeSubSection === 'super_admin_comms' && (
        <div className="space-y-6">
          {/* Emergency Controls */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-5 flex flex-col justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-50 flex items-center gap-1.5">
                  <RiErrorWarningLine className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  Maintenance Mode
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Temporarily holds public patient and clinic access while keeping Central Admin online.
                </p>
              </div>
              <button
                type="button"
                onClick={onToggleMaintenanceMode}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg cursor-pointer ${
                  maintenanceMode
                    ? 'bg-amber-600 text-white'
                    : 'border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                {maintenanceMode ? 'Maintenance Mode: ON (Disable)' : 'Enable Maintenance Mode'}
              </button>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-5 flex flex-col justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-50">
                  Pause Patient Self-Registrations
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Stops new citizen sign-ups while allowing existing users and private invite links to enter.
                </p>
              </div>
              <button
                type="button"
                onClick={onToggleRegistrationsPaused}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg cursor-pointer ${
                  registrationsPaused
                    ? 'bg-amber-600 text-white'
                    : 'border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                {registrationsPaused ? 'Sign-Ups: PAUSED (Resume)' : 'Pause New Sign-Ups'}
              </button>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-5 flex flex-col justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-50">
                  Emergency Session Audit Stamp
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Records a high-priority session rotation directive across non-admin facility workspaces.
                </p>
              </div>
              <button
                type="button"
                onClick={onForceRevokeNonAdminSessions}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-red-300 dark:border-red-900/70 text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
              >
                Log Session Rotation Directive
              </button>
            </div>
          </section>

          {/* Publish Platform Announcement */}
          <form
            onSubmit={handlePublishAnnouncement}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-6 space-y-4"
          >
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50 flex items-center gap-2">
              <RiMegaphoneLine className="w-4 h-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              Publish Platform Announcement Banner
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Headline
                </label>
                <input
                  type="text"
                  required
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="e.g. Scheduled Weekend Maintenance Window"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Category
                </label>
                <select
                  value={annCategory}
                  onChange={(e) => setAnnCategory(e.target.value as PlatformAnnouncement['category'])}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                >
                  <option value="General">General</option>
                  <option value="Important Update">Important Update</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Security">Security</option>
                  <option value="Emergency">Emergency</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Notice Message
              </label>
              <textarea
                rows={2}
                required
                value={annMessage}
                onChange={(e) => setAnnMessage(e.target.value)}
                placeholder="Clear plain-language notice visible to signed-in clinics and patients."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
              >
                Publish Announcement
              </button>
            </div>
          </form>

          {/* Active & Retracted Announcements */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                Announcement History ({announcements.length})
              </h3>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
              {announcements.map((ann) => (
                <div key={ann.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">{ann.title}</span>
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono border border-slate-200 dark:border-slate-700">
                        {ann.category}
                      </span>
                      <span
                        className={`font-medium ${
                          ann.active ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-400'
                        }`}
                      >
                        {ann.active ? 'Live' : 'Retracted'}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">{ann.message}</p>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Published by {ann.publishedBy} · {ann.publishedAt}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleAnnouncement(ann.id)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shrink-0 cursor-pointer"
                  >
                    {ann.active ? 'Retract' : 'Re-Publish'}
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {activeSubSection === 'super_admin_security' && (
        <div className="space-y-6">
          {/* Account Governance with Owner Lockout Prevention */}
          <section className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                User &amp; Role Governance (Owner Lockout Protected)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                The last active Super Admin / Owner account is automatically protected against accidental suspension.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[12px] font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-4">Account</th>
                    <th className="py-3 px-4">Role &amp; Institution</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                  {accounts.map((acc) => {
                    const isProtectedLastOwner =
                      acc.role === 'super_admin' && acc.status === 'Active' && activeSuperAdminsCount <= 1;
                    return (
                      <tr key={acc.id}>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-900 dark:text-slate-100">{acc.fullName}</div>
                          <div className="font-mono text-slate-500 dark:text-slate-400">{acc.email}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-slate-800 dark:text-slate-200">{acc.title}</div>
                          <div className="text-slate-500 dark:text-slate-400">{acc.organisationName}</div>
                        </td>
                        <td className="py-3 px-4 font-semibold">
                          <span
                            className={
                              acc.status === 'Active'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : acc.status === 'Suspended'
                                  ? 'text-red-600 dark:text-red-400'
                                  : 'text-amber-700 dark:text-amber-400'
                            }
                          >
                            {acc.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          {isProtectedLastOwner ? (
                            <span className="text-[11px] font-mono text-teal-700 dark:text-teal-400">
                              Primary Owner (Locked Safe)
                            </span>
                          ) : acc.status === 'Active' ? (
                            <button
                              type="button"
                              onClick={() => onUpdateAccountStatus(acc.id, 'Suspended')}
                              className="px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
                            >
                              Suspend
                            </button>
                          ) : acc.status === 'Suspended' ? (
                            <button
                              type="button"
                              onClick={() => onUpdateAccountStatus(acc.id, 'Active')}
                              className="px-2.5 py-1 rounded bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 font-medium cursor-pointer"
                            >
                              Restore
                            </button>
                          ) : (
                            <span className="text-[11px] text-slate-400">{acc.status}</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Security Audit Log */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                Immutable Security &amp; Audit Trail ({auditLogs.length})
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[12px] font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-4">Timestamp</th>
                    <th className="py-3 px-4">Actor &amp; Facility</th>
                    <th className="py-3 px-4">Action</th>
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
                        <div className="text-slate-500 dark:text-slate-400">{log.facility}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-mono text-slate-800 dark:text-slate-200">{log.action}</div>
                        <div className="text-slate-500 dark:text-slate-400">{log.target}</div>
                        {log.justification && (
                          <div className="text-red-600 dark:text-red-400 mt-0.5">Reason: {log.justification}</div>
                        )}
                      </td>
                      <td className="py-3 px-4 font-semibold">
                        <span
                          className={
                            log.outcome === 'Break-Glass Override'
                              ? 'text-red-600 dark:text-red-400'
                              : log.outcome === 'Flagged'
                                ? 'text-amber-700 dark:text-amber-400'
                                : 'text-emerald-700 dark:text-emerald-400'
                          }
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

      {activeSubSection === 'super_admin_seo' && <SeoConsolePanel />}
    </div>
  );
};
