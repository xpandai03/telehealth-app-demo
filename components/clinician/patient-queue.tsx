"use client"

import { useState } from "react"
import { useApp } from "@/lib/store"
import { Intake, IntakeStatus } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { IntakeDetailDialog } from "./intake-detail-dialog"
import { Eye } from "lucide-react"

function getStatusBadgeVariant(status: IntakeStatus): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "Submitted":
      return "secondary"
    case "In Review":
      return "outline"
    case "Approved":
      return "default"
    case "Denied":
      return "destructive"
    default:
      return "secondary"
  }
}

function getStatusColor(status: IntakeStatus): string {
  switch (status) {
    case "Submitted":
      return "bg-gray-100 text-gray-700 hover:bg-gray-100"
    case "In Review":
      return "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
    case "Approved":
      return "bg-green-100 text-green-700 hover:bg-green-100"
    case "Denied":
      return "bg-red-100 text-red-700 hover:bg-red-100"
    default:
      return "bg-gray-100 text-gray-700 hover:bg-gray-100"
  }
}

function formatDate(isoString: string): string {
  const date = new Date(isoString)
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })
}

export function PatientQueue() {
  const { intakes } = useApp()
  const [selectedIntake, setSelectedIntake] = useState<Intake | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const handleViewIntake = (intake: Intake) => {
    setSelectedIntake(intake)
    setDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setDialogOpen(false)
    setSelectedIntake(null)
  }

  if (intakes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="rounded-full bg-gray-100 p-4 mb-4">
          <Eye className="h-8 w-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">
          No intakes yet
        </h3>
        <p className="text-gray-500 dark:text-gray-400 max-w-sm">
          Patient intakes will appear here once submitted. Share the intake form with patients to get started.
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 dark:bg-gray-800/50">
              <TableHead className="font-semibold">Patient Name</TableHead>
              <TableHead className="font-semibold">Submitted</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
              <TableHead className="font-semibold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {intakes.map((intake) => (
              <TableRow key={intake.id}>
                <TableCell className="font-medium">{intake.fullName}</TableCell>
                <TableCell className="text-gray-500">
                  {formatDate(intake.submittedAt)}
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(intake.status)} variant="secondary">
                    {intake.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleViewIntake(intake)}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <IntakeDetailDialog
        intake={selectedIntake}
        open={dialogOpen}
        onClose={handleCloseDialog}
      />
    </>
  )
}
