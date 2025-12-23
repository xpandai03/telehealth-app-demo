"use client"

import { useState } from "react"
import { IntakeFormData } from "@/lib/types"
import { useApp } from "@/lib/store"
import { StepPersonal } from "./step-personal"
import { StepAddress } from "./step-address"
import { StepHealth } from "./step-health"
import { StepHistory } from "./step-history"
import { StepConfirm } from "./step-confirm"
import { IntakeSuccess } from "./intake-success"

const TOTAL_STEPS = 5

const initialFormData: IntakeFormData = {
  fullName: "",
  dateOfBirth: "",
  email: "",
  phone: "",
  address: "",
  height: "",
  weight: "",
  goalWeight: "",
  medicalHistoryFlag: false,
  medicalHistoryNotes: "",
}

export function IntakeForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<IntakeFormData>(initialFormData)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { submitIntake } = useApp()

  const updateFormData = (updates: Partial<IntakeFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }))
  }

  const nextStep = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const handleSubmit = () => {
    submitIntake(formData)
    setIsSubmitted(true)
  }

  const progressValue = (currentStep / TOTAL_STEPS) * 100

  if (isSubmitted) {
    return <IntakeSuccess />
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-5">
        <div className="max-w-md mx-auto">
          <h1 className="text-lg font-semibold text-[#0F172A]">Altuva Wellness</h1>
          <p className="text-sm text-[#64748B]">Patient Intake Form</p>
        </div>
      </header>

      {/* Progress Section */}
      <div className="bg-white border-b border-slate-100 px-6 py-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-[#334155]">
              Step {currentStep} of {TOTAL_STEPS}
            </span>
            <span className="text-xs text-[#64748B]">
              This takes about 3-5 minutes
            </span>
          </div>
          {/* Custom progress bar */}
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
              style={{ width: `${progressValue}%` }}
            />
          </div>
        </div>
      </div>

      {/* Form Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-8">
        <div className="w-full max-w-md">
          {currentStep === 1 && (
            <StepPersonal
              formData={formData}
              updateFormData={updateFormData}
              onNext={nextStep}
            />
          )}
          {currentStep === 2 && (
            <StepAddress
              formData={formData}
              updateFormData={updateFormData}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}
          {currentStep === 3 && (
            <StepHealth
              formData={formData}
              updateFormData={updateFormData}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}
          {currentStep === 4 && (
            <StepHistory
              formData={formData}
              updateFormData={updateFormData}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}
          {currentStep === 5 && (
            <StepConfirm
              formData={formData}
              onSubmit={handleSubmit}
              onBack={prevStep}
            />
          )}
        </div>
      </main>
    </div>
  )
}
