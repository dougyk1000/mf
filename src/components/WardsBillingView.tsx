import React, { useState } from 'react';
import {
  RiHotelBedLine as BedDouble,
  RiCheckboxCircleLine as CheckCircle2,
  RiBankCardLine as CreditCard,
  RiAddLine as Plus,
  RiReceiptLine as ReceiptText,
  RiShieldCheckLine as ShieldCheck,
} from '@remixicon/react';
import { CurrencyCode, InvoiceRecord, PatientRecord, WardBed } from '../types/medflow';

interface WardsBillingViewProps {
  beds: WardBed[];
  invoices: InvoiceRecord[];
  patients: PatientRecord[];
  initialTab?: 'billing' | 'wards';
  onAdmitPatientToBed: (bedId: string, patientId: string, diagnosis: string) => void;
  onUpdateBedStatus: (bedId: string, status: WardBed['status']) => void;
  onCreateInvoice: (
    patientId: string,
    currency: CurrencyCode,
    description: string,
    category: InvoiceRecord['lineItems'][0]['category'],
    amount: number
  ) => void;
  onRecordPayment: (
    invoiceId: string,
    method: NonNullable<InvoiceRecord['paymentMethod']>,
    amount: number
  ) => void;
  onSubmitMedicalAidClaim: (invoiceId: string) => void;
}

export const WardsBillingView: React.FC<WardsBillingViewProps> = ({
  beds,
  invoices,
  patients,
  initialTab = 'billing',
  onAdmitPatientToBed,
  onUpdateBedStatus,
  onCreateInvoice,
  onRecordPayment,
  onSubmitMedicalAidClaim,
}) => {
  const [activeTab, setActiveTab] = useState<'billing' | 'wards'>(initialTab);
  const [currencyFilter, setCurrencyFilter] = useState<'ALL' | CurrencyCode>('ALL');

  // New invoice form
  const [showNewInvoice, setShowNewInvoice] = useState(false);
  const [invPatientId, setInvPatientId] = useState(patients[0]?.id ?? '');
  const [invCurrency, setInvCurrency] = useState<CurrencyCode>('USD');
  const [invDesc, setInvDesc] = useState('Specialist Consultation & Follow-up');
  const [invCategory, setInvCategory] = useState<InvoiceRecord['lineItems'][0]['category']>('Consultation');
  const [invAmount, setInvAmount] = useState('45');

  // Admit modal state
  const [admitBedId, setAdmitBedId] = useState<string | null>(null);
  const [admitPatientId, setAdmitPatientId] = useState(patients[0]?.id ?? '');
  const [admitDiag, setAdmitDiag] = useState('');

  // Separate USD and ZiG totals strictly
  const usdInvoiced = invoices.filter((i) => i.currency === 'USD').reduce((a, b) => a + b.totalAmount, 0);
  const usdCollected = invoices.filter((i) => i.currency === 'USD').reduce((a, b) => a + b.paidAmount, 0);
  const zigInvoiced = invoices.filter((i) => i.currency === 'ZiG').reduce((a, b) => a + b.totalAmount, 0);
  const zigCollected = invoices.filter((i) => i.currency === 'ZiG').reduce((a, b) => a + b.paidAmount, 0);

  const visibleInvoices = invoices.filter((i) => currencyFilter === 'ALL' || i.currency === currencyFilter);

  const handleInvoiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(invAmount);
    if (!invPatientId || !amt || amt <= 0) return;
    onCreateInvoice(invPatientId, invCurrency, invDesc.trim(), invCategory, amt);
    setShowNewInvoice(false);
  };

  const handleAdmitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!admitBedId || !admitPatientId) return;
    onAdmitPatientToBed(admitBedId, admitPatientId, admitDiag.trim() || 'Inpatient admission observation');
    setAdmitBedId(null);
    setAdmitDiag('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-display font-semibold text-slate-900 dark:text-slate-50">
            Hospital Wards & Patient Bills (USD / ZiG)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            USD and ZiG bills stay strictly separate so totals never mix, alongside live ward bed availability.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('billing')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'billing'
                ? 'bg-white dark:bg-[#162238] text-slate-900 dark:text-slate-50'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <ReceiptText className="w-3.5 h-3.5" />
            USD / ZiG Billing & Medical Aid
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('wards')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'wards'
                ? 'bg-white dark:bg-[#162238] text-slate-900 dark:text-slate-50'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <BedDouble className="w-3.5 h-3.5" />
            Inpatient Ward & Bed Matrix
          </button>
        </div>
      </div>

      {activeTab === 'billing' ? (
        <div className="space-y-6">
          {/* Separated Currency Ledgers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  United States Dollar (USD) Ledger
                </div>
                <div className="text-2xl font-display font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-50 mt-1">
                  USD {usdInvoiced.toFixed(2)}
                </div>
                <div className="text-xs font-mono tabular-nums text-emerald-700 dark:text-emerald-400 mt-1">
                  Collected: USD {usdCollected.toFixed(2)} · Outstanding: USD {(usdInvoiced - usdCollected).toFixed(2)}
                </div>
              </div>
              <span className="font-mono text-xs font-semibold text-teal-700 dark:text-teal-400">ISO: USD</span>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Zimbabwe Gold (ZiG) Ledger
                </div>
                <div className="text-2xl font-display font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-50 mt-1">
                  ZiG {zigInvoiced.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>
                <div className="text-xs font-mono tabular-nums text-emerald-700 dark:text-emerald-400 mt-1">
                  Collected: ZiG {zigCollected.toLocaleString(undefined, { minimumFractionDigits: 2 })} · Outstanding:
                  ZiG {(zigInvoiced - zigCollected).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>
              </div>
              <span className="font-mono text-xs font-semibold text-teal-700 dark:text-teal-400">ISO: ZWG</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              {(['ALL', 'USD', 'ZiG'] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => setCurrencyFilter(curr)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    currencyFilter === curr
                      ? 'bg-white dark:bg-[#162238] text-slate-900 dark:text-slate-50'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {curr === 'ALL' ? 'All Currencies' : `${curr} Only`}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowNewInvoice((v) => !v)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Issue Patient Invoice
            </button>
          </div>

          {showNewInvoice && (
            <form
              onSubmit={handleInvoiceSubmit}
              className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] grid grid-cols-1 sm:grid-cols-5 gap-3 items-end"
            >
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Patient</label>
                <select
                  value={invPatientId}
                  onChange={(e) => setInvPatientId(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                >
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.fullName} ({p.mrn})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Original Currency
                </label>
                <select
                  value={invCurrency}
                  onChange={(e) => setInvCurrency(e.target.value as CurrencyCode)}
                  className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                >
                  <option value="USD">USD</option>
                  <option value="ZiG">ZiG</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Category</label>
                <select
                  value={invCategory}
                  onChange={(e) => setInvCategory(e.target.value as InvoiceRecord['lineItems'][0]['category'])}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                >
                  <option value="Consultation">Consultation</option>
                  <option value="Laboratory">Laboratory</option>
                  <option value="Pharmacy">Pharmacy</option>
                  <option value="Imaging">Imaging</option>
                  <option value="Inpatient">Inpatient</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Amount ({invCurrency})
                </label>
                <input
                  type="number"
                  min={1}
                  step="0.01"
                  value={invAmount}
                  onChange={(e) => setInvAmount(e.target.value)}
                  className="w-full px-3 py-2 font-mono text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="sm:col-span-4">
                <input
                  type="text"
                  value={invDesc}
                  onChange={(e) => setInvDesc(e.target.value)}
                  placeholder="Service charge description"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 cursor-pointer"
              >
                Create Invoice
              </button>
            </form>
          )}

          {/* Invoices List */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] divide-y divide-slate-200 dark:divide-slate-800">
            {visibleInvoices.map((inv) => {
              const balance = inv.totalAmount - inv.paidAmount;
              return (
                <div
                  key={inv.id}
                  className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-medium text-slate-900 dark:text-slate-100">
                        {inv.invoiceNumber}
                      </span>
                      <span>·</span>
                      <span>{inv.facilityName}</span>
                      <span>·</span>
                      <span className="font-mono tabular-nums">{inv.issuedAt}</span>
                      <span>·</span>
                      <span
                        className={`font-semibold ${
                          inv.status === 'Paid'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {inv.status}
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {inv.patientName} <span className="font-mono text-xs text-slate-500">({inv.mrn})</span>
                    </p>

                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {inv.lineItems.map((li) => `${li.description} (${inv.currency} ${li.amount})`).join(' · ')}
                    </p>

                    {inv.medicalAidProvider && (
                      <div className="inline-flex items-center gap-1.5 text-xs text-teal-700 dark:text-teal-400">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Medical Aid: {inv.medicalAidProvider} · Claim {inv.claimStatus}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
                    <div className="text-right font-mono tabular-nums">
                      <div className="text-base font-semibold text-slate-900 dark:text-slate-50">
                        {inv.currency} {inv.totalAmount.toFixed(2)}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {balance > 0 ? `Due: ${inv.currency} ${balance.toFixed(2)}` : `Paid via ${inv.paymentMethod}`}
                      </div>
                    </div>

                    {balance > 0 ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onRecordPayment(inv.id, 'EcoCash', balance)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
                        >
                          <CreditCard className="w-3.5 h-3.5" />
                          Settle EcoCash
                        </button>
                        <button
                          type="button"
                          onClick={() => onRecordPayment(inv.id, 'Cash', balance)}
                          className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          Cash / POS
                        </button>
                        {inv.medicalAidProvider && inv.claimStatus === 'Draft Claim' && (
                          <button
                            type="button"
                            onClick={() => onSubmitMedicalAidClaim(inv.id)}
                            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-teal-300 dark:border-teal-800 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40 cursor-pointer"
                          >
                            Submit {inv.medicalAidProvider} Claim
                          </button>
                        )}
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" /> Receipt Issued
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Inpatient Wards & Bed Matrix */
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {beds.map((bed) => (
              <div
                key={bed.id}
                className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-slate-500 dark:text-slate-400">
                      {bed.roomCode} · {bed.bedNumber}
                    </span>
                    <span
                      className={`font-semibold ${
                        bed.status === 'Available'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : bed.status === 'Occupied'
                            ? 'text-teal-700 dark:text-teal-400'
                            : bed.status === 'Isolation'
                              ? 'text-red-600 dark:text-red-400'
                              : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {bed.status}
                    </span>
                  </div>
                  <h3 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50">
                    {bed.wardName}
                  </h3>
                  {bed.status === 'Occupied' ? (
                    <div className="text-xs space-y-1 pt-1">
                      <p className="font-medium text-slate-900 dark:text-slate-100">{bed.patientName}</p>
                      <p className="text-slate-600 dark:text-slate-300">{bed.admissionDiagnosis}</p>
                      <p className="text-slate-500 dark:text-slate-400 font-mono">
                        Admitted {bed.admittedAt} · {bed.attendingClinician}
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {bed.status === 'Available'
                        ? 'Sanitised and cleared for inpatient admission.'
                        : bed.status === 'Cleaning'
                          ? 'Housekeeping turnover in progress.'
                          : 'Negative-pressure isolation unit reserved.'}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                  {bed.status === 'Available' && (
                    <button
                      type="button"
                      onClick={() => setAdmitBedId(bed.id)}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
                    >
                      Admit Patient
                    </button>
                  )}
                  {bed.status === 'Occupied' && (
                    <button
                      type="button"
                      onClick={() => onUpdateBedStatus(bed.id, 'Cleaning')}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Discharge & Mark Cleaning
                    </button>
                  )}
                  {bed.status === 'Cleaning' && (
                    <button
                      type="button"
                      onClick={() => onUpdateBedStatus(bed.id, 'Available')}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 cursor-pointer"
                    >
                      Clear Bed as Available
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {admitBedId && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
              <form
                onSubmit={handleAdmitSubmit}
                className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-6 space-y-4"
              >
                <h3 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50">
                  Admit Patient to Inpatient Bed
                </h3>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Patient</label>
                  <select
                    value={admitPatientId}
                    onChange={(e) => setAdmitPatientId(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  >
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.fullName} ({p.mrn})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Admission Diagnosis
                  </label>
                  <input
                    type="text"
                    value={admitDiag}
                    onChange={(e) => setAdmitDiag(e.target.value)}
                    required
                    placeholder="e.g. Severe pre-eclampsia monitoring"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setAdmitBedId(null)}
                    className="px-3.5 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
                  >
                    Confirm Admission
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
