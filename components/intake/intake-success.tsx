"use client"

import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/router"

export function IntakeSuccess() {
  const router = useRouter()

  const handleViewClinician = () => {
    router.push("/clinician")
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

      {/* Success Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8 max-w-md w-full text-center">
          {/* Success Icon */}
          <div className="mx-auto mb-5">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-50">
              <CheckCircle2 className="h-10 w-10 text-[#16A34A]" />
            </div>
          </div>

          {/* Success Message */}
          <h2 className="text-xl font-semibold text-[#0F172A] mb-2">Intake Submitted</h2>
          <p className="text-sm text-[#64748B]">
            Thank you for completing your intake form
          </p>

          {/* Info Text */}
          <p className="text-sm text-[#334155] mt-6">
            Your information has been received and is now pending clinical review.
            A member of our care team will review your submission shortly.
          </p>

          {/* What happens next */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100 text-left">
            <p className="text-sm font-medium text-[#1E40AF]">What happens next?</p>
            <p className="text-sm text-[#1E40AF] mt-1">
              A licensed clinician will review your information and contact you shortly.
            </p>
          </div>

          {/* Demo Link */}
          <div className="mt-8">
            <Button
              className="w-full h-12 bg-[#0F172A] text-white hover:bg-[#1E293B] font-medium"
              onClick={handleViewClinician}
            >
              View Clinician Dashboard (Demo)
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
