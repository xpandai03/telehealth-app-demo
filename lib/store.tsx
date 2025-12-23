"use client"

import { createContext, useContext, useState, useCallback, useMemo, ReactNode } from "react"
import { Intake, IntakeFormData, AuditLogEntry, IntakeStatus } from "./types"

// Generate a simple UUID
function generateId(): string {
  return Math.random().toString(36).substring(2, 9) + Date.now().toString(36)
}

// App State interface
interface AppState {
  intakes: Intake[]
  auditLog: AuditLogEntry[]
}

// Context value interface with state and actions
interface AppContextValue extends AppState {
  submitIntake: (data: IntakeFormData) => void
  viewIntake: (id: string) => void
  approveIntake: (id: string, note?: string) => void
  denyIntake: (id: string, note?: string) => void
  getIntake: (id: string) => Intake | undefined
}

// Create context with undefined default
const AppContext = createContext<AppContextValue | undefined>(undefined)

// Seed data for testing
const seedIntakes: Intake[] = [
  {
    id: "seed-1",
    fullName: "Test Patient (Seed Data)",
    dateOfBirth: "1990-01-15",
    email: "test@example.com",
    phone: "(555) 123-4567",
    address: "123 Test Street, Demo City, ST 12345",
    height: "5'10\"",
    weight: "175 lbs",
    goalWeight: "165 lbs",
    medicalHistoryFlag: false,
    medicalHistoryNotes: "",
    status: "Submitted",
    submittedAt: new Date().toISOString(),
  },
]

const seedAuditLog: AuditLogEntry[] = [
  {
    id: "seed-audit-1",
    timestamp: new Date().toISOString(),
    role: "Patient",
    action: "Intake submitted",
    patientName: "Test Patient (Seed Data)",
    intakeId: "seed-1",
  },
]

// Provider component
export function AppProvider({ children }: { children: ReactNode }) {
  const [intakes, setIntakes] = useState<Intake[]>(seedIntakes)
  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>(seedAuditLog)

  // Helper to add audit log entry
  const addAuditEntry = useCallback((
    role: "Patient" | "Clinician" | "System",
    action: string,
    patientName: string,
    intakeId: string
  ) => {
    const entry: AuditLogEntry = {
      id: generateId(),
      timestamp: new Date().toISOString(),
      role,
      action,
      patientName,
      intakeId,
    }
    setAuditLog((prev) => [entry, ...prev])
  }, [])

  // Submit a new intake (Patient action)
  const submitIntake = useCallback((data: IntakeFormData) => {
    const newIntake: Intake = {
      ...data,
      id: generateId(),
      status: "Submitted",
      submittedAt: new Date().toISOString(),
    }
    setIntakes((prev) => [...prev, newIntake])
    addAuditEntry("Patient", "Intake submitted", data.fullName, newIntake.id)
  }, [addAuditEntry])

  // View an intake (Clinician action) - transitions Submitted -> In Review
  const viewIntake = useCallback((id: string) => {
    setIntakes((prev) => {
      let transitioned = false
      const updated = prev.map((intake) => {
        if (intake.id === id && intake.status === "Submitted") {
          transitioned = true
          return { ...intake, status: "In Review" as IntakeStatus }
        }
        return intake
      })
      // Add audit entry outside the map to avoid closure issues
      if (transitioned) {
        const intake = prev.find(i => i.id === id)
        if (intake) {
          setTimeout(() => addAuditEntry("Clinician", "Clinician viewed intake", intake.fullName, id), 0)
        }
      }
      return updated
    })
  }, [addAuditEntry])

  // Approve an intake (Clinician action)
  const approveIntake = useCallback((id: string, note?: string) => {
    setIntakes((prev) => {
      let transitioned = false
      const updated = prev.map((intake) => {
        if (intake.id === id && intake.status === "In Review") {
          transitioned = true
          return {
            ...intake,
            status: "Approved" as IntakeStatus,
            clinicianNote: note || intake.clinicianNote,
          }
        }
        return intake
      })
      if (transitioned) {
        const intake = prev.find(i => i.id === id)
        if (intake) {
          setTimeout(() => addAuditEntry("Clinician", "Clinician approved intake", intake.fullName, id), 0)
        }
      }
      return updated
    })
  }, [addAuditEntry])

  // Deny an intake (Clinician action)
  const denyIntake = useCallback((id: string, note?: string) => {
    setIntakes((prev) => {
      let transitioned = false
      const updated = prev.map((intake) => {
        if (intake.id === id && intake.status === "In Review") {
          transitioned = true
          return {
            ...intake,
            status: "Denied" as IntakeStatus,
            clinicianNote: note || intake.clinicianNote,
          }
        }
        return intake
      })
      if (transitioned) {
        const intake = prev.find(i => i.id === id)
        if (intake) {
          setTimeout(() => addAuditEntry("Clinician", "Clinician denied intake", intake.fullName, id), 0)
        }
      }
      return updated
    })
  }, [addAuditEntry])

  // Get a specific intake by ID
  const getIntake = useCallback((id: string) => {
    return intakes.find((intake) => intake.id === id)
  }, [intakes])

  const value: AppContextValue = useMemo(() => ({
    intakes,
    auditLog,
    submitIntake,
    viewIntake,
    approveIntake,
    denyIntake,
    getIntake,
  }), [intakes, auditLog, submitIntake, viewIntake, approveIntake, denyIntake, getIntake])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// Custom hook to use the app context
export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}
