import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Link2,
  MailCheck,
  Moon,
  ShieldCheck,
  Sun,
  User,
} from 'lucide-react';
import {
  IdentityType,
  InvitationRecord,
  PatientRecord,
  RegisteredAccount,
  ThemeMode,
} from '../types/medflow';
import { BrandLogo } from './BrandLogo';
import { SafeImage } from './SafeImage';

interface AuthGatewayViewProps {
  theme: ThemeMode;
  accounts: RegisteredAccount[];
  invitations: InvitationRecord[];
  initialInviteToken?: string | null;
  onClearInitialInviteToken?: () => void;
  onToggleTheme: () => void;
  onLoginSuccess: (account: RegisteredAccount) => void;
  onRegisterPatientAccount: (account: RegisteredAccount, patient: PatientRecord) => void;
  onAcceptInvitation: (token: string, password: string) => { ok: boolean; message?: string };
}

const HERO_IMG = '/src/assets/images/hero_zimbabwe_clinic_1797226540608.jpg';

export const AuthGatewayView: React.FC<AuthGatewayViewProps> = ({
  theme,
  accounts,
  invitations,
  initialInviteToken,
  onClearInitialInviteToken,
  onToggleTheme,
  onLoginSuccess,
  onRegisterPatientAccount,
  onAcceptInvitation,
}) => {
  const initialPath = typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') || '/' : '/';
  const [publicTopic, setPublicTopic] = useState<'overview' | 'patients' | 'hospitals' | 'interoperability' | 'about'>(() => {
    if (initialPath === '/patients') return 'patients';
    if (initialPath === '/hospitals') return 'hospitals';
    if (initialPath === '/interoperability') return 'interoperability';
    if (initialPath === '/about') return 'about';
    return 'overview';
  });

  const [authTab, setAuthTab] = useState<'register' | 'signin' | 'invite'>(
    initialInviteToken ? 'invite' : initialPath === '/hospitals' ? 'invite' : 'register'
  );

  // Sign-In state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Invite Login Link Activation state
  const [inviteTokenInput, setInviteTokenInput] = useState(initialInviteToken ?? '');
  const [invitePassword, setInvitePassword] = useState('');
  const [inviteConfirmPassword, setInviteConfirmPassword] = useState('');

  // Patient Registration state (Public sign-up is strictly Patients only)
  const [patName, setPatName] = useState('');
  const [patEmail, setPatEmail] = useState('');
  const [patPassword, setPatPassword] = useState('');
  const [patDob, setPatDob] = useState('1995-04-12');
  const [patSex, setPatSex] = useState<'Female' | 'Male' | 'Unspecified'>('Female');
  const [patIdType, setPatIdType] = useState<IdentityType>('Zimbabwe National ID');
  const [patIdNumber, setPatIdNumber] = useState('');
  const [patPhone, setPatPhone] = useState('+263 77 ');

  useEffect(() => {
    if (initialInviteToken) {
      setInviteTokenInput(initialInviteToken);
      setAuthTab('invite');
      setAuthError(null);
    }
  }, [initialInviteToken]);

  const selectPublicRoute = (
    topic: 'overview' | 'patients' | 'hospitals' | 'interoperability' | 'about',
    targetTab?: 'register' | 'signin' | 'invite'
  ) => {
    setPublicTopic(topic);
    if (targetTab) {
      setAuthTab(targetTab);
      setAuthError(null);
    }
    const pathMap = {
      overview: '/',
      patients: '/patients',
      hospitals: '/hospitals',
      interoperability: '/interoperability',
      about: '/about',
    } as const;
    const titleMap = {
      overview: 'MedFlow ZW — Zimbabwe Healthcare EHR, Clinic & Patient Portal',
      patients: 'Patient Registration & Health Portal | MedFlow ZW',
      hospitals: 'Hospital & Clinic Onboarding & Staff Access | MedFlow ZW',
      interoperability: 'HL7 FHIR Referrals, Offline Sync & Audit | MedFlow ZW',
      about: 'About MedFlow ZW — Healthcare Infrastructure by Douglas Kowo',
    } as const;
    const nextPath = pathMap[topic];
    if (typeof window !== 'undefined' && !window.location.search.includes('invite=')) {
      window.history.pushState({}, '', nextPath);
      document.title = titleMap[topic];
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        canonical.setAttribute('href', `${window.location.origin}${nextPath}`);
      }
    }
  };

  useEffect(() => {
    const onPopState = () => {
      const p = window.location.pathname.replace(/\/+$/, '') || '/';
      if (p === '/patients') setPublicTopic('patients');
      else if (p === '/hospitals') setPublicTopic('hospitals');
      else if (p === '/interoperability') setPublicTopic('interoperability');
      else if (p === '/about') setPublicTopic('about');
      else setPublicTopic('overview');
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
        `Your account (${emailMatch.fullName}) has an active email login link waiting. Switch to "Enter via Login Link" to set your password and enter.`
      );
      return;
    }

    if (emailMatch.status === 'Pending Super Admin Approval') {
      setAuthError(
        `This additional hospital handler request for ${emailMatch.organisationName} is awaiting Platform Super Admin approval before a login link is issued.`
      );
      return;
    }

    if (emailMatch.status === 'Suspended') {
      setAuthError('This account is currently suspended. Contact your hospital handler or Platform Super Admin.');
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
    if (invitePassword.length < 6) {
      setAuthError('Please choose a password of at least 6 characters.');
      return;
    }
    if (invitePassword !== inviteConfirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    const result = onAcceptInvitation(matchedInvite.token, invitePassword);
    if (!result.ok) {
      setAuthError(result.message ?? 'Could not activate login link.');
    } else {
      onClearInitialInviteToken?.();
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F7F8FA] dark:bg-[#070D17] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Left Architectural Showcase Column */}
      <div className="lg:w-[45%] relative overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between p-6 sm:p-10 min-h-[320px] lg:min-h-screen bg-white dark:bg-[#0B1322]">
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo theme={theme} size="lg" />
            <div>
              <div className="font-display font-bold text-xl tracking-tight text-slate-900 dark:text-slate-50">
                MedFlow ZW
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Zimbabwe Healthcare Ecosystem
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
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
              {publicTopic === 'patients' && 'Zimbabwe Patient Portal & Self-Registration'}
              {publicTopic === 'hospitals' && 'Hospital Onboarding & Private Email Login Links'}
              {publicTopic === 'interoperability' && 'HL7 FHIR Referrals, Offline Sync & Governance'}
              {publicTopic === 'about' && 'Built for Zimbabwean Healthcare by Douglas Kowo'}
              {publicTopic === 'overview' && 'Patient Portal & Invitation-Only Clinic Access'}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {publicTopic === 'patients' &&
                'Create your citizen health account to access medical visit summaries, active prescriptions, laboratory reports, USD/ZiG statements, and facility data-sharing consent.'}
              {publicTopic === 'hospitals' &&
                'Hospitals and clinics are registered directly by the Platform Super Admin. Approved handlers and clinical staff enter exclusively through private login links emailed to their inbox.'}
              {publicTopic === 'interoperability' &&
                'Connect Harare, Bulawayo, and rural health centres with HL7 FHIR R4 patient referrals, MCAZ-aligned pharmacy tracking, and encrypted local-first offline clinic sync.'}
              {publicTopic === 'about' &&
                'Founded by Douglas Kowo, MedFlow ZW unifies public hospitals, private clinics, pharmacies, diagnostic laboratories, and patients across Zimbabwe under strict privacy governance.'}
              {publicTopic === 'overview' &&
                'Patients can create an account anytime. Hospitals and clinics are registered directly by the Platform Super Admin, and hospital handlers or staff enter strictly through the secure login link sent to their email.'}
            </p>
          </div>
        </div>

        <div className="relative z-10 space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs">
          <div className="grid grid-cols-3 gap-4">
            <a
              href="/patients"
              onClick={(e) => {
                e.preventDefault();
                selectPublicRoute('patients', 'register');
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
                selectPublicRoute('hospitals', 'invite');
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
                selectPublicRoute('interoperability');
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
            <nav aria-label="Public Platform Links" className="flex items-center gap-3">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  selectPublicRoute('about');
                }}
                className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
              >
                About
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
                    <User className="w-4 h-4" />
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Create Password
                      </label>
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={patPassword}
                        onChange={(e) => setPatPassword(e.target.value)}
                        placeholder="Min. 6 characters"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 transition-colors cursor-pointer"
                  >
                    Create Patient Account & Enter Portal
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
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
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full pl-3.5 pr-10 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 transition-colors cursor-pointer"
                  >
                    <KeyRound className="w-4 h-4" />
                    Sign In
                  </button>
                </form>

                {/* Verified Accounts Quick-Fill Helper */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200">
                      <ShieldCheck className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      Fill Active Account (Password: <span className="font-mono">password123</span>)
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      { label: 'Owner & Super Admin (Douglas Kowo)', email: 'superadmin@medflow.zw' },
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
                    <Link2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50">
                      Activate Hospital Handler or Staff Login Link
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                      Paste the login link or token sent to your work email by the Platform Super Admin or your
                      Hospital Handler to set your password and enter.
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
                          <MailCheck className="w-4 h-4" />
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Set Your Password
                        </label>
                        <input
                          type="password"
                          required
                          minLength={6}
                          value={invitePassword}
                          onChange={(e) => setInvitePassword(e.target.value)}
                          placeholder="Min. 6 characters"
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Confirm Password
                        </label>
                        <input
                          type="password"
                          required
                          minLength={6}
                          value={inviteConfirmPassword}
                          onChange={(e) => setInviteConfirmPassword(e.target.value)}
                          placeholder="Repeat password"
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Activate Account & Enter {matchedInvite.organisationName}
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
