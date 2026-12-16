import React, { useState } from 'react';
import {
  RiSpam2Line as AlertOctagon,
  RiCheckboxCircleLine as CheckCircle2,
  RiFlaskLine as FlaskConical,
  RiBox3Line as PackagePlus,
  RiCapsuleLine as Pill,
  RiBarcodeLine as ScanBarcode,
} from '@remixicon/react';
import {
  LabOrder,
  MedicineStockItem,
  Prescription,
  StockMovementEntry,
} from '../types/medflow';
import { SafeImage } from './SafeImage';

const PHARMACY_LAB_PHOTO = '/src/assets/images/pharmacy_lab_diagnostics_1797226541406.jpg';

interface PharmacyLabViewProps {
  prescriptions: Prescription[];
  inventory: MedicineStockItem[];
  stockLedger: StockMovementEntry[];
  labOrders: LabOrder[];
  initialTab?: 'pharmacy' | 'lab';
  onDispensePrescription: (rxId: string, medicineId: string, qty: number) => void;
  onCancelPrescription: (rxId: string) => void;
  onReceiveStock: (medicineId: string, qty: number, reason: string) => void;
  onValidateLabOrder: (labId: string, resultValue: string, isCritical: boolean) => void;
  onAdvanceLabStatus: (labId: string, status: LabOrder['status']) => void;
}

export const PharmacyLabView: React.FC<PharmacyLabViewProps> = ({
  prescriptions,
  inventory,
  stockLedger,
  labOrders,
  initialTab = 'pharmacy',
  onDispensePrescription,
  onCancelPrescription,
  onReceiveStock,
  onValidateLabOrder,
  onAdvanceLabStatus,
}) => {
  const [activeTab, setActiveTab] = useState<'pharmacy' | 'lab'>(initialTab);

  // Stock Receive form
  const [showReceiveForm, setShowReceiveForm] = useState(false);
  const [receiveMedId, setReceiveMedId] = useState(inventory[0]?.id ?? '');
  const [receiveQty, setReceiveQty] = useState('200');
  const [receiveReason, setReceiveReason] = useState('NatPharm Goods Received Note verified');

  // Lab result entry
  const [editingLabId, setEditingLabId] = useState<string | null>(null);
  const [resultInput, setResultInput] = useState('');
  const [criticalCheck, setCriticalCheck] = useState(false);

  const handleReceiveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = Number(receiveQty);
    if (!receiveMedId || !qty || qty <= 0) return;
    onReceiveStock(receiveMedId, qty, receiveReason.trim() || 'Goods received');
    setShowReceiveForm(false);
  };

  const handleLabSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLabId || !resultInput.trim()) return;
    onValidateLabOrder(editingLabId, resultInput.trim(), criticalCheck);
    setEditingLabId(null);
    setResultInput('');
    setCriticalCheck(false);
  };

  return (
    <div className="space-y-6">
      {/* Visual Header & Tab Switch */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-8 p-6 flex flex-col justify-between gap-4">
            <div>
              <h1 className="text-2xl font-display font-semibold text-slate-900 dark:text-slate-50">
                Pharmacy & Lab Tests
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
                Give out medicines safely with automatic allergy warnings, track every stock movement, and approve lab
                or X-ray results.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start">
              <button
                type="button"
                onClick={() => setActiveTab('pharmacy')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'pharmacy'
                    ? 'bg-white dark:bg-[#162238] text-slate-900 dark:text-slate-50'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Pill className="w-3.5 h-3.5" />
                Medicines & Stock History
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('lab')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'lab'
                    ? 'bg-white dark:bg-[#162238] text-slate-900 dark:text-slate-50'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <FlaskConical className="w-3.5 h-3.5" />
                Lab & Imaging Queue
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 h-36 lg:h-full min-h-[144px] relative">
            <SafeImage
              src={PHARMACY_LAB_PHOTO}
              alt="Clinical diagnostics laboratory and pharmacy dispensary"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
              fallbackLabel="Pharmacy & Diagnostics"
            />
          </div>
        </div>
      </div>

      {activeTab === 'pharmacy' ? (
        <div className="space-y-6">
          {/* Electronic Prescriptions Queue */}
          <section className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                  Electronic Prescription Dispensing Queue
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Allergy & MCAZ controlled medicine safety checks enforced prior to batch release
                </p>
              </div>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {prescriptions.map((rx) => {
                const hasAllergyBlock = rx.safetyAlerts.some((a) => a.includes('CRITICAL ALLERGY'));
                const matchedStock = inventory.find((item) =>
                  item.genericName.toLowerCase().includes(rx.medicineGeneric.split(' ')[0].toLowerCase())
                );

                return (
                  <div
                    key={rx.id}
                    className={`p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                      hasAllergyBlock && rx.status !== 'Cancelled' ? 'bg-red-50/40 dark:bg-red-950/15' : ''
                    }`}
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100">
                          {rx.id.toUpperCase()}
                        </span>
                        <span>·</span>
                        <span>{rx.patientName}</span>
                        <span>·</span>
                        <span>Prescribed by {rx.prescriberName}</span>
                        <span>·</span>
                        <span
                          className={`font-medium ${
                            rx.status === 'Dispensed'
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : rx.status === 'Cancelled'
                                ? 'text-slate-500 line-through'
                                : hasAllergyBlock
                                  ? 'text-red-600 dark:text-red-400'
                                  : 'text-amber-700 dark:text-amber-400'
                          }`}
                        >
                          {rx.status}
                        </span>
                      </div>

                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {rx.medicineGeneric} {rx.strength} ({rx.dosageForm}) — Qty {rx.quantity}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        Regimen: {rx.dose} · {rx.frequency} · {rx.duration}
                        {matchedStock && (
                          <span className="font-mono text-slate-500 dark:text-slate-400">
                            {' '}
                            · Batch {matchedStock.batchNumber} ({matchedStock.onHand} on hand)
                          </span>
                        )}
                      </p>

                      {rx.safetyAlerts.map((alert, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-xs font-medium text-red-700 dark:text-red-400 pt-1"
                        >
                          <AlertOctagon className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{alert}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {rx.status !== 'Dispensed' && rx.status !== 'Cancelled' && (
                        <>
                          <button
                            type="button"
                            onClick={() => onCancelPrescription(rx.id)}
                            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                          >
                            Hold / Cancel Rx
                          </button>
                          {!hasAllergyBlock && matchedStock && (
                            <button
                              type="button"
                              onClick={() => onDispensePrescription(rx.id, matchedStock.id, rx.quantity)}
                              className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 cursor-pointer"
                            >
                              Dispense & Post Ledger
                            </button>
                          )}
                        </>
                      )}
                      {rx.status === 'Dispensed' && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" /> Dispensed ({rx.dispensedQuantity}/{rx.quantity})
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Stock & Immutable Movement Ledger Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Batch Stock Table */}
            <section className="lg:col-span-6 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                    Batch Inventory Positions
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Derived strictly from movement ledger — direct manual edits disabled
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowReceiveForm((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <PackagePlus className="w-3.5 h-3.5" />
                  Goods Received (GRN)
                </button>
              </div>

              {showReceiveForm && (
                <form
                  onSubmit={handleReceiveSubmit}
                  className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
                >
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
                      Medicine Batch
                    </label>
                    <select
                      value={receiveMedId}
                      onChange={(e) => setReceiveMedId(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    >
                      {inventory.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.genericName} ({item.batchNumber})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
                      Units Received
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={receiveQty}
                      onChange={(e) => setReceiveQty(e.target.value)}
                      className="w-full px-2.5 py-1.5 font-mono text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      value={receiveReason}
                      onChange={(e) => setReceiveReason(e.target.value)}
                      placeholder="GRN / PO Reference"
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
                  >
                    Post GRN Movement
                  </button>
                </form>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-[12px] font-medium text-slate-500 dark:text-slate-400">
                      <th className="py-3 px-4">Medicine & Batch</th>
                      <th className="py-3 px-4">Expiry</th>
                      <th className="py-3 px-4 text-right">On Hand</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                    {inventory.map((item) => {
                      const isLow = item.onHand < item.reorderLevel;
                      return (
                        <tr key={item.id}>
                          <td className="py-3 px-4">
                            <div className="font-medium text-slate-900 dark:text-slate-100">{item.genericName}</div>
                            <div className="font-mono text-slate-500 dark:text-slate-400">
                              {item.batchNumber} · {item.location}
                            </div>
                          </td>
                          <td className="py-3 px-4 font-mono tabular-nums text-slate-600 dark:text-slate-300">
                            {item.expiryDate}
                          </td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums">
                            <span
                              className={`font-semibold ${
                                isLow ? 'text-amber-700 dark:text-amber-400' : 'text-slate-900 dark:text-slate-100'
                              }`}
                            >
                              {item.onHand}
                            </span>
                            {isLow && (
                              <span className="block text-[11px] text-amber-700 dark:text-amber-400">
                                Below reorder ({item.reorderLevel})
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Traceable Movement Ledger */}
            <section className="lg:col-span-6 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                  Traceable Stock Movement Ledger
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Append-only movement history recording actor, batch, locations, and delta
                </p>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 max-h-96 overflow-y-auto">
                {stockLedger.map((entry) => (
                  <div key={entry.id} className="px-5 py-3.5 flex items-start justify-between gap-3 text-xs">
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-900 dark:text-slate-100">{entry.movementType}</span>
                        <span className="text-slate-400">·</span>
                        <span className="font-mono text-slate-500 dark:text-slate-400">{entry.batchNumber}</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 truncate">{entry.medicineLabel}</p>
                      <p className="text-slate-500 dark:text-slate-400 truncate">
                        {entry.sourceLocation} → {entry.destinationLocation}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {entry.actor} · {entry.reason}
                      </p>
                    </div>
                    <div className="text-right font-mono tabular-nums shrink-0">
                      <span
                        className={`font-semibold ${
                          entry.delta > 0
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {entry.delta > 0 ? `+${entry.delta}` : entry.delta}
                      </span>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">Bal {entry.balanceAfter}</div>
                      <div className="text-[11px] text-slate-400">{entry.timestamp}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      ) : (
        /* Laboratory & Radiology Tab */
        <section className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                Laboratory Specimen & Radiology Work Queue
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Barcode tracking, pathology validation, critical value alerts, and DICOM/PACS study links
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {labOrders.map((lab) => (
              <div
                key={lab.id}
                className={`p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                  lab.status === 'Critical Alert' ? 'bg-red-50/40 dark:bg-red-950/15' : ''
                }`}
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-900 dark:text-slate-100">
                      <ScanBarcode className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      {lab.specimenBarcode}
                    </span>
                    <span>·</span>
                    <span>{lab.category}</span>
                    <span>·</span>
                    <span className={lab.priority === 'Urgent' ? 'font-medium text-amber-700 dark:text-amber-400' : ''}>
                      {lab.priority}
                    </span>
                    <span>·</span>
                    <span
                      className={`font-semibold ${
                        lab.status === 'Critical Alert'
                          ? 'text-red-600 dark:text-red-400'
                          : lab.status === 'Approved'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {lab.status}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {lab.testName} <span className="font-mono text-xs text-slate-500">({lab.testCode})</span>
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Patient: {lab.patientName} ({lab.mrn}) · Ordered by {lab.orderingClinician}
                  </p>

                  {lab.resultValue && (
                    <div className="pt-1 font-mono text-xs tabular-nums text-slate-900 dark:text-slate-100">
                      Result: {lab.resultValue}{' '}
                      {lab.referenceRange && (
                        <span className="text-slate-500 dark:text-slate-400">(Ref: {lab.referenceRange})</span>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {lab.status === 'Processing' && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingLabId(lab.id);
                        setResultInput(
                          lab.category === 'Radiology / DICOM'
                            ? 'DICOM Study #8821: Right superior & inferior pubic rami fractures. No pelvic diastasis.'
                            : ''
                        );
                        setCriticalCheck(lab.priority === 'Urgent');
                      }}
                      className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
                    >
                      Enter & Validate Result
                    </button>
                  )}

                  {lab.status === 'Awaiting Validation' && (
                    <button
                      type="button"
                      onClick={() => onAdvanceLabStatus(lab.id, 'Approved')}
                      className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 cursor-pointer"
                    >
                      Approve & Release to EHR
                    </button>
                  )}

                  {lab.status === 'Critical Alert' && (
                    <button
                      type="button"
                      onClick={() => onAdvanceLabStatus(lab.id, 'Approved')}
                      className="px-3.5 py-1.5 text-xs font-medium rounded-lg border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 hover:bg-red-100/60 dark:hover:bg-red-950/50 cursor-pointer"
                    >
                      Acknowledge Critical Escalation
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {editingLabId && (
            <form
              onSubmit={handleLabSubmit}
              className="p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 space-y-3"
            >
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Enter Pathology / Radiology Report Result
              </h3>
              <input
                type="text"
                value={resultInput}
                onChange={(e) => setResultInput(e.target.value)}
                required
                placeholder="Enter validated quantitative result or DICOM radiology impression"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={criticalCheck}
                    onChange={(e) => setCriticalCheck(e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  Flag as Critical Result (Immediate clinician escalation)
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingLabId(null)}
                    className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 cursor-pointer"
                  >
                    Validate & Sign Report
                  </button>
                </div>
              </div>
            </form>
          )}
        </section>
      )}
    </div>
  );
};
