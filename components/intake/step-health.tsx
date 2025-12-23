"use client"

import { IntakeFormData } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface StepHealthProps {
  formData: IntakeFormData
  updateFormData: (updates: Partial<IntakeFormData>) => void
  onNext: () => void
  onBack: () => void
}

export function StepHealth({ formData, updateFormData, onNext, onBack }: StepHealthProps) {
  const isValid = formData.height && formData.weight && formData.goalWeight

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8">
      {/* Step Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#0F172A]">Health Information</h2>
        <p className="text-sm text-[#64748B] mt-1">Tell us about your current health metrics</p>
      </div>

      {/* Form Fields */}
      <div className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="height" className="text-sm font-medium text-[#334155]">
            Height
          </Label>
          <Input
            id="height"
            placeholder="e.g., 5'10&quot; or 178 cm"
            value={formData.height}
            onChange={(e) => updateFormData({ height: e.target.value })}
            className="h-12 bg-white border-[#CBD5E1] text-slate-900 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] placeholder:text-slate-400"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="weight" className="text-sm font-medium text-[#334155]">
            Current Weight
          </Label>
          <Input
            id="weight"
            placeholder="e.g., 180 lbs or 82 kg"
            value={formData.weight}
            onChange={(e) => updateFormData({ weight: e.target.value })}
            className="h-12 bg-white border-[#CBD5E1] text-slate-900 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] placeholder:text-slate-400"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="goalWeight" className="text-sm font-medium text-[#334155]">
            Goal Weight
          </Label>
          <Input
            id="goalWeight"
            placeholder="e.g., 165 lbs or 75 kg"
            value={formData.goalWeight}
            onChange={(e) => updateFormData({ goalWeight: e.target.value })}
            className="h-12 bg-white border-[#CBD5E1] text-slate-900 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] placeholder:text-slate-400"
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
