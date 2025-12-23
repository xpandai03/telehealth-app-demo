"use client"

import { useApp } from "@/lib/store"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ScrollText } from "lucide-react"

function formatTimestamp(isoString: string): string {
  const date = new Date(isoString)
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
  })
}

function getRoleBadgeColor(role: string): string {
  switch (role) {
    case "Patient":
      return "bg-blue-100 text-blue-700"
    case "Clinician":
      return "bg-purple-100 text-purple-700"
    case "System":
      return "bg-gray-100 text-gray-700"
    default:
      return "bg-gray-100 text-gray-700"
  }
}

export function AuditLogTable() {
  const { auditLog } = useApp()

  if (auditLog.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="rounded-full bg-gray-100 p-4 mb-4">
          <ScrollText className="h-8 w-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">
          No activity yet
        </h3>
        <p className="text-gray-500 dark:text-gray-400 max-w-sm">
          All intake submissions and clinical actions will be logged here for auditing purposes.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50 dark:bg-gray-800/50">
            <TableHead className="font-semibold">Timestamp</TableHead>
            <TableHead className="font-semibold">Role</TableHead>
            <TableHead className="font-semibold">Action</TableHead>
            <TableHead className="font-semibold">Patient</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {auditLog.map((entry) => (
            <TableRow key={entry.id}>
              <TableCell className="text-gray-500 font-mono text-sm">
                {formatTimestamp(entry.timestamp)}
              </TableCell>
              <TableCell>
                <Badge className={getRoleBadgeColor(entry.role)} variant="secondary">
                  {entry.role}
                </Badge>
              </TableCell>
              <TableCell className="font-medium">{entry.action}</TableCell>
              <TableCell className="text-gray-600 dark:text-gray-300">
                {entry.patientName}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
