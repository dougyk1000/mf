import React, { useState } from 'react';
import {
  RiCheckboxCircleLine as CheckCircle2,
  RiFileCopyLine as Copy,
  RiExternalLinkLine as ExternalLink,
  RiLinkM as Link2,
  RiMailLine as Mail,
  RiShieldCheckLine as ShieldCheck,
  RiUserAddLine as UserPlus,
  RiGroupLine as Users,
  RiCloseCircleLine as XCircle,
} from '@remixicon/react';
import {
  InvitationRecord,
  PersonaProfile,
  RegisteredAccount,
  UserRole,
} from '../types/medflow';

interface FacilityStaffViewProps {
  persona: PersonaProfile;
  accounts: RegisteredAccount[];
  invitations: InvitationRecord[];
  onInviteStaffMember: (payload: {
    organisationId: string;
    fullName: string;
    email: string;
    role: Exclude<UserRole, 'patient' | 'super_admin' | 'org_admin'>;
    registrationNo: string;
    department: string;
  }) => { ok: boolean; message: string; token?: string };
  onRequestAdditionalHandler: (payload: {
    organisationId: string;
    fullName: string;
    email: string;
    title: string;
  }) => { ok: boolean; message: string };
  onRevokeInvitation: (inviteId: string) => void;
  onResendInviteEmail: (inviteId: string) => void;
  onUpdateAccountStatus: (accountId: string, status: RegisteredAccount['status']) => void;
  onOpenLoginLinkForTesting: (token: string) => void;
}

export const FacilityStaffView: React.FC<FacilityStaffViewProps> = ({
  persona,
  accounts,
  invitations,
  onInviteStaffMember,
  onRequestAdditionalHandler,
  onRevokeInvitation,
  onResendInviteEmail,
  onUpdateAccountStatus,
  onOpenLoginLinkForTesting,
}) => {
  const [activeMode, setActiveMode] = useState<'staff' | 'cohandler'>('staff');

  // Register Staff state
  const [staffName, setStaffName] = useState('');
  const [staffEmail, setStaffEmail] = useState('');
  const [staffRole, setStaffRole] = useState<Exclude<UserRole, 'patient' | 'super_admin' | 'org_admin'>>('clinician');
  const [staffLicence, setStaffLicence] = useState('');
  const [staffDept, setStaffDept] = useState('Outpatient & General Care');

  // Request Additional Handler state
  const [handlerName, setHandlerName] = useState('');
  const [handlerEmail, setHandlerEmail] = useState('');
  const [handlerTitle, setHandlerTitle] = useState('Deputy Hospital Handler');

  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string; token?: string } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const facilityAccounts = accounts.filter(
    (a) => a.organisationId === persona.organisationId && a.role !== 'patient'
  );
  const facilityHandlers = facilityAccounts.filter((a) => a.role === 'org_admin');
  const facilityStaff = facilityAccounts.filter((a) => a.role !== 'org_admin');
  const facilityInvites = invitations.filter((i) => i.organisationId === persona.organisationId);

  const handleInviteStaff = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onInviteStaffMember({
      organisationId: persona.organisationId,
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

  const handleRequestCoHandler = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onRequestAdditionalHandler({
      organisationId: persona.organisationId,
      fullName: handlerName,
      email: handlerEmail,
      title: handlerTitle,
    });
    if (res.ok) {
      setFeedback({ type: 'ok', text: res.message });
      setHandlerName('');
      setHandlerEmail('');
    } else {
      setFeedback({ type: 'err', text: res.message });
    }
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
      `Hello ${invite.recipientName},\n\nYou have been added to ${invite.organisationName} as ${invite.roleTitle}.\n\nOpen your personal login link to set your password and enter:\n${loginUrl}\n\nToken: ${invite.token}`
    );
    return `mailto:${encodeURIComponent(invite.email)}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-teal-700 dark:text-teal-400">{persona.organisationName}</div>
          <h1 className="text-2xl font-display font-semibold text-slate-900 dark:text-slate-50 mt-0.5">
            Hospital Staff & Handlers
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Register staff members for your facility and send them login links, or request an extra co-handler from
            the Platform Super Admin.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0">
          <button
            type="button"
            onClick={() => setActiveMode('staff')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeMode === 'staff'
                ? 'bg-white dark:bg-[#162238] text-slate-900 dark:text-slate-50'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Register Staff Member
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('cohandler')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeMode === 'cohandler'
                ? 'bg-white dark:bg-[#162238] text-slate-900 dark:text-slate-50'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Request Additional Handler
          </button>
        </div>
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
              <ExternalLink className="w-3.5 h-3.5" />
              Preview & Test Login Link
            </button>
          )}
        </div>
      )}

      {/* Action Form: Register Staff OR Request Extra Handler */}
      {activeMode === 'staff' ? (
        <form
          onSubmit={handleInviteStaff}
          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-6 space-y-4"
        >
          <div className="flex items-start gap-3">
            <UserPlus className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                Register & Send Staff Login Link
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Staff members registered here are locked to {persona.organisationName} and receive an email login link
                to set their password and enter.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={staffName}
                onChange={(e) => setStaffName(e.target.value)}
                placeholder="e.g. Dr. Tariro Rusike"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Work Email</label>
              <input
                type="email"
                required
                value={staffEmail}
                onChange={(e) => setStaffEmail(e.target.value)}
                placeholder="staff@hospital.zw"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Staff Role
              </label>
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
                <option value="billing_officer">Billing & Medical Aid Officer</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-end">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Council / Licence Reg. No.
              </label>
              <input
                type="text"
                required
                value={staffLicence}
                onChange={(e) => setStaffLicence(e.target.value)}
                placeholder="e.g. MDPCZ-54012 or PCZ-14022"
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
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              Register & Send Login Link
            </button>
          </div>
        </form>
      ) : (
        <form
          onSubmit={handleRequestCoHandler}
          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-6 space-y-4"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                Request Additional Hospital Handler
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                If {persona.organisationName} needs more than one Hospital Handler, submit their details here. The
                Platform Super Admin must approve and add them before their login link is sent.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5 items-end">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Co-Handler Name
              </label>
              <input
                type="text"
                required
                value={handlerName}
                onChange={(e) => setHandlerName(e.target.value)}
                placeholder="e.g. Farai Chigwedere"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Work Email</label>
              <input
                type="email"
                required
                value={handlerEmail}
                onChange={(e) => setHandlerEmail(e.target.value)}
                placeholder="handler@hospital.zw"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Role Title</label>
              <input
                type="text"
                required
                value={handlerTitle}
                onChange={(e) => setHandlerTitle(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-90 transition-opacity cursor-pointer"
            >
              Submit for Super Admin Approval
            </button>
          </div>
        </form>
      )}

      {/* Sent Login Links & Pending Co-Handler Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                Sent Email Login Links ({facilityInvites.length})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Copy or preview the login link sent to each staff member or handler
              </p>
            </div>
            <Link2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {facilityInvites.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                No login links sent for {persona.organisationName} yet.
              </div>
            ) : (
              facilityInvites.map((inv) => (
                <div
                  key={inv.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {inv.recipientName} · {inv.roleTitle}
                    </div>
                    <div className="font-mono text-slate-500 dark:text-slate-400 truncate">
                      {inv.email} · {inv.kind}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Status:{' '}
                      <span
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
                      </span>{' '}
                      · Token: <span className="font-mono">{inv.token}</span>
                    </div>
                    {inv.emailDeliveryState && (
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        Email: <span className="font-medium text-slate-700 dark:text-slate-300">{inv.emailDeliveryState}</span>
                        {inv.emailDeliveryDetail ? ` — ${inv.emailDeliveryDetail}` : ''}
                      </div>
                    )}
                  </div>

                  {inv.status === 'Sent' && (
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onResendInviteEmail(inv.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        <Mail className="w-3 h-3" />
                        Resend Email
                      </button>
                      <a
                        href={buildMailtoHref(inv)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        Send via Email App
                      </a>
                      <button
                        type="button"
                        onClick={() => copyLink(inv)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        <Copy className="w-3 h-3" />
                        {copiedId === inv.id ? 'Copied' : 'Copy Link'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenLoginLinkForTesting(inv.token)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 font-medium cursor-pointer"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Test Link
                      </button>
                      <button
                        type="button"
                        onClick={() => onRevokeInvitation(inv.id)}
                        className="px-2 py-1.5 rounded-md text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                      >
                        Revoke
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </section>

        {/* Hospital Handlers & Staff Directory */}
        <section className="lg:col-span-5 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                Facility Handlers & Staff ({facilityAccounts.length})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {facilityHandlers.length} handler(s) · {facilityStaff.length} clinical/billing staff
              </p>
            </div>
            <Users className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {facilityAccounts.map((acc) => (
              <div key={acc.id} className="p-4 flex items-center justify-between gap-3 text-xs">
                <div className="min-w-0">
                  <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {acc.fullName}
                    {acc.role === 'org_admin' && (
                      <span className="ml-1.5 text-[11px] font-medium text-teal-700 dark:text-teal-400">
                        (Hospital Handler)
                      </span>
                    )}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 truncate">
                    {acc.title} · {acc.registrationNo}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`font-medium ${
                      acc.status === 'Active'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : acc.status === 'Invited'
                          ? 'text-teal-700 dark:text-teal-400'
                          : acc.status === 'Pending Super Admin Approval'
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {acc.status === 'Active' && <CheckCircle2 className="w-3.5 h-3.5 inline mr-1" />}
                    {acc.status}
                  </span>
                  {acc.status === 'Active' && acc.role !== 'org_admin' && (
                    <button
                      type="button"
                      onClick={() => onUpdateAccountStatus(acc.id, 'Suspended')}
                      className="p-1 text-slate-400 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                      title="Suspend staff access"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
