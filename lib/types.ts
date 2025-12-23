// Intake Status Enum
export type IntakeStatus = "Submitted" | "In Review" | "Approved" | "Denied"

// Intake Object - represents a patient intake submission
export interface Intake {
  id: string                    // UUID generated at submission
  fullName: string
  dateOfBirth: string           // ISO date string
  email: string
  phone: string
  address: string
  height: string                // e.g., "5'10" or "178 cm"
  weight: string                // e.g., "180 lbs"
  goalWeight: string            // e.g., "165 lbs"
  medicalHistoryFlag: boolean   // Yes/No question
  medicalHistoryNotes: string   // Optional textarea
  status: IntakeStatus
  submittedAt: string           // ISO timestamp
  clinicianNote?: string        // Optional internal note
}

// Audit Log Entry - tracks all meaningful actions
export interface AuditLogEntry {
  id: string                    // UUID
  timestamp: string             // ISO timestamp
  role: "Patient" | "Clinician" | "System"
  action: string                // e.g., "Intake submitted"
  patientName: string           // Name reference
  intakeId: string              // Reference to intake
}

// Form data for intake submission (before ID/status/timestamp are added)
export interface IntakeFormData {
  fullName: string
  dateOfBirth: string
  email: string
  phone: string
  address: string
  height: string
  weight: string
  goalWeight: string
  medicalHistoryFlag: boolean
  medicalHistoryNotes: string
}
