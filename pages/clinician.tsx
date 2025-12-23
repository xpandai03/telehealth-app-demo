import { useState, useEffect } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PatientQueue } from "@/components/clinician/patient-queue"
import { AuditLogTable } from "@/components/clinician/audit-log-table"
import {
  Users2,
  ScrollText,
  FileText,
  Menu,
} from "lucide-react"

function ClinicianSidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        className="lg:hidden fixed top-4 left-4 z-[70] p-2 rounded-lg bg-white dark:bg-[#0F0F12] shadow-md"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <Menu className="h-5 w-5 text-gray-600 dark:text-gray-300" />
      </button>
      <nav
        className={`
          fixed inset-y-0 left-0 z-[70] w-64 bg-white dark:bg-[#0F0F12] transform transition-transform duration-200 ease-in-out
          lg:translate-x-0 lg:static lg:w-64 border-r border-gray-200 dark:border-[#1F1F23]
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="h-full flex flex-col">
          <div className="h-16 px-6 flex items-center border-b border-gray-200 dark:border-[#1F1F23]">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-lg font-semibold text-gray-900 dark:text-white">
                Altuva
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto py-4 px-4">
            <div className="space-y-6">
              <div>
                <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Clinical
                </div>
                <div className="space-y-1">
                  <div
                    className="flex items-center px-3 py-2 text-sm rounded-md bg-gray-100 dark:bg-[#1F1F23] text-gray-900 dark:text-white font-medium"
                  >
                    <Users2 className="h-4 w-4 mr-3 flex-shrink-0" />
                    Patient Queue
                  </div>
                </div>
              </div>

              <div>
                <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Forms
                </div>
                <div className="space-y-1">
                  <Link
                    href="/intake"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center px-3 py-2 text-sm rounded-md transition-colors text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-[#1F1F23]"
                  >
                    <FileText className="h-4 w-4 mr-3 flex-shrink-0" />
                    Patient Intake Form
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="px-4 py-4 border-t border-gray-200 dark:border-[#1F1F23]">
            <p className="text-xs text-gray-400 text-center">
              Phase 1 Demo
            </p>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-[65] lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  )
}

function TopNav() {
  return (
    <div className="h-full px-6 flex items-center justify-between">
      <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
        Clinician Dashboard
      </h1>
      <div className="text-sm text-gray-500">
        Phase 1 Demo
      </div>
    </div>
  )
}

export default function ClinicianPage() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className={`flex h-screen ${theme === "dark" ? "dark" : ""}`}>
      <ClinicianSidebar />
      <div className="w-full flex flex-1 flex-col">
        <header className="h-16 border-b border-gray-200 dark:border-[#1F1F23]">
          <TopNav />
        </header>
        <main className="flex-1 overflow-auto p-6 bg-white dark:bg-[#0F0F12]">
          <Tabs defaultValue="queue" className="space-y-6">
            <TabsList className="bg-gray-100 dark:bg-gray-800">
              <TabsTrigger value="queue" className="flex items-center gap-2">
                <Users2 className="h-4 w-4" />
                Patient Queue
              </TabsTrigger>
              <TabsTrigger value="audit" className="flex items-center gap-2">
                <ScrollText className="h-4 w-4" />
                Audit Log
              </TabsTrigger>
            </TabsList>

            <TabsContent value="queue">
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Patient Intakes
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    Review and manage patient intake submissions
                  </p>
                </div>
                <PatientQueue />
              </div>
            </TabsContent>

            <TabsContent value="audit">
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Audit Log
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    Complete history of all intake activity
                  </p>
                </div>
                <AuditLogTable />
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
