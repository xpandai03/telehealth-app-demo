"use client"

import { useState, useEffect } from "react"
import { Intake, IntakeStatus } from "@/lib/types"
import { useApp } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { CheckCircle2, XCircle } from "lucide-react"

interface IntakeDetailDialogProps {
  intake: Intake | null
  open: boolean
  onClose: () => void
}

function getStatusColor(status: IntakeStatus): string {
  switch (status) {
    case "Submitted":
      return "bg-gray-100 text-gray-700"
    case "In Review":
      return "bg-yellow-100 text-yellow-700"
    case "Approved":
      return "bg-green-100 text-green-700"
    case "Denied":
      return "bg-red-100 text-red-700"
    default:
      return "bg-gray-100 text-gray-700"
  }
}

function formatDate(isoString: string): string {
  const date = new Date(isoString)
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })
}

export function IntakeDetailDialog({ intake, open, onClose }: IntakeDetailDialogProps) {
  const { viewIntake, approveIntake, denyIntake, getIntake } = useApp()
  const [note, setNote] = useState("")
  const [currentIntake, setCurrentIntake] = useState<Intake | null>(intake)

  // Trigger view transition when dialog opens with a Submitted intake
  useEffect(() => {
    if (open && intake && intake.status === "Submitted") {
      viewIntake(intake.id)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, intake?.id, intake?.status])

  // Keep current intake in sync with store
  useEffect(() => {
    if (intake) {
      setCurrentIntake(intake)
    }
  }, [intake])

  const handleApprove = () => {
    if (currentIntake) {
      approveIntake(currentIntake.id, note || undefined)
      onClose()
      setNote("")
    }
  }

  const handleDeny = () => {
    if (currentIntake) {
      denyIntake(currentIntake.id, note || undefined)
      onClose()
      setNote("")
    }
  }

  if (!currentIntake) return null

  const canTakeAction = currentIntake.status === "In Review"
  const isDecided = currentIntake.status === "Approved" || currentIntake.status === "Denied"

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <DialogTitle className="text-xl">{currentIntake.fullName}</DialogTitle>
            <Badge className={getStatusColor(currentIntake.status)} variant="secondary">
              {currentIntake.status}
            </Badge>
          </div>
          <DialogDescription>
            Submitted {formatDate(currentIntake.submittedAt)}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Personal Information */}
          <div className="space-y-3">
            <h3 className="font-medium text-gray-900 dark:text-white">Personal Information</h3>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Date of Birth</span>
                <span className="font-medium">{currentIntake.dateOfBirth}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Email</span>
                <span className="font-medium">{currentIntake.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Phone</span>
                <span className="font-medium">{currentIntake.phone}</span>
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="space-y-3">
            <h3 className="font-medium text-gray-900 dark:text-white">Address</h3>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-sm">
              <span className="font-medium">{currentIntake.address}</span>
            </div>
          </div>

          {/* Health Information */}
          <div className="space-y-3">
            <h3 className="font-medium text-gray-900 dark:text-white">Health Information</h3>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Height</span>
                <span className="font-medium">{currentIntake.height}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Current Weight</span>
                <span className="font-medium">{currentIntake.weight}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Goal Weight</span>
                <span className="font-medium">{currentIntake.goalWeight}</span>
              </div>
            </div>
          </div>

          {/* Medical History */}
          <div className="space-y-3">
            <h3 className="font-medium text-gray-900 dark:text-white">Medical History</h3>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Pre-existing Conditions</span>
                <span className="font-medium">{currentIntake.medicalHistoryFlag ? "Yes" : "No"}</span>
              </div>
              {currentIntake.medicalHistoryNotes && (
                <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-gray-500 block mb-1">Notes</span>
                  <span className="font-medium">{currentIntake.medicalHistoryNotes}</span>
                </div>
              )}
            </div>
          </div>

          {/* Clinician Note (if exists) */}
          {currentIntake.clinicianNote && (
            <div className="space-y-3">
              <h3 className="font-medium text-gray-900 dark:text-white">Clinician Note</h3>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-sm">
                <span className="font-medium text-blue-800 dark:text-blue-200">
                  {currentIntake.clinicianNote}
                </span>
              </div>
            </div>
          )}

          {/* Add Note Section (for In Review status) */}
          {canTakeAction && (
            <div className="space-y-3">
              <Label htmlFor="clinician-note">Add Internal Note (Optional)</Label>
              <Textarea
                id="clinician-note"
                placeholder="Add any notes about this intake..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
              />
            </div>
          )}
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          {canTakeAction ? (
            <>
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDeny}
                className="bg-red-600 hover:bg-red-700"
              >
                <XCircle className="h-4 w-4 mr-2" />
                Deny
              </Button>
              <Button
                onClick={handleApprove}
                className="bg-green-600 hover:bg-green-700"
              >
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Approve
              </Button>
            </>
          ) : (
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
