export type ThemeMode = 'light' | 'dark';
export type ThemePreference = 'light' | 'dark' | 'system';

export type UserRole =
  | 'clinician'
  | 'pharmacist'
  | 'lab_scientist'
  | 'billing_officer'
  | 'org_admin'
  | 'super_admin'
  | 'patient';

export type NavSection =
  | 'overview'
  | 'patients'
  | 'triage'
  | 'ehr'
  | 'pharmacy_lab'
  | 'wards_billing'
  | 'interoperability'
  | 'facility_staff'
  | 'patient_portal'
  | 'super_admin_overview'
  | 'super_admin_orgs'
  | 'super_admin_staff'
  | 'super_admin_security'
  | 'super_admin_seo'
  | 'super_admin_health'
  | 'super_admin_comms';

export interface RegisteredAccount {
  id: string;
  email: string;
  password: string;
  fullName: string;
  role: UserRole;
  title: string;
  registrationNo: string;
  organisationId: string;
  organisationName: string;
  facilityName: string;
  department: string;
  status: 'Active' | 'Invited' | 'Pending Super Admin Approval' | 'Suspended';
  patientId?: string;
  createdAt: string;
}

export interface InvitationRecord {
  id: string;
  token: string;
  accountId: string;
  email: string;
  recipientName: string;
  role: UserRole;
  roleTitle: string;
  organisationId: string;
  organisationName: string;
  invitedByName: string;
  invitedByRole: 'Platform Super Admin' | 'Hospital Handler';
  kind: 'Hospital Primary Handler' | 'Additional Hospital Handler' | 'Hospital Staff Member';
  status: 'Sent' | 'Pending Super Admin Approval' | 'Accepted' | 'Revoked';
  sentAt: string;
  acceptedAt?: string;
  emailDeliveryState?: 'Sending...' | 'Delivered to Inbox' | 'Mail App / Link Fallback' | 'Delivery Error';
  emailDeliveryDetail?: string;
}

export interface PersonaProfile {
  id: string;
  role: UserRole;
  name: string;
  title: string;
  registrationNo: string;
  organisationId: string;
  organisationName: string;
  facilityName: string;
  department: string;
  permissionsSummary: string;
}

export interface Organisation {
  id: string;
  name: string;
  category:
    | 'Public Hospital'
    | 'Private Hospital'
    | 'Diagnostic Centre'
    | 'Pharmacy Network'
    | 'Rural Health Centre'
    | 'Specialist Practice';
  city: string;
  province: string;
  registrationNumber: string;
  contactEmail?: string;
  status: 'Active' | 'Pending Verification' | 'Suspended';
  facilitiesCount: number;
  subscriptionPlan: string;
  subscriptionStatus: 'Current' | 'Grace Period';
  monthlyFeeUsd: number;
}

export type IdentityType =
  | 'Zimbabwe National ID'
  | 'Foreign Passport'
  | 'Birth Notification (Newborn/Child)'
  | 'Temporary Emergency ID (Unknown)';

export interface PatientRecord {
  id: string;
  mrn: string;
  mpiId: string;
  fullName: string;
  dateOfBirth: string;
  sex: 'Female' | 'Male' | 'Unspecified';
  identityType: IdentityType;
  identityNumber: string;
  phone: string;
  address: string;
  nextOfKin: string;
  medicalAidProvider?: string;
  medicalAidNumber?: string;
  bloodGroup: string;
  allergies: string[];
  chronicProgrammes: string[];
  restrictedMentalHealth?: boolean;
  consentInterFacility: boolean;
  consentSmsReminders: boolean;
  facilityId: string;
  registeredAt: string;
  duplicateCandidateWith?: string;
  duplicateConfidence?: number;
}

export type TriagePriority =
  | 'Red — Immediate'
  | 'Orange — Very Urgent'
  | 'Yellow — Urgent'
  | 'Green — Routine';

export interface QueueEntry {
  id: string;
  ticketNumber: string;
  patientId: string;
  patientName: string;
  mrn: string;
  department: string;
  assignedClinician: string;
  arrivalType: 'Booked Appointment' | 'Walk-in' | 'Ambulance Handover' | 'Referral';
  priority: TriagePriority;
  status: 'Waiting Triage' | 'Waiting Clinician' | 'In Consultation' | 'Completed';
  checkInTime: string;
  waitMinutes: number;
  chiefComplaint: string;
  vitals?: {
    bp: string;
    hr: number;
    temp: number;
    spo2: number;
    rr: number;
  };
}

export interface EncounterAmendment {
  id: string;
  amendedAt: string;
  amendedBy: string;
  reason: string;
  addendumNote: string;
}

export interface ClinicalEncounter {
  id: string;
  patientId: string;
  facilityName: string;
  department: string;
  clinicianName: string;
  clinicianReg: string;
  encounterDate: string;
  presentingComplaint: string;
  hpi: string;
  examination: string;
  vitals: {
    bp: string;
    hr: number;
    temp: number;
    spo2: number;
    glucose?: string;
  };
  assessment: string;
  icd10Code: string;
  diagnosis: string;
  plan: string;
  status: 'Draft' | 'Signed' | 'Amended';
  signedAt?: string;
  amendments: EncounterAmendment[];
  restrictedRecord?: boolean;
}

export interface Prescription {
  id: string;
  patientId: string;
  patientName: string;
  prescriberName: string;
  medicineGeneric: string;
  medicineBrand?: string;
  strength: string;
  dosageForm: string;
  dose: string;
  frequency: string;
  duration: string;
  quantity: number;
  dispensedQuantity: number;
  status: 'Pending Validation' | 'Ready to Dispense' | 'Partially Dispensed' | 'Dispensed' | 'Cancelled';
  prescribedAt: string;
  safetyAlerts: string[];
  controlledMedicine?: boolean;
}

export interface MedicineStockItem {
  id: string;
  genericName: string;
  strength: string;
  form: string;
  batchNumber: string;
  expiryDate: string;
  location: string;
  onHand: number;
  reorderLevel: number;
  unitCostUsd: number;
}

export interface StockMovementEntry {
  id: string;
  medicineId: string;
  medicineLabel: string;
  batchNumber: string;
  movementType: 'Goods Received' | 'Dispensed' | 'Ward Transfer' | 'Adjustment';
  delta: number;
  balanceAfter: number;
  sourceLocation: string;
  destinationLocation: string;
  actor: string;
  timestamp: string;
  reason: string;
}

export interface LabOrder {
  id: string;
  patientId: string;
  patientName: string;
  mrn: string;
  testCode: string;
  testName: string;
  category: 'Haematology' | 'Biochemistry' | 'Microbiology' | 'Radiology / DICOM';
  specimenBarcode: string;
  priority: 'Urgent' | 'Routine';
  orderingClinician: string;
  status: 'Specimen Pending' | 'Processing' | 'Awaiting Validation' | 'Approved' | 'Critical Alert';
  resultValue?: string;
  referenceRange?: string;
  criticalFlag?: boolean;
  orderedAt: string;
  validatedBy?: string;
}

export interface WardBed {
  id: string;
  wardName: string;
  roomCode: string;
  bedNumber: string;
  status: 'Available' | 'Occupied' | 'Cleaning' | 'Isolation';
  patientId?: string;
  patientName?: string;
  admissionDiagnosis?: string;
  attendingClinician?: string;
  admittedAt?: string;
}

export type CurrencyCode = 'USD' | 'ZiG';

export interface InvoiceRecord {
  id: string;
  invoiceNumber: string;
  patientId: string;
  patientName: string;
  mrn: string;
  facilityName: string;
  issuedAt: string;
  currency: CurrencyCode;
  lineItems: {
    description: string;
    category: 'Consultation' | 'Laboratory' | 'Pharmacy' | 'Inpatient' | 'Imaging';
    amount: number;
  }[];
  totalAmount: number;
  paidAmount: number;
  paymentMethod?: 'Cash' | 'EcoCash' | 'InnBucks' | 'Card / POS' | 'Bank Transfer' | 'Medical Aid';
  medicalAidProvider?: string;
  claimStatus?: 'Not Applicable' | 'Draft Claim' | 'Submitted' | 'Approved' | 'Rejected';
  status: 'Unpaid' | 'Part Paid' | 'Paid' | 'Medical Aid Pending';
}

export interface ReferralRecord {
  id: string;
  patientId: string;
  patientName: string;
  mrn: string;
  fromFacility: string;
  toFacility: string;
  specialty: string;
  priority: 'Emergency Transfer' | 'Urgent Specialist' | 'Routine';
  clinicalSummary: string;
  status: 'Pending Acknowledgement' | 'Accepted' | 'In Transit' | 'Completed';
  createdAt: string;
  consentVerified: boolean;
  fhirBundleId: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  facility: string;
  action: string;
  target: string;
  outcome: 'Allowed' | 'Flagged' | 'Break-Glass Override';
  sourceIp: string;
  justification?: string;
}

export interface OfflineSyncItem {
  id: string;
  createdAt: string;
  deviceId: string;
  entityType: 'Patient Registration Draft' | 'Encounter Draft' | 'Triage Vitals' | 'Queue Check-in';
  summary: string;
  payloadPreview: string;
  status: 'Queued Locally' | 'Syncing' | 'Synced' | 'Conflict Flagged';
  conflictNote?: string;
}

export interface PlatformAnnouncement {
  id: string;
  title: string;
  message: string;
  category: 'General' | 'Maintenance' | 'Security' | 'Important Update' | 'Emergency';
  publishedAt: string;
  publishedBy: string;
  active: boolean;
}

export interface MedFlowState {
  accounts: RegisteredAccount[];
  invitations: InvitationRecord[];
  organisations: Organisation[];
  patients: PatientRecord[];
  queue: QueueEntry[];
  encounters: ClinicalEncounter[];
  prescriptions: Prescription[];
  inventory: MedicineStockItem[];
  stockLedger: StockMovementEntry[];
  labOrders: LabOrder[];
  beds: WardBed[];
  invoices: InvoiceRecord[];
  referrals: ReferralRecord[];
  auditLogs: AuditLogEntry[];
  offlineQueue: OfflineSyncItem[];
  breakGlassUnlockedIds: string[];
  announcements: PlatformAnnouncement[];
  maintenanceMode: boolean;
  registrationsPaused: boolean;
}
