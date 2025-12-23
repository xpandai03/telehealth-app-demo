"use client"

import { IntakeFormData } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

interface StepAddressProps {
  formData: IntakeFormData
  updateFormData: (updates: Partial<IntakeFormData>) => void
  onNext: () => void
  onBack: () => void
}

export function StepAddress({ formData, updateFormData, onNext, onBack }: StepAddressProps) {
  const isValid = formData.address.trim().length > 0

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8">
      {/* Step Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#0F172A]">Address</h2>
        <p className="text-sm text-[#64748B] mt-1">Where can we reach you?</p>
      </div>

      {/* Form Fields */}
      <div className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="address" className="text-sm font-medium text-[#334155]">
            Full Address
          </Label>
          <Textarea
            id="address"
            placeholder="Enter your street address, city, state, and ZIP code"
            value={formData.address}
            onChange={(e) => updateFormData({ address: e.target.value })}
            rows={4}
            className="bg-white border-[#CBD5E1] text-slate-900 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] placeholder:text-slate-400 resize-none"
          />
        </div>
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
          className="flex-1 h-12 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium disabled:bg-slate-200 disabled:text-slate-400"
          onClick={onNext}
          disabled={!isValid}
        >
          Continue
        </Button>
      </div>
    </div>
  )
}
