import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiCheckboxCircleLine,
  RiErrorWarningLine,
  RiEyeLine,
  RiEyeOffLine,
  RiKey2Line,
  RiLinksLine,
  RiLockLine,
  RiMailCheckLine,
  RiShieldCheckLine,
  RiUserLine,
} from '@remixicon/react';
import {
  IdentityType,
  InvitationRecord,
  PatientRecord,
  RegisteredAccount,
  ThemeMode,
  ThemePreference,
} from '../types/medflow';
import { BrandLogo } from './BrandLogo';
import { HumanePasswordField } from './HumanePasswordField';
import { SafeImage } from './SafeImage';
import { ThemeSelector } from './ThemeSelector';

interface AuthGatewayViewProps {
  themePreference: ThemePreference;
  resolvedTheme: ThemeMode;
  accounts: RegisteredAccount[];
  invitations: InvitationRecord[];
  maintenanceMode: boolean;
  registrationsPaused: boolean;
  initialInviteToken?: string | null;
  onClearInitialInviteToken?: () => void;
  onChangeThemePreference: (pref: ThemePreference) => void;
  onLoginSuccess: (account: RegisteredAccount) => void;
  onAdminSignInSuccess: (token: string, username: string) => void;
  onRegisterPatientAccount: (account: RegisteredAccount, patient: PatientRecord) => void;
  onAcceptInvitation: (token: string, password: string) => { ok: boolean; message?: string };
}

type PublicView =
  | 'overview'
  | 'patients'
  | 'hospitals'
  | 'interoperability'
  | 'about'
  | 'privacy'
  | 'terms'
  | 'admin_login'
  | 'not_found';

interface AdminStatusResponse {
  username: string;
  configured: boolean;
  needsBootstrap: boolean;
  mode: 'env_secret' | 'claimed_runtime' | 'unclaimed';
}

const HERO_IMG = '/src/assets/images/hero_zimbabwe_clinic_1797226540608.jpg';

function resolvePublicViewFromPath(pathname: string): PublicView {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (clean === '/' || clean === '/login') return 'overview';
  if (clean === '/patients') return 'patients';
  if (clean === '/hospitals') return 'hospitals';
  if (clean === '/interoperability') return 'interoperability';
  if (clean === '/about') return 'about';
  if (clean === '/privacy') return 'privacy';
  if (clean === '/terms') return 'terms';
  if (clean === '/admin/login' || clean === '/admin/dashboard') return 'admin_login';
  return 'not_found';
}

export const AuthGatewayView: React.FC<AuthGatewayViewProps> = ({
  themePreference,
  resolvedTheme,
  accounts,
  invitations,
  maintenanceMode,
  registrationsPaused,
  initialInviteToken,
  onClearInitialInviteToken,
  onChangeThemePreference,
  onLoginSuccess,
  onAdminSignInSuccess,
  onRegisterPatientAccount,
  onAcceptInvitation,
}) => {
  const initialPath = typeof window !== 'undefined' ? window.location.pathname : '/';
  const [publicView, setPublicView] = useState<PublicView>(() => resolvePublicViewFromPath(initialPath));

  const [authTab, setAuthTab] = useState<'register' | 'signin' | 'invite'>(
    initialInviteToken
      ? 'invite'
      : initialPath.replace(/\/+$/, '') === '/hospitals'
        ? 'invite'
        : initialPath.replace(/\/+$/, '') === '/login'
          ? 'signin'
          : 'register'
  );

  // Standard user Sign-In state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showSignInPassword, setShowSignInPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Invite Login Link Activation state (single humane password field)
  const [inviteTokenInput, setInviteTokenInput] = useState(initialInviteToken ?? '');
  const [invitePassword, setInvitePassword] = useState('');

  // Patient Registration state (Public sign-up is strictly Patients only)
  const [patName, setPatName] = useState('');
  const [patEmail, setPatEmail] = useState('');
  const [patPassword, setPatPassword] = useState('');
  const [patDob, setPatDob] = useState('1995-04-12');
  const [patSex, setPatSex] = useState<'Female' | 'Male' | 'Unspecified'>('Female');
  const [patIdType, setPatIdType] = useState<IdentityType>('Zimbabwe National ID');
  const [patIdNumber, setPatIdNumber] = useState('');
  const [patPhone, setPatPhone] = useState('+263 77 ');

  // Central Administration (/admin/login) state
  const [adminStatus, setAdminStatus] = useState<AdminStatusResponse | null>(null);
  const [adminUsername, setAdminUsername] = useState('Braai');
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState<string | null>(null);

  // First-login MFA / recovery setup step
  const [pendingAdminToken, setPendingAdminToken] = useState<string | null>(null);
  const [pendingMfaCode, setPendingMfaCode] = useState('');
  const [issuedMfaSample, setIssuedMfaSample] = useState<string | null>(null);
  const [issuedRecoveryCodes, setIssuedRecoveryCodes] = useState<string[]>([]);
  const [mustChangeEnvPassword, setMustChangeEnvPassword] = useState(false);
  const [newAdminPassword, setNewAdminPassword] = useState('');

  useEffect(() => {
    if (initialInviteToken) {
      setInviteTokenInput(initialInviteToken);
      setAuthTab('invite');
      setAuthError(null);
    }
  }, [initialInviteToken]);

  useEffect(() => {
    if (publicView === 'admin_login') {
      fetch('/api/admin/auth/status')
        .then((res) => (res.ok ? res.json() : null))
        .then((data: AdminStatusResponse | null) => {
          if (data) {
            setAdminStatus(data);
            setAdminUsername(data.username || 'Braai');
          }
        })
        .catch(() => {});
    }
  }, [publicView]);

  const navigatePublicRoute = (view: PublicView, targetTab?: 'register' | 'signin' | 'invite') => {
    setPublicView(view);
    setAuthError(null);
    setAdminError(null);
    if (targetTab) {
      setAuthTab(targetTab);
    }
    const pathMap: Record<PublicView, string> = {
      overview: '/',
      patients: '/patients',
      hospitals: '/hospitals',
      interoperability: '/interoperability',
      about: '/about',
      privacy: '/privacy',
      terms: '/terms',
      admin_login: '/admin/login',
      not_found: window.location.pathname,
    };
    const titleMap: Record<PublicView, string> = {
      overview: 'MedFlow ZW — Zimbabwe Healthcare EHR, Clinic & Patient Portal',
      patients: 'Patient Registration & Health Portal | MedFlow ZW',
      hospitals: 'Hospital & Clinic Onboarding & Staff Access | MedFlow ZW',
      interoperability: 'HL7 FHIR Referrals, Offline Sync & Audit | MedFlow ZW',
      about: 'About MedFlow ZW — Zimbabwe Healthcare Platform',
      privacy: 'Privacy Notice (Draft) | MedFlow ZW',
      terms: 'Terms of Service (Draft) | MedFlow ZW',
      admin_login: 'Central Administration Login | MedFlow ZW',
      not_found: 'Page Not Found (404) | MedFlow ZW',
    };
    const nextPath = pathMap[view];
    if (typeof window !== 'undefined' && view !== 'not_found' && !window.location.search.includes('invite=')) {
      window.history.pushState({}, '', nextPath);
      document.title = titleMap[view];
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        canonical.setAttribute('href', `${window.location.origin}${nextPath}`);
      }
    }
  };

  useEffect(() => {
    const onPopState = () => {
      setPublicView(resolvePublicViewFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const normalizedToken = inviteTokenInput.trim().replace(/^.*invite=/i, '');
  const matchedInvite = invitations.find(
    (inv) => inv.token.toLowerCase() === normalizedToken.toLowerCase() && inv.status === 'Sent'
  );

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    const emailMatch = accounts.find(
      (a) => a.email.toLowerCase() === loginEmail.trim().toLowerCase()
    );

    if (!emailMatch) {
      setAuthError('No account found with this email. Patients can register directly, or use your email login link.');
      return;
    }

    if (emailMatch.status === 'Invited') {
      setAuthError(
        `Your account (${emailMatch.fullName}) has an active email login link waiting. Switch to "Login Link" to set your password and enter.`
      );
      return;
    }

    if (emailMatch.status === 'Pending Super Admin Approval') {
      setAuthError(
        `This additional hospital handler request for ${emailMatch.organisationName} is awaiting Central Administration approval before a login link is issued.`
      );
      return;
    }

    if (emailMatch.status === 'Suspended') {
      setAuthError('This account is currently suspended. Contact your hospital handler or Central Administration.');
      return;
    }

    if (emailMatch.password !== loginPassword) {
      setAuthError('Incorrect password. Please try again.');
      return;
    }

    onLoginSuccess(emailMatch);
  };

  const handleQuickFill = (email: string) => {
    setAuthTab('signin');
    setLoginEmail(email);
    setLoginPassword('password123');
    setAuthError(null);
  };

  const handlePatientRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (registrationsPaused) {
      setAuthError('New patient registrations are temporarily paused by Central Administration.');
      return;
    }
    if (patPassword.length < 8) {
      setAuthError('Please choose a password of at least 8 characters.');
      return;
    }
    if (accounts.some((a) => a.email.toLowerCase() === patEmail.trim().toLowerCase())) {
      setAuthError('An account with this email already exists. Please sign in instead.');
      return;
    }
    const patientId = `pat-${Date.now()}`;
    const mrn = `MFZW-${Math.floor(10000 + Math.random() * 89999)}`;
    const mpiId = `MPI-ZW-${Math.floor(1000000 + Math.random() * 8999999)}`;

    const newPatient: PatientRecord = {
      id: patientId,
      mrn,
      mpiId,
      fullName: patName.trim(),
      dateOfBirth: patDob,
      sex: patSex,
      identityType: patIdType,
      identityNumber: patIdNumber.trim() || `TEMP-${Math.floor(1000 + Math.random() * 9000)}`,
      phone: patPhone.trim(),
      address: 'Zimbabwe (Verified at registration)',
      nextOfKin: 'Update in Health Portal',
      bloodGroup: 'Not tested yet',
      allergies: ['None Recorded'],
      chronicProgrammes: [],
      consentInterFacility: true,
      consentSmsReminders: true,
      facilityId: 'org-pari',
      registeredAt: new Date().toISOString().slice(0, 10),
    };

    const newAccount: RegisteredAccount = {
      id: `acc-${Date.now()}`,
      email: patEmail.trim(),
      password: patPassword,
      fullName: patName.trim(),
      role: 'patient',
      title: 'Registered Patient',
      registrationNo: mpiId,
      organisationId: 'patient-portal',
      organisationName: 'MedFlow ZW Citizen Portal',
      facilityName: 'Personal Health Record',
      department: 'Patient Self-Service',
      status: 'Active',
      patientId,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    onRegisterPatientAccount(newAccount, newPatient);
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!matchedInvite) {
      setAuthError('Invalid or expired login link token. Check the link sent to your email.');
      return;
    }
    if (invitePassword.length < 8) {
      setAuthError('Please choose a password of at least 8 characters.');
      return;
    }
    const result = onAcceptInvitation(matchedInvite.token, invitePassword);
    if (!result.ok) {
      setAuthError(result.message ?? 'Could not activate login link.');
    } else {
      onClearInitialInviteToken?.();
    }
  };

  const handleAdminBootstrapOrLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError(null);
    setAdminLoading(true);
    try {
      const endpoint = adminStatus?.needsBootstrap ? '/api/admin/auth/bootstrap' : '/api/admin/auth/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'MedFlowZW',
        },
        body: JSON.stringify({
          username: adminUsername.trim(),
          password: adminPassword,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        username?: string;
        requiresMfaSetup?: boolean;
        mustChangePassword?: boolean;
        mfaVerificationCode?: string;
        recoveryCodes?: string[];
        error?: string;
      };
      if (!res.ok || !data.ok || !data.token) {
        setAdminError(data.error || 'Could not authenticate Central Administration credentials.');
        setAdminLoading(false);
        return;
      }

      if (data.requiresMfaSetup) {
        setPendingAdminToken(data.token);
        setIssuedMfaSample(data.mfaVerificationCode ?? null);
        setIssuedRecoveryCodes(data.recoveryCodes ?? []);
        setMustChangeEnvPassword(Boolean(data.mustChangePassword));
        setAdminStatus((prev) => (prev ? { ...prev, needsBootstrap: false, configured: true } : prev));
      } else {
        onAdminSignInSuccess(data.token, data.username || adminUsername.trim());
      }
    } catch {
      setAdminError('Network error while contacting Central Administration authentication service.');
    } finally {
      setAdminLoading(false);
    }
  };

  const handleCompleteAdminMfa = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingAdminToken) return;
    setAdminError(null);
    setAdminLoading(true);
    try {
      const res = await fetch('/api/admin/auth/complete-setup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'MedFlowZW',
          Authorization: `Bearer ${pendingAdminToken}`,
        },
        body: JSON.stringify({
          mfaCode: pendingMfaCode.trim(),
          ...(mustChangeEnvPassword && newAdminPassword ? { newPassword: newAdminPassword } : {}),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setAdminError(data.error || 'Verification failed. Confirm the 6-digit security code.');
        setAdminLoading(false);
        return;
      }
      onAdminSignInSuccess(pendingAdminToken, adminUsername.trim() || 'Braai');
    } catch {
      setAdminError('Network error while confirming security controls.');
    } finally {
      setAdminLoading(false);
    }
  };

  // --- Dedicated Full-Page Legal, Admin Login & 404 Views ---
  if (publicView === 'not_found') {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-[#F7F8FA] dark:bg-[#070D17] text-slate-900 dark:text-slate-100 p-6 sm:p-12">
        <header className="max-w-3xl w-full mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigatePublicRoute('overview')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <BrandLogo theme={resolvedTheme} size="md" />
            <span className="font-display font-bold text-lg">MedFlow ZW</span>
          </button>
          <ThemeSelector preference={themePreference} onChange={onChangeThemePreference} compact />
        </header>

        <main className="max-w-xl w-full mx-auto my-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-8 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <RiErrorWarningLine className="w-4 h-4" aria-hidden="true" />
            HTTP 404 — Page Not Found
          </div>
          <h1 className="text-2xl font-display font-semibold text-slate-900 dark:text-slate-50">
            We couldn&apos;t find that page on MedFlow ZW
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            The link may be outdated, or a private invitation URL may have been typed incorrectly. Search engines receive
            a real <span className="font-mono">404</span> status with <span className="font-mono">noindex</span>.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigatePublicRoute('overview', 'register')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
            >
              <RiArrowLeftLine className="w-4 h-4" aria-hidden="true" />
              Return to MedFlow ZW Home
            </button>
            <button
              type="button"
              onClick={() => navigatePublicRoute('overview', 'invite')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              Enter via Login Link
            </button>
          </div>
        </main>

        <footer className="max-w-3xl w-full mx-auto text-xs text-slate-500 dark:text-slate-400 flex flex-wrap justify-between gap-2">
          <span>MedFlow ZW · Owner: Douglas Kowo</span>
          <div className="flex items-center gap-4">
            <a href="/privacy" onClick={(e) => { e.preventDefault(); navigatePublicRoute('privacy'); }} className="hover:text-teal-600">Privacy</a>
            <a href="/terms" onClick={(e) => { e.preventDefault(); navigatePublicRoute('terms'); }} className="hover:text-teal-600">Terms</a>
          </div>
        </footer>
      </div>
    );
  }

  if (publicView === 'privacy' || publicView === 'terms') {
    const isPrivacy = publicView === 'privacy';
    return (
      <div className="min-h-screen flex flex-col justify-between bg-[#F7F8FA] dark:bg-[#070D17] text-slate-900 dark:text-slate-100 p-6 sm:p-10">
        <header className="max-w-4xl w-full mx-auto flex items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => navigatePublicRoute('overview')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <BrandLogo theme={resolvedTheme} size="md" />
            <div className="text-left">
              <div className="font-display font-bold text-lg leading-none">MedFlow ZW</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Governance &amp; Legal</div>
            </div>
          </button>
          <div className="flex items-center gap-3">
            <ThemeSelector preference={themePreference} onChange={onChangeThemePreference} compact />
            <button
              type="button"
              onClick={() => navigatePublicRoute('overview')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer"
            >
              <RiArrowLeftLine className="w-3.5 h-3.5" aria-hidden="true" />
              Back to Portal
            </button>
          </div>
        </header>

        <main className="max-w-4xl w-full mx-auto my-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-6 sm:p-10 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
            <span className="inline-block px-2.5 py-1 text-[11px] font-medium rounded-md border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300">
              Draft Governance Notice — Pending Formal Zimbabwean Legal Counsel Sign-Off
            </span>
            <h1 className="text-2xl font-display font-semibold text-slate-900 dark:text-slate-50">
              {isPrivacy ? 'Privacy Notice — MedFlow ZW' : 'Terms of Service — MedFlow ZW'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Platform Owner: Douglas Kowo (douglasnkowo3036@gmail.com) · Jurisdiction: Republic of Zimbabwe
            </p>
          </div>

          {isPrivacy ? (
            <div className="space-y-4">
              <section className="space-y-1.5">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  1. Regulatory Alignment
                </h2>
                <p>
                  MedFlow ZW is engineered for alignment with Zimbabwe&apos;s{' '}
                  <strong>Cyber and Data Protection Act [Chapter 12:07]</strong>,{' '}
                  <strong>S.I. 155 of 2024</strong> (Data Protection Licensing &amp; Data Protection Officer rules),
                  and POTRAZ Cyber &amp; Data Protection Guidelines (<strong>CDPG 5 of 2024</strong>). Formal POTRAZ
                  licensing registration and DPO appointment remain prerequisites before live patient production rollout.
                </p>
              </section>
              <section className="space-y-1.5">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  2. Data Categories &amp; Role Separation
                </h2>
                <p>
                  We process patient demographic identifiers, clinical encounter records, prescriptions, laboratory
                  orders, and dual-currency (USD / ZiG) billing invoices. Clinical notes are strictly isolated to
                  credentialed staff at treating facilities unless explicit patient inter-facility sharing consent is
                  granted or a logged emergency break-glass override occurs.
                </p>
              </section>
              <section className="space-y-1.5">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  3. Patient Rights &amp; Contact
                </h2>
                <p>
                  Patients control inter-facility sharing and SMS appointment reminder consent directly inside their
                  Health Portal. Access, correction, or deletion enquiries can be sent to{' '}
                  <a href="mailto:douglasnkowo3036@gmail.com" className="text-teal-700 dark:text-teal-400 underline">
                    douglasnkowo3036@gmail.com
                  </a>
                  .
                </p>
              </section>
            </div>
          ) : (
            <div className="space-y-4">
              <section className="space-y-1.5">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  1. Authorised Platform Use
                </h2>
                <p>
                  MedFlow ZW provides electronic health records, patient portal services, and multi-facility workflow
                  coordination for healthcare organisations and citizens in Zimbabwe. Public registration is strictly for
                  patients; hospitals and clinics are onboarded through Central Administration with verified handler
                  credentials and private email login links.
                </p>
              </section>
              <section className="space-y-1.5">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  2. Clinical Responsibility &amp; Offline Continuity
                </h2>
                <p>
                  Clinical decisions, prescription validation, and laboratory release remain the legal responsibility of
                  practitioners registered with MDPCZ, MCAZ, or the Allied Health Practitioners Council of Zimbabwe. In
                  offline clinic mode, locally queued notes remain drafts until online conflict resolution and clinical
                  sign-off.
                </p>
              </section>
              <section className="space-y-1.5">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  3. Commercial &amp; Consumer Safeguards
                </h2>
                <p>
                  Dual-currency USD and ZiG billing disclosures and institutional service terms are structured for
                  alignment with the Zimbabwe <strong>Consumer Protection Act [Chapter 14:44]</strong>. Do not submit
                  live production patient records until your institution executes a written data processing agreement and
                  server persistence is enabled.
                </p>
              </section>
            </div>
          )}
        </main>

        <footer className="max-w-4xl w-full mx-auto text-xs text-slate-500 dark:text-slate-400 flex flex-wrap justify-between gap-2">
          <span>MedFlow ZW · Owner: Douglas Kowo</span>
          <div className="flex items-center gap-4">
            <a href="/privacy" onClick={(e) => { e.preventDefault(); navigatePublicRoute('privacy'); }} className="hover:text-teal-600">Privacy</a>
            <a href="/terms" onClick={(e) => { e.preventDefault(); navigatePublicRoute('terms'); }} className="hover:text-teal-600">Terms</a>
            <a href="/admin/login" onClick={(e) => { e.preventDefault(); navigatePublicRoute('admin_login'); }} className="hover:text-teal-600">Central Admin</a>
          </div>
        </footer>
      </div>
    );
  }

  if (publicView === 'admin_login') {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-[#F7F8FA] dark:bg-[#070D17] text-slate-900 dark:text-slate-100 p-6 sm:p-10">
        <header className="max-w-2xl w-full mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigatePublicRoute('overview')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <BrandLogo theme={resolvedTheme} size="md" />
            <div className="text-left">
              <div className="font-display font-bold text-lg leading-none">MedFlow ZW</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Central Administration</div>
            </div>
          </button>
          <div className="flex items-center gap-2.5">
            <ThemeSelector preference={themePreference} onChange={onChangeThemePreference} compact />
            <button
              type="button"
              onClick={() => navigatePublicRoute('overview')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer"
            >
              <RiArrowLeftLine className="w-3.5 h-3.5" aria-hidden="true" />
              Public Portal
            </button>
          </div>
        </header>

        <main className="max-w-md w-full mx-auto my-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="w-10 h-10 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center shrink-0">
              <RiLockLine className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-lg font-display font-semibold text-slate-900 dark:text-slate-50">
                Central Administration Sign-In
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                {pendingAdminToken
                  ? 'First-login security setup: verify your one-time MFA code and store recovery codes offline.'
                  : adminStatus?.needsBootstrap
                    ? `First-run setup: claim Central Admin access for identifier "${adminStatus.username}" with a strong passphrase.`
                    : 'Server-authenticated Central Control Centre access. Credentials are verified via scrypt + HMAC Bearer session.'}
              </p>
            </div>
          </div>

          {adminError && (
            <div className="p-3.5 rounded-lg border border-red-300 dark:border-red-900/70 bg-red-50/80 dark:bg-red-950/30 text-xs text-red-700 dark:text-red-300">
              {adminError}
            </div>
          )}

          {!pendingAdminToken ? (
            <form onSubmit={handleAdminBootstrapOrLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Administrator Identifier
                </label>
                <input
                  type="text"
                  required
                  value={adminUsername}
                  onChange={(e) => setAdminUsername(e.target.value)}
                  autoComplete="username"
                  placeholder="Braai"
                  className="w-full px-3.5 py-2 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>

              {adminStatus?.needsBootstrap ? (
                <HumanePasswordField
                  label="Create Central Admin Password / Passphrase"
                  value={adminPassword}
                  onChange={setAdminPassword}
                  minLength={12}
                  placeholder="Minimum 12 characters or 4-word passphrase"
                  helperText="Never hardcoded. Stored as a salted scrypt hash in server memory for this runtime."
                />
              ) : (
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Administrator Password
                  </label>
                  <div className="relative">
                    <input
                      type={showAdminPassword ? 'text' : 'password'}
                      required
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      autoComplete="current-password"
                      placeholder="Enter Central Admin password"
                      className="w-full pl-3.5 pr-10 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowAdminPassword((v) => !v)}
                      aria-label={showAdminPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                    >
                      {showAdminPassword ? <RiEyeOffLine className="w-4 h-4" /> : <RiEyeLine className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={adminLoading}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 disabled:opacity-60 transition-colors cursor-pointer"
              >
                <RiShieldCheckLine className="w-4 h-4" aria-hidden="true" />
                {adminLoading
                  ? 'Verifying...'
                  : adminStatus?.needsBootstrap
                    ? 'Claim Central Admin Access'
                    : 'Authenticate & Continue'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleCompleteAdminMfa} className="space-y-4">
              {issuedMfaSample && (
                <div className="p-3.5 rounded-lg border border-teal-200 dark:border-teal-900/60 bg-teal-50/50 dark:bg-teal-950/25 space-y-2 text-xs">
                  <div className="font-semibold text-teal-900 dark:text-teal-200">
                    One-Time Security Verification &amp; Recovery Bundle
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">
                    Enter verification code <span className="font-mono font-bold">{issuedMfaSample}</span> below to
                    activate your Central Administration session.
                  </p>
                  {issuedRecoveryCodes.length > 0 && (
                    <div className="pt-1">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                        Single-use recovery codes (save securely offline):
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px] text-slate-800 dark:text-slate-200">
                        {issuedRecoveryCodes.map((code) => (
                          <span key={code} className="px-2 py-1 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                            {code}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  6-Digit Verification Code
                </label>
                <input
                  type="text"
                  required
                  value={pendingMfaCode}
                  onChange={(e) => setPendingMfaCode(e.target.value)}
                  placeholder="Enter 6-digit code"
                  className="w-full px-3.5 py-2 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>

              {mustChangeEnvPassword && (
                <HumanePasswordField
                  label="Rotate Initial Bootstrap Password (Recommended)"
                  value={newAdminPassword}
                  onChange={setNewAdminPassword}
                  minLength={12}
                  required={false}
                  placeholder="Leave blank to keep env password, or set a rotated passphrase"
                />
              )}

              <button
                type="submit"
                disabled={adminLoading}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 disabled:opacity-60 transition-colors cursor-pointer"
              >
                <RiCheckboxCircleLine className="w-4 h-4" aria-hidden="true" />
                {adminLoading ? 'Confirming...' : 'Complete Setup & Open Control Centre'}
              </button>
            </form>
          )}
        </main>

        <footer className="max-w-2xl w-full mx-auto text-xs text-slate-500 dark:text-slate-400 flex flex-wrap justify-between gap-2">
          <span>MedFlow ZW · Owner: Douglas Kowo</span>
          <div className="flex items-center gap-4">
            <a href="/privacy" onClick={(e) => { e.preventDefault(); navigatePublicRoute('privacy'); }} className="hover:text-teal-600">Privacy</a>
            <a href="/terms" onClick={(e) => { e.preventDefault(); navigatePublicRoute('terms'); }} className="hover:text-teal-600">Terms</a>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F7F8FA] dark:bg-[#070D17] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Left Architectural Showcase Column */}
      <div className="lg:w-[45%] relative overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between p-6 sm:p-10 min-h-[320px] lg:min-h-screen bg-white dark:bg-[#0B1322]">
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BrandLogo theme={resolvedTheme} size="lg" />
            <div>
              <div className="font-display font-bold text-xl tracking-tight text-slate-900 dark:text-slate-50">
                MedFlow ZW
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Zimbabwe Healthcare Ecosystem
              </div>
            </div>
          </div>

          <ThemeSelector preference={themePreference} onChange={onChangeThemePreference} compact />
        </div>

        <div className="relative z-10 my-8 space-y-6">
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 aspect-[16/9] relative">
            <SafeImage
              src={HERO_IMG}
              alt="Modern Zimbabwe healthcare reception atrium"
              className="w-full h-full object-cover"
              fallbackLabel="MedFlow ZW Clinic Network"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent flex items-end p-5">
              <p className="text-xs sm:text-sm text-white font-medium max-w-md">
                Patient self-service registration, plus invitation-only hospital and clinical staff onboarding.
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <h1 className="text-2xl sm:text-3xl font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
              {publicView === 'patients' && 'Zimbabwe Patient Portal & Self-Registration'}
              {publicView === 'hospitals' && 'Hospital Onboarding & Private Email Login Links'}
              {publicView === 'interoperability' && 'HL7 FHIR Referrals, Offline Sync & Governance'}
              {publicView === 'about' && 'Built for Zimbabwean Healthcare by Douglas Kowo'}
              {publicView === 'overview' && 'Patient Portal & Invitation-Only Clinic Access'}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {publicView === 'patients' &&
                'Create your citizen health account to access medical visit summaries, active prescriptions, laboratory reports, USD/ZiG statements, and facility data-sharing consent.'}
              {publicView === 'hospitals' &&
                'Hospitals and clinics are registered directly by Central Administration. Approved handlers and clinical staff enter exclusively through private login links emailed to their inbox.'}
              {publicView === 'interoperability' &&
                'Connect Harare, Bulawayo, and rural health centres with HL7 FHIR R4 patient referrals, MCAZ-aligned pharmacy tracking, and encrypted local-first offline clinic sync.'}
              {publicView === 'about' &&
                'Founded by Douglas Kowo, MedFlow ZW unifies public hospitals, private clinics, pharmacies, diagnostic laboratories, and patients across Zimbabwe under strict privacy governance.'}
              {publicView === 'overview' &&
                'Patients can create an account anytime. Hospitals and clinics are registered directly by Central Administration, and hospital handlers or staff enter strictly through the secure login link sent to their email.'}
            </p>
          </div>
        </div>

        <div className="relative z-10 space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs">
          <div className="grid grid-cols-3 gap-4">
            <a
              href="/patients"
              onClick={(e) => {
                e.preventDefault();
                navigatePublicRoute('patients', 'register');
              }}
              className="group text-left"
            >
              <div className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
                Patients
              </div>
              <div className="text-slate-500 dark:text-slate-400 mt-0.5">Direct sign-up</div>
            </a>
            <a
              href="/hospitals"
              onClick={(e) => {
                e.preventDefault();
                navigatePublicRoute('hospitals', 'invite');
              }}
              className="group text-left"
            >
              <div className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
                Hospitals
              </div>
              <div className="text-slate-500 dark:text-slate-400 mt-0.5">Added by Super Admin</div>
            </a>
            <a
              href="/interoperability"
              onClick={(e) => {
                e.preventDefault();
                navigatePublicRoute('interoperability');
              }}
              className="group text-left"
            >
              <div className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
                FHIR &amp; Sync
              </div>
              <div className="text-slate-500 dark:text-slate-400 mt-0.5">Offline &amp; referrals</div>
            </a>
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-[11px] text-slate-500 dark:text-slate-400">
            <span>MedFlow ZW · Owner: Douglas Kowo</span>
            <nav aria-label="Public Platform Links" className="flex flex-wrap items-center gap-3">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  navigatePublicRoute('about');
                }}
                className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
              >
                About
              </a>
              <a
                href="/privacy"
                onClick={(e) => {
                  e.preventDefault();
                  navigatePublicRoute('privacy');
                }}
                className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
              >
                Privacy
              </a>
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  navigatePublicRoute('terms');
                }}
                className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
              >
                Terms
              </a>
              <a
                href="/admin/login"
                onClick={(e) => {
                  e.preventDefault();
                  navigatePublicRoute('admin_login');
                }}
                className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
              >
                Central Admin
              </a>
              <a href="/sitemap.xml" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
                Sitemap
              </a>
            </nav>
          </footer>
        </div>
      </div>

      {/* Right Registration, Sign-In & Invite Link Workspace */}
      <div className="flex-1 flex flex-col justify-center p-5 sm:p-10 lg:p-14 overflow-y-auto">
        <div className="w-full max-w-xl mx-auto space-y-6">
          {maintenanceMode && (
            <div className="p-4 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/90 dark:bg-amber-950/40 text-xs text-amber-900 dark:text-amber-200 space-y-1">
              <div className="font-semibold flex items-center gap-1.5">
                <RiErrorWarningLine className="w-4 h-4 shrink-0" aria-hidden="true" />
                Scheduled Maintenance Mode Active
              </div>
              <p className="leading-relaxed">
                Public patient and facility access is temporarily paused while Central Administration performs platform
                maintenance. Authorised administrators can still sign in via{' '}
                <a
                  href="/admin/login"
                  onClick={(e) => {
                    e.preventDefault();
                    navigatePublicRoute('admin_login');
                  }}
                  className="underline font-semibold"
                >
                  Central Admin Login
                </a>
                .
              </p>
            </div>
          )}

          {/* Primary Mode Switch */}
          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setAuthTab('register');
                setAuthError(null);
              }}
              className={`py-2.5 px-2 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                authTab === 'register'
                  ? 'bg-white dark:bg-[#162238] text-slate-900 dark:text-slate-50 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Patient Sign-Up
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab('signin');
                setAuthError(null);
              }}
              className={`py-2.5 px-2 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                authTab === 'signin'
                  ? 'bg-white dark:bg-[#162238] text-slate-900 dark:text-slate-50 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab('invite');
                setAuthError(null);
              }}
              className={`py-2.5 px-2 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                authTab === 'invite'
                  ? 'bg-white dark:bg-[#162238] text-slate-900 dark:text-slate-50 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <span>Login Link</span>
            </button>
          </div>

          {authError && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl border border-red-300 dark:border-red-900/70 bg-red-50/80 dark:bg-red-950/30 text-xs text-red-700 dark:text-red-300 leading-relaxed"
            >
              {authError}
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            {authTab === 'register' && (
              <motion.div
                key="patient-register-panel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-6 space-y-5"
              >
                <div className="flex items-start gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-400 flex items-center justify-center shrink-0">
                    <RiUserLine className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50">
                      Create Your Patient Account
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                      View your visits, prescriptions, lab results, bills, and sharing consent. Medical staff and
                      hospital handlers do not sign up here — they enter via the login link sent to their email.
                    </p>
                  </div>
                </div>

                {registrationsPaused ? (
                  <div className="p-4 rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/30 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                    New patient registrations are temporarily paused by Central Administration. Existing users can
                    still sign in or activate a pending facility login link.
                  </div>
                ) : (
                  <form onSubmit={handlePatientRegister} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={patName}
                          onChange={(e) => setPatName(e.target.value)}
                          placeholder="e.g. Tatenda Moyo"
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Mobile Number
                        </label>
                        <input
                          type="text"
                          required
                          value={patPhone}
                          onChange={(e) => setPatPhone(e.target.value)}
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Identity Document Type
                        </label>
                        <select
                          value={patIdType}
                          onChange={(e) => setPatIdType(e.target.value as IdentityType)}
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                        >
                          <option value="Zimbabwe National ID">Zimbabwe National ID</option>
                          <option value="Foreign Passport">Foreign Passport</option>
                          <option value="Birth Notification (Newborn/Child)">Birth Notification (Child)</option>
                          <option value="Temporary Emergency ID (Unknown)">No ID / Temporary Profile</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                          ID / Passport Number
                        </label>
                        <input
                          type="text"
                          value={patIdNumber}
                          onChange={(e) => setPatIdNumber(e.target.value)}
                          placeholder="Optional if no document yet"
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Date of Birth
                        </label>
                        <input
                          type="date"
                          value={patDob}
                          onChange={(e) => setPatDob(e.target.value)}
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Sex</label>
                        <select
                          value={patSex}
                          onChange={(e) => setPatSex(e.target.value as 'Female' | 'Male' | 'Unspecified')}
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                        >
                          <option value="Female">Female</option>
                          <option value="Male">Male</option>
                          <option value="Unspecified">Unspecified</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={patEmail}
                        onChange={(e) => setPatEmail(e.target.value)}
                        placeholder="you@example.co.zw"
                        autoComplete="email"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                      />
                    </div>

                    <HumanePasswordField
                      label="Create Password"
                      value={patPassword}
                      onChange={setPatPassword}
                      minLength={8}
                    />

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 transition-colors cursor-pointer"
                    >
                      Create Patient Account &amp; Enter Portal
                      <RiArrowRightLine className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </motion.div>
            )}

            {authTab === 'signin' && (
              <motion.div
                key="signin-panel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-6 space-y-6"
              >
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Account Email
                    </label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="Enter your registered email"
                      autoComplete="email"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showSignInPassword ? 'text' : 'password'}
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        className="w-full pl-3.5 pr-10 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignInPassword((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                        aria-label={showSignInPassword ? 'Hide password' : 'Show password'}
                      >
                        {showSignInPassword ? <RiEyeOffLine className="w-4 h-4" /> : <RiEyeLine className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 transition-colors cursor-pointer"
                  >
                    <RiKey2Line className="w-4 h-4" aria-hidden="true" />
                    Sign In
                  </button>
                </form>

                {/* Verified Preview Personas Quick-Fill Helper */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200">
                      <RiShieldCheckLine className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                      Preview Workspace Personas
                    </span>
                    <button
                      type="button"
                      onClick={() => navigatePublicRoute('admin_login')}
                      className="text-[11px] font-medium text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                    >
                      Central Admin Login -&gt;
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      { label: 'Hospital Handler (Nyasha)', email: 'nyasha.admin@parirenyatwa.zw' },
                      { label: 'Doctor (Dr. Tendai Moyo)', email: 'dr.moyo@parirenyatwa.zw' },
                      { label: 'Pharmacist (Pharm. Rudo)', email: 'rudo.pharm@parirenyatwa.zw' },
                      { label: 'Lab Scientist (MLS Tatenda)', email: 'tatenda.lab@mpilo.zw' },
                      { label: 'Billing Officer (Tendekai)', email: 'tendekai@avenues.zw' },
                      { label: 'Patient (Chiedza Mutasa)', email: 'chiedza@medflow.zw' },
                    ].map((acc) => (
                      <button
                        key={acc.email}
                        type="button"
                        onClick={() => handleQuickFill(acc.email)}
                        className="px-3 py-2 text-left rounded-lg border border-slate-200 dark:border-slate-800 hover:border-teal-500/60 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
                      >
                        <div className="text-xs font-medium text-slate-800 dark:text-slate-200">{acc.label}</div>
                        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                          {acc.email}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {authTab === 'invite' && (
              <motion.div
                key="invite-panel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-6 space-y-5"
              >
                <div className="flex items-start gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-400 flex items-center justify-center shrink-0">
                    <RiLinksLine className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50">
                      Activate Hospital Handler or Staff Login Link
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                      Paste the login link or token sent to your work email by Central Administration or your Hospital
                      Handler to set your password and enter.
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Email Login Link or Invite Token
                  </label>
                  <input
                    type="text"
                    value={inviteTokenInput}
                    onChange={(e) => {
                      setInviteTokenInput(e.target.value);
                      setAuthError(null);
                    }}
                    placeholder="e.g. MF-INV-MPILO-904 or full ?invite=... link"
                    className="w-full px-3.5 py-2.5 font-mono text-xs sm:text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>

                {matchedInvite ? (
                  <form onSubmit={handleInviteSubmit} className="space-y-4">
                    <div className="p-4 rounded-xl border border-teal-200 dark:border-teal-900/60 bg-teal-50/50 dark:bg-teal-950/25 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-teal-800 dark:text-teal-300">
                          <RiMailCheckLine className="w-4 h-4" aria-hidden="true" />
                          Verified {matchedInvite.kind} Invitation
                        </span>
                        <span className="font-mono text-slate-500 dark:text-slate-400">{matchedInvite.token}</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-slate-700 dark:text-slate-200">
                        <div>
                          <span className="text-slate-500 dark:text-slate-400">Recipient:</span>{' '}
                          <strong>{matchedInvite.recipientName}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400">Work Email:</span>{' '}
                          <span className="font-mono">{matchedInvite.email}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400">Institution:</span>{' '}
                          <strong>{matchedInvite.organisationName}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400">Assigned Role:</span>{' '}
                          <strong>{matchedInvite.roleTitle}</strong>
                        </div>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                        Issued by {matchedInvite.invitedByName} ({matchedInvite.invitedByRole}) · {matchedInvite.sentAt}
                      </div>
                    </div>

                    <HumanePasswordField
                      label="Set Your Password"
                      value={invitePassword}
                      onChange={setInvitePassword}
                      minLength={8}
                    />

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 transition-colors cursor-pointer"
                    >
                      <RiCheckboxCircleLine className="w-4 h-4" aria-hidden="true" />
                      Activate Account &amp; Enter {matchedInvite.organisationName}
                    </button>
                  </form>
                ) : (
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-1.5 text-xs">
                    <div className="font-semibold text-slate-800 dark:text-slate-200">
                      Private Email Login Links
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                      For security, hospital handler and staff login links are sent privately to each recipient&apos;s
                      email inbox and are never listed publicly here. Click the link in your email or paste your token
                      above to activate your account.
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
