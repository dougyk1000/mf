import React, { useMemo, useState } from 'react';
import {
  RiHeartPulseLine as Activity,
  RiArrowRightUpLine as ArrowUpRight,
  RiAddLine as Plus,
  RiAlarmWarningLine as Siren,
  RiUserFollowLine as UserCheck,
} from '@remixicon/react';
import { PatientRecord, QueueEntry, TriagePriority } from '../types/medflow';

interface TriageQueueViewProps {
  queue: QueueEntry[];
  patients: PatientRecord[];
  onCheckInPatient: (entry: QueueEntry) => void;
  onUpdateQueueItem: (
    id: string,
    updates: Partial<Pick<QueueEntry, 'priority' | 'status' | 'vitals'>>
  ) => void;
  onOpenEhr: (patientId: string) => void;
}

const PRIORITIES: TriagePriority[] = [
  'Red — Immediate',
  'Orange — Very Urgent',
  'Yellow — Urgent',
  'Green — Routine',
];

export const TriageQueueView: React.FC<TriageQueueViewProps> = ({
  queue,
  patients,
  onCheckInPatient,
  onUpdateQueueItem,
  onOpenEhr,
}) => {
  const [priorityFilter, setPriorityFilter] = useState<'All' | 'Emergency' | 'Routine'>('All');
  const [selectedQueueId, setSelectedQueueId] = useState<string>(queue[0]?.id ?? '');
  const [showCheckIn, setShowCheckIn] = useState(false);

  // Check-in form
  const [patientId, setPatientId] = useState(patients[0]?.id ?? '');
  const [department, setDepartment] = useState('Outpatient & Acute Medicine');
  const [arrivalType, setArrivalType] = useState<QueueEntry['arrivalType']>('Walk-in');
  const [priority, setPriority] = useState<TriagePriority>('Yellow — Urgent');
  const [chiefComplaint, setChiefComplaint] = useState('');

  // Triage vitals form
  const selectedEntry = queue.find((q) => q.id === selectedQueueId) ?? queue[0] ?? null;
  const [bp, setBp] = useState(selectedEntry?.vitals?.bp ?? '124/80');
  const [hr, setHr] = useState(String(selectedEntry?.vitals?.hr ?? 82));
  const [temp, setTemp] = useState(String(selectedEntry?.vitals?.temp ?? 36.8));
  const [spo2, setSpo2] = useState(String(selectedEntry?.vitals?.spo2 ?? 98));
  const [rr, setRr] = useState(String(selectedEntry?.vitals?.rr ?? 16));

  const sortedQueue = useMemo(() => {
    const rank = (p: TriagePriority) =>
      p.startsWith('Red') ? 0 : p.startsWith('Orange') ? 1 : p.startsWith('Yellow') ? 2 : 3;

    return [...queue]
      .filter((item) => {
        if (priorityFilter === 'Emergency') {
          return item.priority.startsWith('Red') || item.priority.startsWith('Orange');
        }
        if (priorityFilter === 'Routine') {
          return item.priority.startsWith('Yellow') || item.priority.startsWith('Green');
        }
        return true;
      })
      .sort((a, b) => rank(a.priority) - rank(b.priority));
  }, [queue, priorityFilter]);

  const handleSelectRow = (entry: QueueEntry) => {
    setSelectedQueueId(entry.id);
    setBp(entry.vitals?.bp ?? '122/78');
    setHr(String(entry.vitals?.hr ?? 80));
    setTemp(String(entry.vitals?.temp ?? 36.7));
    setSpo2(String(entry.vitals?.spo2 ?? 98));
    setRr(String(entry.vitals?.rr ?? 16));
  };

  const handleSaveTriageVitals = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEntry) return;
    onUpdateQueueItem(selectedEntry.id, {
      vitals: {
        bp: bp.trim() || '120/80',
        hr: Number(hr) || 80,
        temp: Number(temp) || 36.7,
        spo2: Number(spo2) || 98,
        rr: Number(rr) || 16,
      },
      status: selectedEntry.status === 'Waiting Triage' ? 'Waiting Clinician' : selectedEntry.status,
    });
  };

  const handleCheckInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const patient = patients.find((p) => p.id === patientId);
    if (!patient) return;
    const ticketPrefix = priority.startsWith('Red') || priority.startsWith('Orange') ? 'EMG' : 'OPD';
    const entry: QueueEntry = {
      id: `q-${Date.now()}`,
      ticketNumber: `${ticketPrefix}-${String(26 + queue.length).padStart(2, '0')}`,
      patientId: patient.id,
      patientName: patient.fullName,
      mrn: patient.mrn,
      department,
      assignedClinician: 'Dr. Tendai Moyo',
      arrivalType,
      priority,
      status: 'Waiting Triage',
      checkInTime: new Date().toTimeString().slice(0, 5),
      waitMinutes: 1,
      chiefComplaint: chiefComplaint.trim() || 'Clinical assessment requested',
    };
    onCheckInPatient(entry);
    setSelectedQueueId(entry.id);
    setChiefComplaint('');
    setShowCheckIn(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-display font-semibold text-slate-900 dark:text-slate-50">
            Waiting Room & Triage
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Emergency cases move to the top automatically so urgent patients are seen before routine visits.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {(['All', 'Emergency', 'Routine'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setPriorityFilter(tab)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  priorityFilter === tab
                    ? 'bg-white dark:bg-[#162238] text-slate-900 dark:text-slate-50'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setShowCheckIn((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Check-In Arrival
          </button>
        </div>
      </div>

      {showCheckIn && (
        <form
          onSubmit={handleCheckInSubmit}
          className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] grid grid-cols-1 md:grid-cols-5 gap-4 items-end"
        >
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Patient</label>
            <select
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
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
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Arrival Mode</label>
            <select
              value={arrivalType}
              onChange={(e) => setArrivalType(e.target.value as QueueEntry['arrivalType'])}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
            >
              <option value="Walk-in">Walk-in</option>
              <option value="Booked Appointment">Booked Appointment</option>
              <option value="Ambulance Handover">Ambulance Handover</option>
              <option value="Referral">Referral</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Initial Triage Category
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as TriagePriority)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-4">
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Presenting Complaint / Handover Note
            </label>
            <input
              type="text"
              value={chiefComplaint}
              onChange={(e) => setChiefComplaint(e.target.value)}
              placeholder="e.g. Acute chest tightness, onset 45 mins ago"
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full px-4 py-2 text-xs font-medium rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white cursor-pointer"
            >
              Assign Queue Ticket
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Queue Table */}
        <div className="lg:col-span-7 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[12px] font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4">Ticket & Urgency</th>
                  <th className="py-3 px-4">Patient & Complaint</th>
                  <th className="py-3 px-4 text-right">Wait / Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                {sortedQueue.map((entry) => {
                  const isSelected = selectedEntry?.id === entry.id;
                  return (
                    <tr
                      key={entry.id}
                      onClick={() => handleSelectRow(entry)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-teal-50/70 dark:bg-teal-950/30'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <td className="py-3.5 px-4 align-top">
                        <div className="font-mono font-semibold text-xs tabular-nums text-slate-900 dark:text-slate-100">
                          {entry.ticketNumber}
                        </div>
                        <div
                          className={`text-xs font-medium mt-0.5 ${
                            entry.priority.startsWith('Red')
                              ? 'text-red-600 dark:text-red-400'
                              : entry.priority.startsWith('Orange')
                                ? 'text-amber-600 dark:text-amber-400'
                                : entry.priority.startsWith('Yellow')
                                  ? 'text-teal-700 dark:text-teal-400'
                                  : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {entry.priority}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-slate-900 dark:text-slate-100">{entry.patientName}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {entry.department} · {entry.arrivalType}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">{entry.chiefComplaint}</div>
                      </td>
                      <td className="py-3.5 px-4 text-right align-top">
                        <div className="font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">
                          {entry.checkInTime} ({entry.waitMinutes}m)
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{entry.status}</div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Triage Assessment & Vitals Panel */}
        <div className="lg:col-span-5 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1626] p-5 space-y-5">
          {selectedEntry ? (
            <>
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <div className="text-xs font-mono tabular-nums text-teal-700 dark:text-teal-400">
                    {selectedEntry.ticketNumber} · {selectedEntry.mrn}
                  </div>
                  <h2 className="text-lg font-display font-semibold text-slate-900 dark:text-slate-50 mt-0.5">
                    {selectedEntry.patientName}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{selectedEntry.chiefComplaint}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenEhr(selectedEntry.patientId)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Start Consult
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Priority & Status Escalation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Clinical Priority Tier
                  </label>
                  <select
                    value={selectedEntry.priority}
                    onChange={(e) =>
                      onUpdateQueueItem(selectedEntry.id, { priority: e.target.value as TriagePriority })
                    }
                    className="w-full px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Queue Workflow State
                  </label>
                  <select
                    value={selectedEntry.status}
                    onChange={(e) =>
                      onUpdateQueueItem(selectedEntry.id, {
                        status: e.target.value as QueueEntry['status'],
                      })
                    }
                    className="w-full px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  >
                    <option value="Waiting Triage">Waiting Triage</option>
                    <option value="Waiting Clinician">Waiting Clinician</option>
                    <option value="In Consultation">In Consultation</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              {/* Vital Signs Capture */}
              <form onSubmit={handleSaveTriageVitals} className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
                  <Activity className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  Triage Vital Signs Observation
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">BP (mmHg)</label>
                    <input
                      type="text"
                      value={bp}
                      onChange={(e) => setBp(e.target.value)}
                      className="w-full px-2.5 py-1.5 font-mono text-xs tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">HR (bpm)</label>
                    <input
                      type="number"
                      value={hr}
                      onChange={(e) => setHr(e.target.value)}
                      className="w-full px-2.5 py-1.5 font-mono text-xs tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">Temp (°C)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={temp}
                      onChange={(e) => setTemp(e.target.value)}
                      className="w-full px-2.5 py-1.5 font-mono text-xs tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">SpO₂ (%)</label>
                    <input
                      type="number"
                      value={spo2}
                      onChange={(e) => setSpo2(e.target.value)}
                      className="w-full px-2.5 py-1.5 font-mono text-xs tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">Resp Rate</label>
                    <input
                      type="number"
                      value={rr}
                      onChange={(e) => setRr(e.target.value)}
                      className="w-full px-2.5 py-1.5 font-mono text-xs tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {selectedEntry.priority.startsWith('Red') ? (
                      <>
                        <Siren className="w-3.5 h-3.5 text-red-500" /> Resuscitation team alerted
                      </>
                    ) : (
                      <>
                        <UserCheck className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" /> Ready for clinician queue
                      </>
                    )}
                  </span>
                  <button
                    type="submit"
                    className="px-3.5 py-2 text-xs font-medium rounded-lg bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 hover:bg-teal-800 dark:hover:bg-teal-400 cursor-pointer"
                  >
                    Record Vitals & Advance
                  </button>
                </div>
              </form>
            </>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">Select a queued patient to triage.</p>
          )}
        </div>
      </div>
    </div>
  );
};
