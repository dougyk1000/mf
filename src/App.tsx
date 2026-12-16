import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  RiArrowLeftRightLine,
  RiBuilding2Line,
  RiCloseLine,
  RiCommandLine,
  RiDashboardLine,
  RiFileList3Line,
  RiFlaskLine,
  RiGlobalLine,
  RiGroupLine,
  RiHotelBedLine,
  RiLogoutBoxRLine,
  RiMegaphoneLine,
  RiMenuLine,
  RiPulseLine,
  RiRefreshLine,
  RiSearchLine,
  RiShieldCheckLine,
  RiStethoscopeLine,
  RiUserAddLine,
  RiUserFollowLine,
  RiWifiLine,
  RiWifiOffLine,
} from '@remixicon/react';
import { AuthGatewayView } from './components/AuthGatewayView';
import { BrandLogo } from './components/BrandLogo';
import { EhrClinicalView } from './components/EhrClinicalView';
import { FacilityStaffView } from './components/FacilityStaffView';
import { InteroperabilityGovernanceView } from './components/InteroperabilityGovernanceView';
import { OverviewView } from './components/OverviewView';
import { PatientPortalView } from './components/PatientPortalView';
import { PatientRegistryView } from './components/PatientRegistryView';
import { PharmacyLabView } from './components/PharmacyLabView';
import { SuperAdminConsoleView } from './components/SuperAdminConsoleView';
import { ThemeSelector } from './components/ThemeSelector';
import { TriageQueueView } from './components/TriageQueueView';
import { WardsBillingView } from './components/WardsBillingView';
import { INITIAL_MEDFLOW_STATE, ROLE_PERMISSIONS_SUMMARY } from './data/seedData';
import {
  AuditLogEntry,
  ClinicalEncounter,
  CurrencyCode,
  InvitationRecord,
  InvoiceRecord,
  LabOrder,
  MedFlowState,
  NavSection,
  OfflineSyncItem,
  Organisation,
  PatientRecord,
  PersonaProfile,
  PlatformAnnouncement,
  Prescription,
  QueueEntry,
  ReferralRecord,
  RegisteredAccount,
  ThemeMode,
  ThemePreference,
  UserRole,
  WardBed,
} from './types/medflow';

const STATE_STORAGE_KEY = 'medflow_zw_state_v3';
const THEME_STORAGE_KEY = 'medflow_zw_theme_v1';
const SESSION_STORAGE_KEY = 'medflow_zw_session_user_v1';

function defaultSectionForRole(role: UserRole): NavSection {
  if (role === 'patient') return 'patient_portal';
  if (role === 'super_admin') return 'super_admin_overview';
  if (role === 'pharmacist' || role === 'lab_scientist') return 'pharmacy_lab';
  if (role === 'billing_officer') return 'wards_billing';
  return 'overview';
}

export default function App() {
  const [themePreference, setThemePreference] = useState<ThemePreference>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light' || saved === 'system') return saved;
    } catch {
      // ignore storage read error
    }
    return 'system';
  });

  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    setSystemPrefersDark(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  const resolvedTheme: ThemeMode =
    themePreference === 'system' ? (systemPrefersDark ? 'dark' : 'light') : themePreference;

  const [state, setState] = useState<MedFlowState>(() => {
    try {
      const raw = localStorage.getItem(STATE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<MedFlowState>;
        if (parsed.accounts && Array.isArray(parsed.accounts) && Array.isArray(parsed.invitations)) {
          return {
            ...INITIAL_MEDFLOW_STATE,
            ...parsed,
            announcements: Array.isArray(parsed.announcements)
              ? parsed.announcements
              : INITIAL_MEDFLOW_STATE.announcements,
            maintenanceMode: Boolean(parsed.maintenanceMode),
            registrationsPaused: Boolean(parsed.registrationsPaused),
          };
        }
      }
    } catch {
      // fallback to seed
    }
    return INITIAL_MEDFLOW_STATE;
  });

  const [pendingInviteToken, setPendingInviteToken] = useState<string | null>(() => {
    try {
      return new URLSearchParams(window.location.search).get('invite');
    } catch {
      return null;
    }
  });

  // Central Admin Bearer token kept strictly in JS memory (never localStorage)
  const [adminBearerToken, setAdminBearerToken] = useState<string | null>(null);
  const [dismissedAnnouncementIds, setDismissedAnnouncementIds] = useState<string[]>([]);

  const [currentUserId, setCurrentUserId] = useState<string | null>(() => {
    try {
      const urlInvite = new URLSearchParams(window.location.search).get('invite');
      if (urlInvite) return null;
      const pathname = window.location.pathname.replace(/\/+$/, '');
      if (pathname === '/admin/login') return null;
      return localStorage.getItem(SESSION_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const currentAccount = useMemo(
    () => state.accounts.find((a) => a.id === currentUserId && a.status === 'Active') ?? null,
    [state.accounts, currentUserId]
  );

  const [activeSection, setActiveSection] = useState<NavSection>(() =>
    currentAccount ? defaultSectionForRole(currentAccount.role) : 'overview'
  );
  const [selectedEhrPatientId, setSelectedEhrPatientId] = useState<string>(
    INITIAL_MEDFLOW_STATE.patients[0].id
  );
  const [isOffline, setIsOffline] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandSearchOpen, setCommandSearchOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const persona: PersonaProfile | null = useMemo(() => {
    if (!currentAccount) return null;
    return {
      id: currentAccount.id,
      role: currentAccount.role,
      name: currentAccount.fullName,
      title: currentAccount.title,
      registrationNo: currentAccount.registrationNo,
      organisationId: currentAccount.organisationId,
      organisationName: currentAccount.organisationName,
      facilityName: currentAccount.facilityName,
      department: currentAccount.department,
      permissionsSummary: ROLE_PERMISSIONS_SUMMARY[currentAccount.role],
    };
  }, [currentAccount]);

  const searchResults = useMemo(() => {
    const q = commandQuery.trim().toLowerCase();
    if (!q) return state.patients.slice(0, 5);
    return state.patients.filter(
      (p) =>
        p.fullName.toLowerCase().includes(q) ||
        p.mrn.toLowerCase().includes(q) ||
        p.mpiId.toLowerCase().includes(q) ||
        p.identityNumber.toLowerCase().includes(q)
    );
  }, [commandQuery, state.patients]);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, themePreference);
    } catch {
      // ignore
    }
  }, [resolvedTheme, themePreference]);

  // Persist workspace state
  useEffect(() => {
    try {
      localStorage.setItem(STATE_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  // Persist active non-admin session ID (super_admin server Bearer token stays in memory)
  useEffect(() => {
    try {
      if (currentUserId) {
        localStorage.setItem(SESSION_STORAGE_KEY, currentUserId);
      } else {
        localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [currentUserId]);

  // Keyboard shortcut Cmd/Ctrl + K for quick patient lookup (clinical roles only)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        if (currentAccount && (currentAccount.role === 'clinician' || currentAccount.role === 'org_admin')) {
          e.preventDefault();
          setCommandSearchOpen((v) => !v);
        }
      } else if (e.key === 'Escape') {
        setCommandSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentAccount]);

  const notify = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3600);
  };

  const makeAudit = (
    action: string,
    target: string,
    outcome: AuditLogEntry['outcome'] = 'Allowed',
    justification?: string
  ): AuditLogEntry => ({
    id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: new Date().toISOString().slice(0, 19).replace('T', ' '),
    actor: persona?.name ?? 'Public Registration',
    role: persona ? `${persona.title} (${persona.registrationNo})` : 'Onboarding Applicant',
    facility: persona?.organisationName ?? 'MedFlow ZW Gateway',
    action,
    target,
    outcome,
    sourceIp: isOffline ? 'LOCAL-OFFLINE-DEVICE' : '10.24.18.42',
    justification,
  });

  // --- Auth & Registration Handlers ---

  const handleLoginSuccess = (account: RegisteredAccount) => {
    setCurrentUserId(account.id);
    setActiveSection(defaultSectionForRole(account.role));
    if (account.patientId) {
      setSelectedEhrPatientId(account.patientId);
    }
    notify(`Signed in as ${account.fullName} (${account.title})`);
  };

  const handleAdminSignInSuccess = (token: string, username: string) => {
    setAdminBearerToken(token);
    const superAdminAcc =
      state.accounts.find((a) => a.role === 'super_admin' && a.status === 'Active') ?? state.accounts[0];
    if (superAdminAcc) {
      setCurrentUserId(superAdminAcc.id);
    }
    setActiveSection('super_admin_overview');
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/admin/dashboard');
      document.title = 'Central Administration Control Centre | MedFlow ZW';
    }
    setState((prev) => ({
      ...prev,
      auditLogs: [
        {
          id: `aud-${Date.now()}`,
          timestamp: new Date().toISOString().slice(0, 19).replace('T', ' '),
          actor: `Central Admin (${username})`,
          role: 'Platform Super Admin (Douglas Kowo)',
          facility: 'MedFlow ZW Central Control Centre',
          action: 'CENTRAL_ADMIN_VERIFIED_LOGIN',
          target: '/admin/dashboard',
          outcome: 'Allowed',
          sourceIp: 'Server Session',
        },
        ...prev.auditLogs,
      ],
    }));
    notify(`Central Administration unlocked (${username}).`);
  };

  const handleRegisterPatientAccount = (account: RegisteredAccount, patient: PatientRecord) => {
    setState((prev) => ({
      ...prev,
      accounts: [account, ...prev.accounts],
      patients: [patient, ...prev.patients],
      auditLogs: [
        {
          id: `aud-${Date.now()}`,
          timestamp: new Date().toISOString().slice(0, 19).replace('T', ' '),
          actor: account.fullName,
          role: 'Patient Self-Registration',
          facility: 'MedFlow ZW Citizen Portal',
          action: 'PATIENT_ACCOUNT_REGISTERED',
          target: `${patient.fullName} (${patient.mrn})`,
          outcome: 'Allowed',
          sourceIp: '10.24.18.42',
        },
        ...prev.auditLogs,
      ],
    }));
    setCurrentUserId(account.id);
    setActiveSection('patient_portal');
    notify(`Welcome, ${account.fullName}! Your personal health portal is ready.`);
  };

  const handleAcceptInvitation = (token: string, password: string): { ok: boolean; message?: string } => {
    const invite = state.invitations.find(
      (i) => i.token.toLowerCase() === token.trim().toLowerCase() && i.status === 'Sent'
    );
    if (!invite) {
      return { ok: false, message: 'Login link is invalid, already used, or revoked.' };
    }
    const targetAcc = state.accounts.find((a) => a.id === invite.accountId);
    if (!targetAcc) {
      return { ok: false, message: 'Account linked to this invitation could not be found.' };
    }

    const activatedAcc: RegisteredAccount = { ...targetAcc, password, status: 'Active' };
    const acceptedAt = new Date().toISOString().slice(0, 16).replace('T', ' ');

    setState((prev) => ({
      ...prev,
      accounts: prev.accounts.map((a) => (a.id === targetAcc.id ? activatedAcc : a)),
      invitations: prev.invitations.map((i) =>
        i.id === invite.id ? { ...i, status: 'Accepted', acceptedAt } : i
      ),
      auditLogs: [
        {
          id: `aud-${Date.now()}`,
          timestamp: new Date().toISOString().slice(0, 19).replace('T', ' '),
          actor: activatedAcc.fullName,
          role: `${activatedAcc.title} (${activatedAcc.registrationNo})`,
          facility: activatedAcc.organisationName,
          action: 'LOGIN_LINK_ACTIVATED',
          target: `${invite.kind} · ${activatedAcc.email}`,
          outcome: 'Allowed',
          sourceIp: '10.24.18.42',
        },
        ...prev.auditLogs,
      ],
    }));

    setCurrentUserId(activatedAcc.id);
    setActiveSection(defaultSectionForRole(activatedAcc.role));
    notify(`Account activated! Welcome to ${activatedAcc.organisationName}.`);
    return { ok: true };
  };

  const handleSignOut = () => {
    if (adminBearerToken) {
      fetch('/api/admin/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminBearerToken}` },
      }).catch(() => {});
      setAdminBearerToken(null);
    }
    setCurrentUserId(null);
    setMobileMenuOpen(false);
    setCommandSearchOpen(false);
    if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
      window.history.pushState({}, '', '/');
      document.title = 'MedFlow ZW — Zimbabwe Healthcare EHR, Clinic & Patient Portal';
    }
    notify('Signed out cleanly.');
  };

  const handleOpenLoginLinkForTesting = (token: string) => {
    setCurrentUserId(null);
    setAdminBearerToken(null);
    setPendingInviteToken(token);
    setMobileMenuOpen(false);
    setCommandSearchOpen(false);
    notify('Opened email login link preview.');
  };

  // --- If unauthenticated, strictly render Registration & Sign-In Gate ---
  if (!currentAccount || !persona) {
    return (
      <>
        <AuthGatewayView
          themePreference={themePreference}
          resolvedTheme={resolvedTheme}
          accounts={state.accounts}
          invitations={state.invitations}
          maintenanceMode={state.maintenanceMode}
          registrationsPaused={state.registrationsPaused}
          initialInviteToken={pendingInviteToken}
          onClearInitialInviteToken={() => setPendingInviteToken(null)}
          onChangeThemePreference={setThemePreference}
          onLoginSuccess={handleLoginSuccess}
          onAdminSignInSuccess={handleAdminSignInSuccess}
          onRegisterPatientAccount={handleRegisterPatientAccount}
          onAcceptInvitation={handleAcceptInvitation}
        />
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 max-w-sm px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium flex items-center gap-2.5 shadow-lg">
            <RiFileList3Line className="w-4 h-4 text-teal-400 dark:text-teal-700 shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
        )}
      </>
    );
  }

  // --- Maintenance Lockout for Non-Super-Admin Users ---
  if (state.maintenanceMode && currentAccount.role !== 'super_admin') {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center p-6 bg-[#F7F8FA] dark:bg-[#070D17] text-slate-900 dark:text-slate-100">
        <div className="max-w-md w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-8 space-y-5 text-center">
          <div className="flex justify-center">
            <BrandLogo theme={resolvedTheme} size="lg" />
          </div>
          <h1 className="text-xl font-display font-semibold">Scheduled Maintenance in Progress</h1>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Central Administration has temporarily placed MedFlow ZW into maintenance mode for platform upgrades.
            Your records remain safely preserved. Please try again shortly.
          </p>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer"
          >
            <RiLogoutBoxRLine className="w-4 h-4" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  // --- Role-Locked Navigation Items ---
  const navItemsByRole: Record<
    UserRole,
    { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[]
  > = {
    patient: [{ id: 'patient_portal', label: 'My Health Portal', icon: RiUserFollowLine }],
    clinician: [
      { id: 'overview', label: 'Overview', icon: RiDashboardLine },
      { id: 'triage', label: 'Waiting Room & Triage', icon: RiPulseLine },
      { id: 'patients', label: 'Patients', icon: RiGroupLine },
      { id: 'ehr', label: 'Medical Records', icon: RiStethoscopeLine },
      { id: 'pharmacy_lab', label: 'Prescriptions & Lab', icon: RiFlaskLine },
      { id: 'wards_billing', label: 'Hospital Wards', icon: RiHotelBedLine },
      { id: 'interoperability', label: 'Referrals & Sync', icon: RiArrowLeftRightLine },
    ],
    pharmacist: [
      { id: 'overview', label: 'Overview', icon: RiDashboardLine },
      { id: 'pharmacy_lab', label: 'Pharmacy & Stock', icon: RiFlaskLine },
    ],
    lab_scientist: [
      { id: 'overview', label: 'Overview', icon: RiDashboardLine },
      { id: 'pharmacy_lab', label: 'Lab & Imaging Queue', icon: RiFlaskLine },
    ],
    billing_officer: [
      { id: 'overview', label: 'Overview', icon: RiDashboardLine },
      { id: 'wards_billing', label: 'USD / ZiG Billing', icon: RiHotelBedLine },
    ],
    org_admin: [
      { id: 'overview', label: 'Facility Overview', icon: RiDashboardLine },
      { id: 'facility_staff', label: 'Staff & Handlers', icon: RiUserAddLine },
      { id: 'patients', label: 'Patient Directory', icon: RiGroupLine },
      { id: 'wards_billing', label: 'Wards & Billing', icon: RiHotelBedLine },
      { id: 'interoperability', label: 'Referrals & Audit', icon: RiArrowLeftRightLine },
    ],
    super_admin: [
      { id: 'super_admin_overview', label: 'Control Overview', icon: RiDashboardLine },
      { id: 'super_admin_orgs', label: 'Hospitals & Handlers', icon: RiBuilding2Line },
      { id: 'super_admin_staff', label: 'Approvals & Login Links', icon: RiUserFollowLine },
      { id: 'super_admin_health', label: 'Health & Diagnostics', icon: RiPulseLine },
      { id: 'super_admin_comms', label: 'Announcements & Controls', icon: RiMegaphoneLine },
      { id: 'super_admin_security', label: 'Security & Audit Log', icon: RiShieldCheckLine },
      { id: 'super_admin_seo', label: 'SEO & Search Console', icon: RiGlobalLine },
    ],
  };

  const navItems = navItemsByRole[currentAccount.role];
  const resolvedSection: NavSection = navItems.some((n) => n.id === activeSection)
    ? activeSection
    : navItems[0].id;

  const sectionLabel = navItems.find((n) => n.id === resolvedSection)?.label ?? 'Workspace';

  // --- Domain Mutations ---
  const handleRegisterPatient = (patient: PatientRecord) => {
    if (isOffline) {
      const draftItem: OfflineSyncItem = {
        id: `off-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        deviceId: 'CLINIC-TERMINAL-04',
        entityType: 'Patient Registration Draft',
        summary: `Offline Patient Draft — ${patient.fullName} (${patient.identityType})`,
        payloadPreview: `${patient.mrn} · ${patient.identityNumber}`,
        status: 'Queued Locally',
      };
      setState((prev) => ({
        ...prev,
        patients: [patient, ...prev.patients],
        offlineQueue: [draftItem, ...prev.offlineQueue],
        auditLogs: [
          makeAudit('OFFLINE_PATIENT_DRAFT_SAVED', `${patient.fullName} (${patient.mrn})`),
          ...prev.auditLogs,
        ],
      }));
      notify(`Saved ${patient.fullName} to encrypted offline queue.`);
    } else {
      setState((prev) => ({
        ...prev,
        patients: [patient, ...prev.patients],
        auditLogs: [
          makeAudit('PATIENT_MPI_REGISTERED', `${patient.fullName} (${patient.mpiId})`),
          ...prev.auditLogs,
        ],
      }));
      notify(`Registered ${patient.fullName} in Patients Directory.`);
    }
  };

  const handleMergeDuplicate = (primaryId: string, duplicateId: string) => {
    const primary = state.patients.find((p) => p.id === primaryId);
    const dup = state.patients.find((p) => p.id === duplicateId);
    if (!primary || !dup) return;

    setState((prev) => ({
      ...prev,
      patients: prev.patients
        .filter((p) => p.id !== duplicateId)
        .map((p) =>
          p.id === primaryId
            ? { ...p, duplicateCandidateWith: undefined, duplicateConfidence: undefined }
            : p
        ),
      auditLogs: [
        makeAudit('MPI_DUPLICATE_MERGED', `${dup.mrn} merged into ${primary.mrn}`),
        ...prev.auditLogs,
      ],
    }));
    notify(`Merged ${dup.mrn} into primary record ${primary.mrn}.`);
  };

  const handleSeparateDuplicate = (patientId: string) => {
    setState((prev) => ({
      ...prev,
      patients: prev.patients.map((p) =>
        p.id === patientId || p.duplicateCandidateWith === patientId
          ? { ...p, duplicateCandidateWith: undefined, duplicateConfidence: undefined }
          : p
      ),
      auditLogs: [
        makeAudit('MPI_DUPLICATE_DISMISSED', `Confirmed distinct identities for ${patientId}`),
        ...prev.auditLogs,
      ],
    }));
    notify('Confirmed patient records are distinct people.');
  };

  const handleToggleConsent = (
    patientId: string,
    field: 'consentInterFacility' | 'consentSmsReminders'
  ) => {
    setState((prev) => ({
      ...prev,
      patients: prev.patients.map((p) => (p.id === patientId ? { ...p, [field]: !p[field] } : p)),
      auditLogs: [
        makeAudit('PATIENT_CONSENT_UPDATED', `${patientId} · ${field}`),
        ...prev.auditLogs,
      ],
    }));
    notify('Consent preference updated.');
  };

  const handleCheckInPatient = (entry: QueueEntry) => {
    setState((prev) => ({
      ...prev,
      queue: [entry, ...prev.queue],
      auditLogs: [
        makeAudit('QUEUE_CHECKIN', `${entry.ticketNumber} · ${entry.patientName}`),
        ...prev.auditLogs,
      ],
    }));
    notify(`Ticket ${entry.ticketNumber} assigned to ${entry.patientName}.`);
  };

  const handleUpdateQueueItem = (
    id: string,
    updates: Partial<Pick<QueueEntry, 'priority' | 'status' | 'vitals'>>
  ) => {
    setState((prev) => ({
      ...prev,
      queue: prev.queue.map((q) => (q.id === id ? { ...q, ...updates } : q)),
      auditLogs: [makeAudit('TRIAGE_UPDATED', `Queue item ${id}`), ...prev.auditLogs],
    }));
    notify('Triage assessment & vitals saved.');
  };

  const handleCreateEncounter = (encounter: ClinicalEncounter) => {
    if (isOffline) {
      const offItem: OfflineSyncItem = {
        id: `off-${Date.now()}`,
        createdAt: encounter.encounterDate,
        deviceId: 'CLINIC-TERMINAL-04',
        entityType: 'Encounter Draft',
        summary: `Unsigned Encounter Draft — ${encounter.diagnosis}`,
        payloadPreview: `Patient ${encounter.patientId} · ${encounter.icd10Code}`,
        status: 'Queued Locally',
      };
      setState((prev) => ({
        ...prev,
        encounters: [encounter, ...prev.encounters],
        offlineQueue: [offItem, ...prev.offlineQueue],
        auditLogs: [
          makeAudit('OFFLINE_ENCOUNTER_DRAFT', `${encounter.icd10Code} · ${encounter.patientId}`),
          ...prev.auditLogs,
        ],
      }));
      notify('Consultation draft saved locally in offline store.');
    } else {
      setState((prev) => ({
        ...prev,
        encounters: [encounter, ...prev.encounters],
        auditLogs: [
          makeAudit('EHR_ENCOUNTER_CREATED', `${encounter.icd10Code} · ${encounter.patientId}`),
          ...prev.auditLogs,
        ],
      }));
      notify('Consultation note saved.');
    }
  };

  const handleSignEncounter = (encounterId: string) => {
    const signedAt = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setState((prev) => ({
      ...prev,
      encounters: prev.encounters.map((e) =>
        e.id === encounterId ? { ...e, status: 'Signed', signedAt } : e
      ),
      auditLogs: [makeAudit('EHR_NOTE_SIGNED', `Encounter ${encounterId}`), ...prev.auditLogs],
    }));
    notify('Medical note signed and locked.');
  };

  const handleAmendEncounter = (encounterId: string, reason: string, addendumNote: string) => {
    const amendedAt = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setState((prev) => ({
      ...prev,
      encounters: prev.encounters.map((e) =>
        e.id === encounterId
          ? {
              ...e,
              status: 'Amended',
              amendments: [
                ...e.amendments,
                {
                  id: `am-${Date.now()}`,
                  amendedAt,
                  amendedBy: `${persona.name} (${persona.registrationNo})`,
                  reason,
                  addendumNote,
                },
              ],
            }
          : e
      ),
      auditLogs: [
        makeAudit('EHR_ADDENDUM_APPENDED', `Encounter ${encounterId} · ${reason}`),
        ...prev.auditLogs,
      ],
    }));
    notify('Follow-up addendum added; original signed note preserved.');
  };

  const handleRequestBreakGlass = (patientId: string, reason: string) => {
    const patient = state.patients.find((p) => p.id === patientId);
    setState((prev) => ({
      ...prev,
      breakGlassUnlockedIds: prev.breakGlassUnlockedIds.includes(patientId)
        ? prev.breakGlassUnlockedIds
        : [...prev.breakGlassUnlockedIds, patientId],
      auditLogs: [
        makeAudit(
          'BREAK_GLASS_EMERGENCY_ACCESS',
          `Restricted records for ${patient?.fullName ?? patientId}`,
          'Break-Glass Override',
          reason
        ),
        ...prev.auditLogs,
      ],
    }));
    notify('Emergency break-glass access granted & logged.');
  };

  const handleCreatePrescriptionQuick = (
    patientId: string,
    medicineGeneric: string,
    strength: string,
    dose: string
  ) => {
    const patient = state.patients.find((p) => p.id === patientId);
    if (!patient) return;

    const alerts: string[] = [];
    if (
      patient.allergies.some((a) => a.toLowerCase().includes('penicillin')) &&
      (medicineGeneric.toLowerCase().includes('amoxicillin') ||
        medicineGeneric.toLowerCase().includes('penicillin'))
    ) {
      alerts.push(
        `CRITICAL ALLERGY CONFLICT: Patient has documented ${patient.allergies[0]}. Hold & contact prescriber.`
      );
    }

    const rx: Prescription = {
      id: `rx-${Date.now()}`,
      patientId,
      patientName: patient.fullName,
      prescriberName: persona.name,
      medicineGeneric,
      strength,
      dosageForm: 'Tablet',
      dose,
      frequency: 'As directed',
      duration: '7 days',
      quantity: 21,
      dispensedQuantity: 0,
      status: alerts.length > 0 ? 'Pending Validation' : 'Ready to Dispense',
      prescribedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      safetyAlerts: alerts,
    };

    setState((prev) => ({
      ...prev,
      prescriptions: [rx, ...prev.prescriptions],
      auditLogs: [
        makeAudit(
          alerts.length > 0 ? 'PRESCRIPTION_SAFETY_BLOCK' : 'PRESCRIPTION_SIGNED',
          `${patient.mrn} · ${medicineGeneric} ${strength}`,
          alerts.length > 0 ? 'Flagged' : 'Allowed'
        ),
        ...prev.auditLogs,
      ],
    }));

    notify(
      alerts.length > 0
        ? `Prescription flagged for allergy conflict on ${patient.fullName}.`
        : `Prescription sent for ${patient.fullName}.`
    );
  };

  const handleDispensePrescription = (rxId: string, medicineId: string, qty: number) => {
    const stockItem = state.inventory.find((i) => i.id === medicineId);
    const rx = state.prescriptions.find((r) => r.id === rxId);
    if (!stockItem || !rx) return;
    const dispenseQty = Math.min(qty, stockItem.onHand);
    const newBalance = stockItem.onHand - dispenseQty;

    setState((prev) => ({
      ...prev,
      inventory: prev.inventory.map((i) => (i.id === medicineId ? { ...i, onHand: newBalance } : i)),
      prescriptions: prev.prescriptions.map((r) =>
        r.id === rxId
          ? {
              ...r,
              dispensedQuantity: dispenseQty,
              status: dispenseQty >= r.quantity ? 'Dispensed' : 'Partially Dispensed',
            }
          : r
      ),
      stockLedger: [
        {
          id: `mov-${Date.now()}`,
          medicineId,
          medicineLabel: stockItem.genericName,
          batchNumber: stockItem.batchNumber,
          movementType: 'Dispensed',
          delta: -dispenseQty,
          balanceAfter: newBalance,
          sourceLocation: stockItem.location,
          destinationLocation: `Patient ${rx.patientName} (${rx.id.toUpperCase()})`,
          actor: persona.name,
          timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
          reason: 'Verified e-Prescription dispensing',
        },
        ...prev.stockLedger,
      ],
      auditLogs: [
        makeAudit('PHARMACY_LEDGER_DISPENSE', `${stockItem.batchNumber} (-${dispenseQty} units)`),
        ...prev.auditLogs,
      ],
    }));
    notify(`Dispensed ${dispenseQty} units from batch ${stockItem.batchNumber}.`);
  };

  const handleCancelPrescription = (rxId: string) => {
    setState((prev) => ({
      ...prev,
      prescriptions: prev.prescriptions.map((r) => (r.id === rxId ? { ...r, status: 'Cancelled' } : r)),
      auditLogs: [makeAudit('PRESCRIPTION_CANCELLED', `Rx ${rxId}`), ...prev.auditLogs],
    }));
    notify('Prescription held / cancelled.');
  };

  const handleReceiveStock = (medicineId: string, qty: number, reason: string) => {
    const stockItem = state.inventory.find((i) => i.id === medicineId);
    if (!stockItem) return;
    const newBalance = stockItem.onHand + qty;

    setState((prev) => ({
      ...prev,
      inventory: prev.inventory.map((i) => (i.id === medicineId ? { ...i, onHand: newBalance } : i)),
      stockLedger: [
        {
          id: `mov-${Date.now()}`,
          medicineId,
          medicineLabel: stockItem.genericName,
          batchNumber: stockItem.batchNumber,
          movementType: 'Goods Received',
          delta: qty,
          balanceAfter: newBalance,
          sourceLocation: 'Approved Supplier / NatPharm',
          destinationLocation: stockItem.location,
          actor: persona.name,
          timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
          reason,
        },
        ...prev.stockLedger,
      ],
      auditLogs: [
        makeAudit('INVENTORY_GRN_POSTED', `${stockItem.batchNumber} (+${qty} units)`),
        ...prev.auditLogs,
      ],
    }));
    notify(`Recorded +${qty} units into stock history.`);
  };

  const handleValidateLabOrder = (labId: string, resultValue: string, isCritical: boolean) => {
    setState((prev) => ({
      ...prev,
      labOrders: prev.labOrders.map((l) =>
        l.id === labId
          ? {
              ...l,
              resultValue,
              criticalFlag: isCritical,
              status: isCritical ? 'Critical Alert' : 'Approved',
              validatedBy: persona.name,
            }
          : l
      ),
      auditLogs: [
        makeAudit(
          isCritical ? 'CRITICAL_LAB_ESCALATION' : 'LAB_RESULT_VALIDATED',
          `Lab Order ${labId}`,
          isCritical ? 'Flagged' : 'Allowed'
        ),
        ...prev.auditLogs,
      ],
    }));
    notify(isCritical ? 'Urgent lab result escalated to doctor.' : 'Lab report approved.');
  };

  const handleAdvanceLabStatus = (labId: string, status: LabOrder['status']) => {
    setState((prev) => ({
      ...prev,
      labOrders: prev.labOrders.map((l) =>
        l.id === labId ? { ...l, status, validatedBy: persona.name } : l
      ),
      auditLogs: [makeAudit('LAB_STATUS_APPROVED', `Lab Order ${labId} -> ${status}`), ...prev.auditLogs],
    }));
    notify(`Lab order marked as ${status}.`);
  };

  const handleAdmitPatientToBed = (bedId: string, patientId: string, diagnosis: string) => {
    const patient = state.patients.find((p) => p.id === patientId);
    if (!patient) return;
    setState((prev) => ({
      ...prev,
      beds: prev.beds.map((b) =>
        b.id === bedId
          ? {
              ...b,
              status: 'Occupied',
              patientId: patient.id,
              patientName: patient.fullName,
              admissionDiagnosis: diagnosis,
              attendingClinician: persona.name,
              admittedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
            }
          : b
      ),
      auditLogs: [
        makeAudit('INPATIENT_BED_ADMIT', `${patient.mrn} admitted to ${bedId}`),
        ...prev.auditLogs,
      ],
    }));
    notify(`Admitted ${patient.fullName} to inpatient bed.`);
  };

  const handleUpdateBedStatus = (bedId: string, status: WardBed['status']) => {
    setState((prev) => ({
      ...prev,
      beds: prev.beds.map((b) =>
        b.id === bedId
          ? {
              ...b,
              status,
              patientId: status === 'Occupied' ? b.patientId : undefined,
              patientName: status === 'Occupied' ? b.patientName : undefined,
              admissionDiagnosis: status === 'Occupied' ? b.admissionDiagnosis : undefined,
            }
          : b
      ),
      auditLogs: [makeAudit('WARD_BED_STATUS', `${bedId} -> ${status}`), ...prev.auditLogs],
    }));
    notify(`Bed marked as ${status}.`);
  };

  const handleCreateInvoice = (
    patientId: string,
    currency: CurrencyCode,
    description: string,
    category: InvoiceRecord['lineItems'][0]['category'],
    amount: number
  ) => {
    const patient = state.patients.find((p) => p.id === patientId);
    if (!patient) return;
    const inv: InvoiceRecord = {
      id: `inv-rec-${Date.now()}`,
      invoiceNumber: `INV-ZW-2026-${Math.floor(4500 + Math.random() * 5000)}`,
      patientId: patient.id,
      patientName: patient.fullName,
      mrn: patient.mrn,
      facilityName: persona.organisationName,
      issuedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      currency,
      lineItems: [{ description, category, amount }],
      totalAmount: amount,
      paidAmount: 0,
      medicalAidProvider: patient.medicalAidProvider,
      claimStatus: patient.medicalAidProvider ? 'Draft Claim' : 'Not Applicable',
      status: 'Unpaid',
    };
    setState((prev) => ({
      ...prev,
      invoices: [inv, ...prev.invoices],
      auditLogs: [
        makeAudit('INVOICE_ISSUED', `${inv.invoiceNumber} (${currency} ${amount.toFixed(2)})`),
        ...prev.auditLogs,
      ],
    }));
    notify(`Issued ${currency} ${amount.toFixed(2)} bill for ${patient.fullName}.`);
  };

  const handleRecordPayment = (
    invoiceId: string,
    method: NonNullable<InvoiceRecord['paymentMethod']>,
    amount: number
  ) => {
    setState((prev) => ({
      ...prev,
      invoices: prev.invoices.map((inv) => {
        if (inv.id !== invoiceId) return inv;
        const paid = Math.min(inv.totalAmount, inv.paidAmount + amount);
        return {
          ...inv,
          paidAmount: paid,
          paymentMethod: method,
          status: paid >= inv.totalAmount ? 'Paid' : 'Part Paid',
        };
      }),
      auditLogs: [
        makeAudit('PAYMENT_SETTLED', `${invoiceId} settled via ${method}`),
        ...prev.auditLogs,
      ],
    }));
    notify(`Payment recorded via ${method}.`);
  };

  const handleSubmitMedicalAidClaim = (invoiceId: string) => {
    setState((prev) => ({
      ...prev,
      invoices: prev.invoices.map((inv) =>
        inv.id === invoiceId ? { ...inv, claimStatus: 'Submitted', status: 'Medical Aid Pending' } : inv
      ),
      auditLogs: [makeAudit('MEDICAL_AID_CLAIM_SUBMITTED', invoiceId), ...prev.auditLogs],
    }));
    notify('Medical aid claim submitted.');
  };

  const handleCreateReferral = (referral: ReferralRecord) => {
    setState((prev) => ({
      ...prev,
      referrals: [referral, ...prev.referrals],
      auditLogs: [
        makeAudit('FHIR_REFERRAL_DISPATCHED', `${referral.fhirBundleId} -> ${referral.toFacility}`),
        ...prev.auditLogs,
      ],
    }));
    notify(`Referral sent safely to ${referral.toFacility}.`);
  };

  const handleUpdateReferralStatus = (id: string, status: ReferralRecord['status']) => {
    setState((prev) => ({
      ...prev,
      referrals: prev.referrals.map((r) => (r.id === id ? { ...r, status } : r)),
      auditLogs: [makeAudit('REFERRAL_ACKNOWLEDGED', `${id} -> ${status}`), ...prev.auditLogs],
    }));
    notify(`Referral marked as ${status}.`);
  };

  const handleUpdateOrganisationStatus = (id: string, status: Organisation['status']) => {
    setState((prev) => ({
      ...prev,
      organisations: prev.organisations.map((o) => (o.id === id ? { ...o, status } : o)),
      auditLogs: [makeAudit('TENANT_ORG_STATUS_UPDATED', `${id} -> ${status}`), ...prev.auditLogs],
    }));
    notify(`Institution status updated to ${status}.`);
  };

  const handleUpdateAccountStatus = (accountId: string, status: RegisteredAccount['status']) => {
    const target = state.accounts.find((a) => a.id === accountId);
    if (!target) return;
    if (target.role === 'super_admin' && status !== 'Active') {
      const activeOwners = state.accounts.filter((a) => a.role === 'super_admin' && a.status === 'Active');
      if (activeOwners.length <= 1) {
        notify('Owner lockout prevention: cannot suspend the last active Super Admin.');
        return;
      }
    }
    setState((prev) => ({
      ...prev,
      accounts: prev.accounts.map((a) => (a.id === accountId ? { ...a, status } : a)),
      auditLogs: [makeAudit('STAFF_CREDENTIAL_STATUS', `${accountId} -> ${status}`), ...prev.auditLogs],
    }));
    notify(`Account status updated to ${status}.`);
  };

  const handleCreateAnnouncement = (payload: {
    title: string;
    message: string;
    category: PlatformAnnouncement['category'];
  }) => {
    const ann: PlatformAnnouncement = {
      id: `ann-${Date.now()}`,
      title: payload.title,
      message: payload.message,
      category: payload.category,
      publishedBy: persona.name,
      publishedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      active: true,
    };
    setState((prev) => ({
      ...prev,
      announcements: [ann, ...prev.announcements],
      auditLogs: [makeAudit('PLATFORM_ANNOUNCEMENT_PUBLISHED', `${ann.category}: ${ann.title}`), ...prev.auditLogs],
    }));
    notify('Platform announcement published.');
  };

  const handleToggleAnnouncement = (id: string) => {
    setState((prev) => ({
      ...prev,
      announcements: prev.announcements.map((a) => (a.id === id ? { ...a, active: !a.active } : a)),
      auditLogs: [makeAudit('PLATFORM_ANNOUNCEMENT_TOGGLED', id), ...prev.auditLogs],
    }));
    notify('Announcement visibility updated.');
  };

  const handleToggleMaintenanceMode = () => {
    setState((prev) => {
      const next = !prev.maintenanceMode;
      notify(next ? 'Maintenance mode enabled for public/facility users.' : 'Maintenance mode disabled.');
      return {
        ...prev,
        maintenanceMode: next,
        auditLogs: [
          makeAudit('MAINTENANCE_MODE_TOGGLED', next ? 'ON' : 'OFF', next ? 'Flagged' : 'Allowed'),
          ...prev.auditLogs,
        ],
      };
    });
  };

  const handleToggleRegistrationsPaused = () => {
    setState((prev) => {
      const next = !prev.registrationsPaused;
      notify(next ? 'New patient registrations paused.' : 'New patient registrations resumed.');
      return {
        ...prev,
        registrationsPaused: next,
        auditLogs: [
          makeAudit('REGISTRATIONS_PAUSED_TOGGLED', next ? 'PAUSED' : 'ACTIVE', next ? 'Flagged' : 'Allowed'),
          ...prev.auditLogs,
        ],
      };
    });
  };

  const handleForceRevokeNonAdminSessions = () => {
    setState((prev) => ({
      ...prev,
      auditLogs: [
        makeAudit('FORCE_SESSION_ROTATION_DIRECTIVE', 'All non-admin facility and patient sessions', 'Flagged'),
        ...prev.auditLogs,
      ],
    }));
    notify('Session rotation directive logged in immutable audit trail.');
  };

  const dispatchInviteEmail = async (invite: InvitationRecord) => {
    setState((prev) => ({
      ...prev,
      invitations: prev.invitations.map((i) =>
        i.id === invite.id ? { ...i, emailDeliveryState: 'Sending...' } : i
      ),
    }));

    try {
      const res = await fetch('/api/invitations/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'MedFlowZW',
        },
        body: JSON.stringify({
          email: invite.email,
          recipientName: invite.recipientName,
          organisationName: invite.organisationName,
          roleTitle: invite.roleTitle,
          invitedByName: invite.invitedByName,
          kind: invite.kind,
          token: invite.token,
        }),
      });
      const data = (await res.json()) as {
        delivered?: boolean;
        provider?: string;
        message?: string;
        error?: string;
      };

      setState((prev) => ({
        ...prev,
        invitations: prev.invitations.map((i) =>
          i.id === invite.id
            ? {
                ...i,
                emailDeliveryState: data.delivered
                  ? 'Delivered to Inbox'
                  : data.provider === 'not_configured'
                    ? 'Mail App / Link Fallback'
                    : 'Delivery Error',
                emailDeliveryDetail: data.message || data.error,
              }
            : i
        ),
      }));

      if (data.delivered) {
        notify(`Email delivered to ${invite.email}.`);
      } else if (data.provider === 'not_configured') {
        notify(`Login link created for ${invite.email} (use "Email App" or configure SMTP/Resend).`);
      } else if (data.error) {
        notify(`Email delivery error: ${data.error}`);
      }
    } catch {
      setState((prev) => ({
        ...prev,
        invitations: prev.invitations.map((i) =>
          i.id === invite.id
            ? {
                ...i,
                emailDeliveryState: 'Mail App / Link Fallback',
                emailDeliveryDetail: 'Use "Email App" or copy the private link.',
              }
            : i
        ),
      }));
    }
  };

  const handleResendInviteEmail = (inviteId: string) => {
    const inv = state.invitations.find((i) => i.id === inviteId);
    if (!inv || inv.status !== 'Sent') return;
    void dispatchInviteEmail(inv);
  };

  const handleSuperAdminRegisterHospital = (payload: {
    name: string;
    category: Organisation['category'];
    city: string;
    province: string;
    registrationNumber: string;
    handlerName: string;
    handlerEmail: string;
  }): { ok: boolean; message: string; token?: string } => {
    if (state.accounts.some((a) => a.email.toLowerCase() === payload.handlerEmail.trim().toLowerCase())) {
      return { ok: false, message: 'A user account with that handler email already exists.' };
    }
    const orgId = `org-${Date.now()}`;
    const accId = `acc-${Date.now()}`;
    const token = `MF-HOSP-${Math.floor(100000 + Math.random() * 899999)}`;

    const newOrg: Organisation = {
      id: orgId,
      name: payload.name.trim(),
      category: payload.category,
      city: payload.city.trim(),
      province: payload.province.trim(),
      registrationNumber: payload.registrationNumber.trim(),
      contactEmail: payload.handlerEmail.trim(),
      status: 'Active',
      facilitiesCount: 1,
      subscriptionPlan:
        payload.category === 'Rural Health Centre' ? 'Rural Offline-First Tier' : 'Enterprise Institutional Plan',
      subscriptionStatus: 'Current',
      monthlyFeeUsd: payload.category === 'Rural Health Centre' ? 120 : 650,
    };

    const handlerAccount: RegisteredAccount = {
      id: accId,
      email: payload.handlerEmail.trim(),
      password: '',
      fullName: payload.handlerName.trim(),
      role: 'org_admin',
      title: 'Primary Hospital Handler',
      registrationNo: `ADM-${Math.floor(1000 + Math.random() * 9000)}`,
      organisationId: orgId,
      organisationName: newOrg.name,
      facilityName: `${newOrg.city} Main Facility`,
      department: 'Executive Administration',
      status: 'Invited',
      createdAt: new Date().toISOString().slice(0, 10),
    };

    const invite: InvitationRecord = {
      id: `inv-${Date.now()}`,
      token,
      accountId: accId,
      email: handlerAccount.email,
      recipientName: handlerAccount.fullName,
      role: 'org_admin',
      roleTitle: handlerAccount.title,
      organisationId: orgId,
      organisationName: newOrg.name,
      invitedByName: persona.name,
      invitedByRole: 'Platform Super Admin',
      kind: 'Hospital Primary Handler',
      status: 'Sent',
      sentAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      emailDeliveryState: 'Sending...',
    };

    setState((prev) => ({
      ...prev,
      organisations: [newOrg, ...prev.organisations],
      accounts: [handlerAccount, ...prev.accounts],
      invitations: [invite, ...prev.invitations],
      auditLogs: [
        makeAudit(
          'HOSPITAL_REGISTERED_BY_SUPER_ADMIN',
          `${newOrg.name} -> Login link emailed to ${handlerAccount.email}`
        ),
        ...prev.auditLogs,
      ],
    }));

    void dispatchInviteEmail(invite);

    return {
      ok: true,
      token,
      message: `Registered ${newOrg.name} and dispatched primary handler login link to ${handlerAccount.email}.`,
    };
  };

  const handleSuperAdminAddHandler = (payload: {
    organisationId: string;
    fullName: string;
    email: string;
    title: string;
  }): { ok: boolean; message: string; token?: string } => {
    const org = state.organisations.find((o) => o.id === payload.organisationId);
    if (!org) return { ok: false, message: 'Hospital/clinic not found.' };
    if (state.accounts.some((a) => a.email.toLowerCase() === payload.email.trim().toLowerCase())) {
      return { ok: false, message: 'A user account with this email already exists.' };
    }
    const accId = `acc-${Date.now()}`;
    const token = `MF-COH-${Math.floor(100000 + Math.random() * 899999)}`;

    const newHandler: RegisteredAccount = {
      id: accId,
      email: payload.email.trim(),
      password: '',
      fullName: payload.fullName.trim(),
      role: 'org_admin',
      title: payload.title.trim() || 'Additional Hospital Handler',
      registrationNo: `ADM-${Math.floor(1000 + Math.random() * 9000)}`,
      organisationId: org.id,
      organisationName: org.name,
      facilityName: `${org.city} Main Facility`,
      department: 'Executive Administration',
      status: 'Invited',
      createdAt: new Date().toISOString().slice(0, 10),
    };

    const invite: InvitationRecord = {
      id: `inv-${Date.now()}`,
      token,
      accountId: accId,
      email: newHandler.email,
      recipientName: newHandler.fullName,
      role: 'org_admin',
      roleTitle: newHandler.title,
      organisationId: org.id,
      organisationName: org.name,
      invitedByName: persona.name,
      invitedByRole: 'Platform Super Admin',
      kind: 'Additional Hospital Handler',
      status: 'Sent',
      sentAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      emailDeliveryState: 'Sending...',
    };

    setState((prev) => ({
      ...prev,
      accounts: [newHandler, ...prev.accounts],
      invitations: [invite, ...prev.invitations],
      auditLogs: [
        makeAudit('COHANDLER_ADDED_BY_SUPER_ADMIN', `${newHandler.fullName} added to ${org.name}`),
        ...prev.auditLogs,
      ],
    }));

    void dispatchInviteEmail(invite);

    return {
      ok: true,
      token,
      message: `Approved & added ${newHandler.fullName} as handler for ${org.name}. Login link sent to ${newHandler.email}.`,
    };
  };

  const handleRequestAdditionalHandler = (payload: {
    organisationId: string;
    fullName: string;
    email: string;
    title: string;
  }): { ok: boolean; message: string } => {
    const org = state.organisations.find((o) => o.id === payload.organisationId);
    if (!org) return { ok: false, message: 'Hospital/clinic not found.' };
    if (state.accounts.some((a) => a.email.toLowerCase() === payload.email.trim().toLowerCase())) {
      return { ok: false, message: 'A user account with this email already exists.' };
    }
    const accId = `acc-${Date.now()}`;
    const token = `MF-COH-${Math.floor(100000 + Math.random() * 899999)}`;

    const pendingAcc: RegisteredAccount = {
      id: accId,
      email: payload.email.trim(),
      password: '',
      fullName: payload.fullName.trim(),
      role: 'org_admin',
      title: payload.title.trim() || 'Co-Handler',
      registrationNo: `ADM-${Math.floor(1000 + Math.random() * 9000)}`,
      organisationId: org.id,
      organisationName: org.name,
      facilityName: `${org.city} Main Facility`,
      department: 'Executive Administration',
      status: 'Pending Super Admin Approval',
      createdAt: new Date().toISOString().slice(0, 10),
    };

    const invite: InvitationRecord = {
      id: `inv-${Date.now()}`,
      token,
      accountId: accId,
      email: pendingAcc.email,
      recipientName: pendingAcc.fullName,
      role: 'org_admin',
      roleTitle: pendingAcc.title,
      organisationId: org.id,
      organisationName: org.name,
      invitedByName: persona.name,
      invitedByRole: 'Hospital Handler',
      kind: 'Additional Hospital Handler',
      status: 'Pending Super Admin Approval',
      sentAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };

    setState((prev) => ({
      ...prev,
      accounts: [pendingAcc, ...prev.accounts],
      invitations: [invite, ...prev.invitations],
      auditLogs: [
        makeAudit(
          'COHANDLER_APPROVAL_REQUESTED',
          `${pendingAcc.fullName} requested for ${org.name}`,
          'Flagged'
        ),
        ...prev.auditLogs,
      ],
    }));

    return {
      ok: true,
      message: `Request sent to Central Administration to approve ${pendingAcc.fullName} for ${org.name}.`,
    };
  };

  const handleSuperAdminApproveCoHandler = (inviteId: string, approve: boolean) => {
    const inv = state.invitations.find((i) => i.id === inviteId);
    if (!inv) return;

    if (approve) {
      const approvedInv: InvitationRecord = {
        ...inv,
        status: 'Sent',
        sentAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        emailDeliveryState: 'Sending...',
      };
      setState((prev) => ({
        ...prev,
        invitations: prev.invitations.map((i) => (i.id === inviteId ? approvedInv : i)),
        accounts: prev.accounts.map((a) =>
          a.id === inv.accountId ? { ...a, status: 'Invited' } : a
        ),
        auditLogs: [
          makeAudit(
            'COHANDLER_APPROVED_BY_SUPER_ADMIN',
            `${inv.recipientName} approved for ${inv.organisationName} · Login link sent`
          ),
          ...prev.auditLogs,
        ],
      }));
      void dispatchInviteEmail(approvedInv);
      notify(`Approved ${inv.recipientName} and dispatched login link to ${inv.email}.`);
    } else {
      setState((prev) => ({
        ...prev,
        invitations: prev.invitations.map((i) =>
          i.id === inviteId ? { ...i, status: 'Revoked' } : i
        ),
        accounts: prev.accounts.map((a) =>
          a.id === inv.accountId ? { ...a, status: 'Suspended' } : a
        ),
        auditLogs: [
          makeAudit('COHANDLER_REQUEST_DECLINED', `${inv.recipientName} (${inv.organisationName})`, 'Flagged'),
          ...prev.auditLogs,
        ],
      }));
      notify(`Declined additional handler request for ${inv.recipientName}.`);
    }
  };

  const handleInviteStaffMember = (payload: {
    organisationId: string;
    fullName: string;
    email: string;
    role: Exclude<UserRole, 'patient' | 'super_admin' | 'org_admin'>;
    registrationNo: string;
    department: string;
  }): { ok: boolean; message: string; token?: string } => {
    const org = state.organisations.find((o) => o.id === payload.organisationId);
    if (!org) return { ok: false, message: 'Hospital/clinic not found.' };
    if (state.accounts.some((a) => a.email.toLowerCase() === payload.email.trim().toLowerCase())) {
      return { ok: false, message: 'A user account with this work email already exists.' };
    }

    const titleMap: Record<Exclude<UserRole, 'patient' | 'super_admin' | 'org_admin'>, string> = {
      clinician: 'Medical Practitioner / Clinician',
      pharmacist: 'Registered Pharmacist',
      lab_scientist: 'Medical Laboratory Scientist',
      billing_officer: 'Billing & Medical Aid Officer',
    };

    const accId = `acc-${Date.now()}`;
    const token = `MF-STF-${Math.floor(100000 + Math.random() * 899999)}`;

    const staffAccount: RegisteredAccount = {
      id: accId,
      email: payload.email.trim(),
      password: '',
      fullName: payload.fullName.trim(),
      role: payload.role,
      title: titleMap[payload.role],
      registrationNo: payload.registrationNo.trim(),
      organisationId: org.id,
      organisationName: org.name,
      facilityName: `${org.city} Main Facility`,
      department: payload.department.trim() || 'General Care',
      status: 'Invited',
      createdAt: new Date().toISOString().slice(0, 10),
    };

    const invite: InvitationRecord = {
      id: `inv-${Date.now()}`,
      token,
      accountId: accId,
      email: staffAccount.email,
      recipientName: staffAccount.fullName,
      role: staffAccount.role,
      roleTitle: staffAccount.title,
      organisationId: org.id,
      organisationName: org.name,
      invitedByName: persona.name,
      invitedByRole: persona.role === 'super_admin' ? 'Platform Super Admin' : 'Hospital Handler',
      kind: 'Hospital Staff Member',
      status: 'Sent',
      sentAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      emailDeliveryState: 'Sending...',
    };

    setState((prev) => ({
      ...prev,
      accounts: [staffAccount, ...prev.accounts],
      invitations: [invite, ...prev.invitations],
      auditLogs: [
        makeAudit(
          'STAFF_LOGIN_LINK_SENT',
          `${staffAccount.fullName} (${staffAccount.title}) -> ${org.name}`
        ),
        ...prev.auditLogs,
      ],
    }));

    void dispatchInviteEmail(invite);

    return {
      ok: true,
      token,
      message: `Registered ${staffAccount.fullName} at ${org.name} and dispatched login link to ${staffAccount.email}.`,
    };
  };

  const handleRevokeInvitation = (inviteId: string) => {
    const inv = state.invitations.find((i) => i.id === inviteId);
    if (!inv) return;
    setState((prev) => ({
      ...prev,
      invitations: prev.invitations.map((i) => (i.id === inviteId ? { ...i, status: 'Revoked' } : i)),
      accounts: prev.accounts.map((a) => (a.id === inv.accountId ? { ...a, status: 'Suspended' } : a)),
      auditLogs: [makeAudit('INVITE_LINK_REVOKED', `${inv.email} (${inv.token})`, 'Flagged'), ...prev.auditLogs],
    }));
    notify(`Revoked login link for ${inv.email}.`);
  };

  const handleSyncOfflineQueue = () => {
    setState((prev) => ({
      ...prev,
      offlineQueue: prev.offlineQueue.map((item) =>
        item.status === 'Queued Locally' ? { ...item, status: 'Synced' } : item
      ),
      auditLogs: [
        makeAudit('OFFLINE_IDEMPOTENT_SYNC', 'Synchronised non-conflicting offline drafts'),
        ...prev.auditLogs,
      ],
    }));
    notify('Saved offline drafts synced safely.');
  };

  const handleResolveOfflineConflict = (
    id: string,
    resolution: 'Keep Server Signed Record' | 'Convert to Addendum'
  ) => {
    setState((prev) => ({
      ...prev,
      offlineQueue: prev.offlineQueue.map((item) =>
        item.id === id
          ? {
              ...item,
              status: 'Synced',
              conflictNote: `Resolved: ${resolution}`,
            }
          : item
      ),
      auditLogs: [
        makeAudit('OFFLINE_CONFLICT_RESOLVED', `${id} · ${resolution}`),
        ...prev.auditLogs,
      ],
    }));
    notify(`Conflict resolved (${resolution}).`);
  };

  const handleBookPatientAppointment = (
    patientId: string,
    department: string,
    dateStr: string,
    reason: string
  ) => {
    const patient = state.patients.find((p) => p.id === patientId) ?? state.patients[0];
    const entry: QueueEntry = {
      id: `q-${Date.now()}`,
      ticketNumber: `APT-${String(30 + state.queue.length)}`,
      patientId: patient.id,
      patientName: patient.fullName,
      mrn: patient.mrn,
      department,
      assignedClinician: 'Dr. Tendai Moyo',
      arrivalType: 'Booked Appointment',
      priority: 'Green — Routine',
      status: 'Waiting Triage',
      checkInTime: dateStr,
      waitMinutes: 0,
      chiefComplaint: reason,
    };
    setState((prev) => ({
      ...prev,
      queue: [entry, ...prev.queue],
      auditLogs: [makeAudit('PATIENT_PORTAL_APPOINTMENT', `${department} on ${dateStr}`), ...prev.auditLogs],
    }));
  };

  const handleResetDemo = () => {
    setState(INITIAL_MEDFLOW_STATE);
    localStorage.removeItem(STATE_STORAGE_KEY);
    notify('Platform dataset restored to baseline.');
  };

  const canQuickSearch = currentAccount.role === 'clinician' || currentAccount.role === 'org_admin';
  const liveAnnouncements = state.announcements.filter(
    (a) => a.active && !dismissedAnnouncementIds.includes(a.id)
  );

  return (
    <div className="min-h-screen flex bg-[#F7F8FA] dark:bg-[#070D17] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/60 lg:hidden"
        />
      )}

      {/* Left Architectural Navigation Rail — Strictly Role-Scoped */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 border-r border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B1322] flex flex-col justify-between transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 space-y-6 overflow-y-auto">
          {/* Brand Lockup — Theme-aware Logo */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setActiveSection(navItems[0].id)}
              className="flex items-center gap-3 text-left cursor-pointer"
            >
              <BrandLogo theme={resolvedTheme} size="md" />
              <div>
                <div className="font-display font-bold text-base tracking-tight text-slate-900 dark:text-slate-50 leading-none">
                  MedFlow ZW
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  {currentAccount.role === 'super_admin' ? 'Central Control Centre' : currentAccount.title}
                </div>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Close navigation"
            >
              <RiCloseLine className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Role-Locked Navigation */}
          <nav className="space-y-1" aria-label="MedFlow Modules">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = resolvedSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-teal-700 dark:text-teal-400' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Verified User Identity & Sign Out Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <div className="space-y-0.5">
            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
              {currentAccount.fullName}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {currentAccount.organisationName}
            </div>
            <div className="text-[11px] font-mono text-teal-700 dark:text-teal-400 truncate">
              {currentAccount.registrationNo}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <RiLogoutBoxRLine className="w-3.5 h-3.5" aria-hidden="true" />
            Sign Out
          </button>

          {currentAccount.role === 'super_admin' && (
            <button
              type="button"
              onClick={handleResetDemo}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-[11px] font-medium rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
            >
              <RiRefreshLine className="w-3 h-3" aria-hidden="true" />
              Reset Baseline Dataset
            </button>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-8 border-b border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-[#0B1322]/90 backdrop-blur-md flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
              aria-label="Open navigation menu"
            >
              <RiMenuLine className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 truncate">
              <span className="hidden sm:inline font-medium text-slate-700 dark:text-slate-200">
                {persona.organisationName}
              </span>
              <span className="hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="font-medium text-slate-900 dark:text-slate-100 truncate">{sectionLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {canQuickSearch && (
              <button
                type="button"
                onClick={() => setCommandSearchOpen(true)}
                className="inline-flex items-center gap-2 px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RiSearchLine className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Find Patient</span>
                <kbd className="hidden md:inline-flex items-center gap-0.5 font-mono text-[10px] text-slate-400">
                  <RiCommandLine className="w-2.5 h-2.5" aria-hidden="true" />K
                </kbd>
              </button>
            )}

            {currentAccount.role !== 'patient' && currentAccount.role !== 'super_admin' && (
              <button
                type="button"
                onClick={() => {
                  setIsOffline((prev) => {
                    const next = !prev;
                    notify(
                      next
                        ? 'Offline mode active: drafts stored locally.'
                        : 'Network restored: online validation ready.'
                    );
                    return next;
                  });
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isOffline
                    ? 'border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title="Simulate Low-Connectivity Offline Mode"
              >
                {isOffline ? (
                  <RiWifiOffLine className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <RiWifiLine className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{isOffline ? 'Offline' : 'Online'}</span>
              </button>
            )}

            <ThemeSelector preference={themePreference} onChange={setThemePreference} compact />
          </div>
        </header>

        {/* Active Module Viewport with Fluid Motion Transitions */}
        <main className="flex-1 p-4 sm:p-8 max-w-[1440px] w-full mx-auto space-y-5">
          {liveAnnouncements.length > 0 && (
            <div className="space-y-2">
              {liveAnnouncements.slice(0, 2).map((ann) => (
                <div
                  key={ann.id}
                  className="px-4 py-3 rounded-xl border border-teal-200 dark:border-teal-900/70 bg-teal-50/60 dark:bg-teal-950/30 flex items-start justify-between gap-3 text-xs"
                >
                  <div className="flex items-start gap-2.5">
                    <RiMegaphoneLine className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="font-semibold text-slate-900 dark:text-slate-50">{ann.title}</span>{' '}
                      <span className="text-slate-600 dark:text-slate-300">— {ann.message}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDismissedAnnouncementIds((prev) => [...prev, ann.id])}
                    className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer shrink-0"
                    aria-label="Dismiss announcement"
                  >
                    <RiCloseLine className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={resolvedSection}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {resolvedSection === 'overview' && (
                <OverviewView
                  state={state}
                  persona={persona}
                  isOffline={isOffline}
                  onNavigate={setActiveSection}
                  onTriggerBreakGlass={() => {
                    setSelectedEhrPatientId('pat-2');
                    setActiveSection('ehr');
                  }}
                />
              )}

              {resolvedSection === 'patients' && (
                <PatientRegistryView
                  patients={state.patients}
                  isOffline={isOffline}
                  onRegisterPatient={handleRegisterPatient}
                  onMergeDuplicate={handleMergeDuplicate}
                  onSeparateDuplicate={handleSeparateDuplicate}
                  onToggleConsent={handleToggleConsent}
                  onOpenEhrForPatient={(patientId) => {
                    setSelectedEhrPatientId(patientId);
                    setActiveSection('ehr');
                  }}
                />
              )}

              {resolvedSection === 'triage' && (
                <TriageQueueView
                  queue={state.queue}
                  patients={state.patients}
                  onCheckInPatient={handleCheckInPatient}
                  onUpdateQueueItem={handleUpdateQueueItem}
                  onOpenEhr={(patientId) => {
                    setSelectedEhrPatientId(patientId);
                    setActiveSection('ehr');
                  }}
                />
              )}

              {resolvedSection === 'ehr' && (
                <EhrClinicalView
                  patients={state.patients}
                  encounters={state.encounters}
                  selectedPatientId={selectedEhrPatientId}
                  persona={persona}
                  isOffline={isOffline}
                  breakGlassUnlockedIds={state.breakGlassUnlockedIds}
                  onSelectPatient={setSelectedEhrPatientId}
                  onCreateEncounter={handleCreateEncounter}
                  onSignEncounter={handleSignEncounter}
                  onAmendEncounter={handleAmendEncounter}
                  onRequestBreakGlass={handleRequestBreakGlass}
                  onCreatePrescriptionQuick={handleCreatePrescriptionQuick}
                />
              )}

              {resolvedSection === 'pharmacy_lab' && (
                <PharmacyLabView
                  prescriptions={state.prescriptions}
                  inventory={state.inventory}
                  stockLedger={state.stockLedger}
                  labOrders={state.labOrders}
                  initialTab={currentAccount.role === 'lab_scientist' ? 'lab' : 'pharmacy'}
                  onDispensePrescription={handleDispensePrescription}
                  onCancelPrescription={handleCancelPrescription}
                  onReceiveStock={handleReceiveStock}
                  onValidateLabOrder={handleValidateLabOrder}
                  onAdvanceLabStatus={handleAdvanceLabStatus}
                />
              )}

              {resolvedSection === 'wards_billing' && (
                <WardsBillingView
                  beds={state.beds}
                  invoices={state.invoices}
                  patients={state.patients}
                  initialTab={currentAccount.role === 'clinician' ? 'wards' : 'billing'}
                  onAdmitPatientToBed={handleAdmitPatientToBed}
                  onUpdateBedStatus={handleUpdateBedStatus}
                  onCreateInvoice={handleCreateInvoice}
                  onRecordPayment={handleRecordPayment}
                  onSubmitMedicalAidClaim={handleSubmitMedicalAidClaim}
                />
              )}

              {resolvedSection === 'interoperability' && (
                <InteroperabilityGovernanceView
                  referrals={state.referrals}
                  organisations={state.organisations}
                  auditLogs={state.auditLogs}
                  offlineQueue={state.offlineQueue}
                  patients={state.patients}
                  isOffline={isOffline}
                  onToggleOffline={() => setIsOffline((v) => !v)}
                  onCreateReferral={handleCreateReferral}
                  onUpdateReferralStatus={handleUpdateReferralStatus}
                  onSyncOfflineQueue={handleSyncOfflineQueue}
                  onResolveOfflineConflict={handleResolveOfflineConflict}
                />
              )}

              {resolvedSection === 'facility_staff' && (
                <FacilityStaffView
                  persona={persona}
                  accounts={state.accounts}
                  invitations={state.invitations}
                  onInviteStaffMember={handleInviteStaffMember}
                  onRequestAdditionalHandler={handleRequestAdditionalHandler}
                  onRevokeInvitation={handleRevokeInvitation}
                  onResendInviteEmail={handleResendInviteEmail}
                  onUpdateAccountStatus={handleUpdateAccountStatus}
                  onOpenLoginLinkForTesting={handleOpenLoginLinkForTesting}
                />
              )}

              {resolvedSection === 'patient_portal' && (
                <PatientPortalView
                  state={state}
                  activePatientId={currentAccount.patientId}
                  onToggleConsent={handleToggleConsent}
                  onBookAppointment={handleBookPatientAppointment}
                />
              )}

              {(resolvedSection === 'super_admin_overview' ||
                resolvedSection === 'super_admin_orgs' ||
                resolvedSection === 'super_admin_staff' ||
                resolvedSection === 'super_admin_health' ||
                resolvedSection === 'super_admin_comms' ||
                resolvedSection === 'super_admin_security' ||
                resolvedSection === 'super_admin_seo') && (
                <SuperAdminConsoleView
                  activeSubSection={resolvedSection}
                  adminBearerToken={adminBearerToken}
                  organisations={state.organisations}
                  accounts={state.accounts}
                  invitations={state.invitations}
                  auditLogs={state.auditLogs}
                  announcements={state.announcements}
                  maintenanceMode={state.maintenanceMode}
                  registrationsPaused={state.registrationsPaused}
                  onNavigate={setActiveSection}
                  onSuperAdminRegisterHospital={handleSuperAdminRegisterHospital}
                  onSuperAdminAddHandler={handleSuperAdminAddHandler}
                  onSuperAdminApproveCoHandler={handleSuperAdminApproveCoHandler}
                  onSuperAdminInviteStaff={handleInviteStaffMember}
                  onUpdateOrganisationStatus={handleUpdateOrganisationStatus}
                  onUpdateAccountStatus={handleUpdateAccountStatus}
                  onRevokeInvitation={handleRevokeInvitation}
                  onResendInviteEmail={handleResendInviteEmail}
                  onOpenLoginLinkForTesting={handleOpenLoginLinkForTesting}
                  onCreateAnnouncement={handleCreateAnnouncement}
                  onToggleAnnouncement={handleToggleAnnouncement}
                  onToggleMaintenanceMode={handleToggleMaintenanceMode}
                  onToggleRegistrationsPaused={handleToggleRegistrationsPaused}
                  onForceRevokeNonAdminSessions={handleForceRevokeNonAdminSessions}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Global Command Search Modal (Clinician / Facility Admin only) */}
      <AnimatePresence>
        {commandSearchOpen && canQuickSearch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={() => setCommandSearchOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/60 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] overflow-hidden shadow-xl"
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
                <RiSearchLine className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <input
                  type="text"
                  autoFocus
                  value={commandQuery}
                  onChange={(e) => setCommandQuery(e.target.value)}
                  placeholder="Find patient by name, MRN, or ID..."
                  className="flex-1 bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setCommandSearchOpen(false)}
                  className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  ESC
                </button>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 max-h-80 overflow-y-auto">
                {searchResults.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSelectedEhrPatientId(p.id);
                      setActiveSection(currentAccount.role === 'clinician' ? 'ehr' : 'patients');
                      setCommandSearchOpen(false);
                      setCommandQuery('');
                    }}
                    className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-medium text-slate-900 dark:text-slate-100">{p.fullName}</div>
                      <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {p.mrn} · {p.identityType}
                      </div>
                    </div>
                    <span className="text-xs font-medium text-teal-700 dark:text-teal-400">Open</span>
                  </button>
                ))}
                {searchResults.length === 0 && (
                  <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                    No matching patient records found.
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action Feedback Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.16 }}
            className="fixed bottom-5 right-5 z-50 max-w-sm px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium flex items-center gap-2.5 shadow-lg"
          >
            <RiFileList3Line className="w-4 h-4 text-teal-400 dark:text-teal-700 shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
