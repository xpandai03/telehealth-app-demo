"use client"

import { IntakeFormData } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface StepPersonalProps {
  formData: IntakeFormData
  updateFormData: (updates: Partial<IntakeFormData>) => void
  onNext: () => void
}

export function StepPersonal({ formData, updateFormData, onNext }: StepPersonalProps) {
  const isValid = formData.fullName && formData.dateOfBirth && formData.email && formData.phone

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8">
      {/* Step Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#0F172A]">Personal Information</h2>
        <p className="text-sm text-[#64748B] mt-1">Please provide your contact details</p>
      </div>

      {/* Form Fields */}
      <div className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="fullName" className="text-sm font-medium text-[#334155]">
            Full Name
          </Label>
          <Input
            id="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={(e) => updateFormData({ fullName: e.target.value })}
            className="h-12 bg-white border-[#CBD5E1] text-slate-900 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] placeholder:text-slate-400"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="dateOfBirth" className="text-sm font-medium text-[#334155]">
            Date of Birth
          </Label>
          <Input
            id="dateOfBirth"
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) => updateFormData({ dateOfBirth: e.target.value })}
            className="h-12 bg-white border-[#CBD5E1] text-slate-900 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium text-[#334155]">
            Email Address
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) => updateFormData({ email: e.target.value })}
            className="h-12 bg-white border-[#CBD5E1] text-slate-900 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] placeholder:text-slate-400"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="text-sm font-medium text-[#334155]">
            Phone Number
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="(555) 123-4567"
            value={formData.phone}
            onChange={(e) => updateFormData({ phone: e.target.value })}
            className="h-12 bg-white border-[#CBD5E1] text-slate-900 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-8">
        <Button
          className="w-full h-12 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium disabled:bg-slate-200 disabled:text-slate-400"
          onClick={onNext}
          disabled={!isValid}
        >
          Continue
        </Button>
      </div>
    </div>
  )
}
