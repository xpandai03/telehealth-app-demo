"use client"

import { IntakeFormData } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface StepHistoryProps {
  formData: IntakeFormData
  updateFormData: (updates: Partial<IntakeFormData>) => void
  onNext: () => void
  onBack: () => void
}

export function StepHistory({ formData, updateFormData, onNext, onBack }: StepHistoryProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8">
      {/* Step Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#0F172A]">Medical History</h2>
        <p className="text-sm text-[#64748B] mt-1">Please share any relevant medical information</p>
      </div>

      {/* Form Fields */}
      <div className="space-y-6">
        <div className="space-y-4">
          <Label className="text-sm font-medium text-[#334155]">
            Do you have any pre-existing medical conditions?
          </Label>
          <RadioGroup
            value={formData.medicalHistoryFlag ? "yes" : "no"}
            onValueChange={(value) => updateFormData({ medicalHistoryFlag: value === "yes" })}
            className="flex gap-6"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="yes" id="yes" className="border-[#CBD5E1] text-[#2563EB]" />
              <Label htmlFor="yes" className="font-normal text-[#334155] cursor-pointer">Yes</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="no" id="no" className="border-[#CBD5E1] text-[#2563EB]" />
              <Label htmlFor="no" className="font-normal text-[#334155] cursor-pointer">No</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes" className="text-sm font-medium text-[#334155]">
            Additional Notes <span className="text-[#94A3B8] font-normal">(Optional)</span>
          </Label>
          <Textarea
            id="notes"
            placeholder="Please describe any medications, allergies, or conditions we should be aware of..."
            value={formData.medicalHistoryNotes}
            onChange={(e) => updateFormData({ medicalHistoryNotes: e.target.value })}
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
          className="flex-1 h-12 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium"
          onClick={onNext}
        >
          Continue
        </Button>
      </div>
    </div>
  )
}
