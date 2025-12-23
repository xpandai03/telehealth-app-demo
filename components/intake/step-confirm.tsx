"use client"

import { IntakeFormData } from "@/lib/types"
import { Button } from "@/components/ui/button"

interface StepConfirmProps {
  formData: IntakeFormData
  onSubmit: () => void
  onBack: () => void
}

export function StepConfirm({ formData, onSubmit, onBack }: StepConfirmProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8">
      {/* Step Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#0F172A]">Review Your Information</h2>
        <p className="text-sm text-[#64748B] mt-1">Please confirm your details before submitting</p>
      </div>

      {/* Review Sections */}
      <div className="space-y-5">
        {/* Personal Information */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-[#334155]">Personal Information</h3>
          <div className="bg-slate-50 rounded-lg p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Name</span>
              <span className="font-medium text-[#0F172A]">{formData.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Date of Birth</span>
              <span className="font-medium text-[#0F172A]">{formData.dateOfBirth}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Email</span>
              <span className="font-medium text-[#0F172A]">{formData.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Phone</span>
              <span className="font-medium text-[#0F172A]">{formData.phone}</span>
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-[#334155]">Address</h3>
          <div className="bg-slate-50 rounded-lg p-4 text-sm">
            <span className="font-medium text-[#0F172A]">{formData.address}</span>
          </div>
        </div>

        {/* Health Information */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-[#334155]">Health Information</h3>
          <div className="bg-slate-50 rounded-lg p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Height</span>
              <span className="font-medium text-[#0F172A]">{formData.height}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Current Weight</span>
              <span className="font-medium text-[#0F172A]">{formData.weight}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Goal Weight</span>
              <span className="font-medium text-[#0F172A]">{formData.goalWeight}</span>
            </div>
          </div>
        </div>

        {/* Medical History */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-[#334155]">Medical History</h3>
          <div className="bg-slate-50 rounded-lg p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Pre-existing Conditions</span>
              <span className="font-medium text-[#0F172A]">{formData.medicalHistoryFlag ? "Yes" : "No"}</span>
            </div>
            {formData.medicalHistoryNotes && (
              <div className="pt-2 border-t border-slate-200">
                <span className="text-[#64748B] block mb-1">Notes</span>
                <span className="font-medium text-[#0F172A]">{formData.medicalHistoryNotes}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Clinician Review Notice */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
        <p className="text-sm text-[#1E40AF]">
          A licensed clinician will review your information and contact you shortly.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex items-center gap-4">
        <button
          type="button"
          onClick={onBack}
          className="text-sm font-medium text-[#64748B] hover:text-[#334155]"
        >
          Back
        </button>
        <Button
          className="flex-1 h-12 bg-[#16A34A] hover:bg-[#15803D] text-white font-medium"
          onClick={onSubmit}
        >
          Submit Intake
        </Button>
      </div>
    </div>
  )
}
