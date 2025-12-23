"use client"

import type React from "react"
import { useState, useRef } from "react"
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import { useApp } from "@/lib/store"
import { useRouter } from "next/router"

type QuestionType = "text" | "mcq" | "textarea"

interface Question {
  id: string
  question: string
  type: QuestionType
  placeholder?: string
  options?: string[]
  inputType?: string
}

const questions: Question[] = [
  {
    id: "fullName",
    question: "What is your full name?",
    type: "text",
    placeholder: "Enter your full name",
  },
  {
    id: "dateOfBirth",
    question: "When were you born?",
    type: "text",
    placeholder: "MM/DD/YYYY",
    inputType: "date",
  },
  {
    id: "email",
    question: "What's your email address?",
    type: "text",
    placeholder: "you@example.com",
    inputType: "email",
  },
  {
    id: "phone",
    question: "What's your phone number?",
    type: "text",
    placeholder: "(555) 123-4567",
    inputType: "tel",
  },
  {
    id: "address",
    question: "What is your current address?",
    type: "textarea",
    placeholder: "Street, City, State, ZIP",
  },
  {
    id: "height",
    question: "What is your height?",
    type: "text",
    placeholder: "e.g., 5'10\" or 178 cm",
  },
  {
    id: "weight",
    question: "What is your current weight?",
    type: "text",
    placeholder: "e.g., 175 lbs or 79 kg",
  },
  {
    id: "goalWeight",
    question: "What is your goal weight?",
    type: "text",
    placeholder: "e.g., 165 lbs or 75 kg",
  },
  {
    id: "medicalHistory",
    question: "Do you have any pre-existing medical conditions?",
    type: "mcq",
    options: ["No, I don't have any", "Yes, I have some conditions"],
  },
  {
    id: "medicalNotes",
    question: "Please describe your medical conditions",
    type: "textarea",
    placeholder: "List any conditions, medications, or relevant health information...",
  },
]

export function DesignedIntakeForm() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [isComplete, setIsComplete] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const { submitIntake } = useApp()
  const router = useRouter()

  // Mouse position for magnetic effect
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 200 }
  const x = useSpring(mouseX, springConfig)
  const y = useSpring(mouseY, springConfig)

  // Transform for parallax on the large number
  const numberX = useTransform(x, [-200, 200], [-20, 20])
  const numberY = useTransform(y, [-200, 200], [-10, 10])

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (rect) {
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      mouseX.set(e.clientX - centerX)
      mouseY.set(e.clientY - centerY)
    }
  }

  const currentQuestion = questions[activeIndex]

  // Skip medical notes if user answered "No" to medical history
  const getNextIndex = (currentIdx: number) => {
    const nextIdx = currentIdx + 1
    if (nextIdx >= questions.length) return questions.length
    // Skip medical notes if no medical conditions
    if (questions[nextIdx].id === "medicalNotes" && answers["medicalHistory"] === "No, I don't have any") {
      return nextIdx + 1
    }
    return nextIdx
  }

  const getPrevIndex = (currentIdx: number) => {
    const prevIdx = currentIdx - 1
    if (prevIdx < 0) return 0
    // Skip medical notes going backwards if no medical conditions
    if (questions[prevIdx].id === "medicalNotes" && answers["medicalHistory"] === "No, I don't have any") {
      return prevIdx - 1
    }
    return prevIdx
  }

  const goNext = () => {
    const nextIdx = getNextIndex(activeIndex)
    if (nextIdx >= questions.length) {
      // Submit to the store
      submitIntake({
        fullName: answers.fullName || "",
        dateOfBirth: answers.dateOfBirth || "",
        email: answers.email || "",
        phone: answers.phone || "",
        address: answers.address || "",
        height: answers.height || "",
        weight: answers.weight || "",
        goalWeight: answers.goalWeight || "",
        medicalHistoryFlag: answers.medicalHistory === "Yes, I have some conditions",
        medicalHistoryNotes: answers.medicalNotes || "",
      })
      setIsComplete(true)
    } else {
      setActiveIndex(nextIdx)
    }
  }

  const goPrev = () => {
    const prevIdx = getPrevIndex(activeIndex)
    setActiveIndex(Math.max(0, prevIdx))
  }

  const handleAnswerChange = (value: string) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: value }))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && currentQuestion.type !== "textarea") {
      e.preventDefault()
      if (answers[currentQuestion.id]?.trim()) {
        goNext()
      }
    }
  }

  const currentAnswer = answers[currentQuestion?.id] || ""

  // Calculate actual progress accounting for skipped questions
  const totalQuestions = answers["medicalHistory"] === "No, I don't have any"
    ? questions.length - 1
    : questions.length
  const currentStep = Math.min(activeIndex + 1, totalQuestions)

  if (isComplete) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center px-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 mb-8"
          >
            <CheckCircle2 className="h-10 w-10 text-white" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl font-light bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-4"
          >
            Thank you
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-slate-500 text-lg mb-8"
          >
            Your intake has been submitted successfully.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            onClick={() => router.push("/clinician")}
            className="px-8 py-3 bg-slate-900 text-white rounded-full text-sm font-medium hover:bg-slate-800 transition-colors"
          >
            View Clinician Dashboard
          </motion.button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-white overflow-hidden">
      <div ref={containerRef} className="relative w-full max-w-5xl px-8" onMouseMove={handleMouseMove}>
        {/* Oversized index number - positioned to bleed off left edge */}
        <motion.div
          className="absolute -left-8 top-1/2 -translate-y-1/2 text-[28rem] font-bold text-slate-100 select-none pointer-events-none leading-none tracking-tighter"
          style={{ x: numberX, y: numberY }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {String(activeIndex + 1).padStart(2, "0")}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* Main content - asymmetric layout */}
        <div className="relative flex">
          {/* Left column - vertical text */}
          <div className="flex flex-col items-center justify-center pr-16 border-r border-slate-200">
            <motion.span
              className="text-xs font-mono text-slate-400 tracking-widest uppercase"
              style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Patient Intake
            </motion.span>

            {/* Vertical progress line */}
            <div className="relative h-32 w-px bg-slate-200 mt-8">
              <motion.div
                className="absolute top-0 left-0 w-full bg-gradient-to-b from-emerald-500 to-teal-600 origin-top"
                animate={{
                  height: `${(currentStep / totalQuestions) * 100}%`,
                }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            {/* Step counter */}
            <motion.span
              className="text-xs font-mono text-slate-400 mt-4"
              key={activeIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {currentStep}/{totalQuestions}
            </motion.span>
          </div>

          {/* Center - main content */}
          <div className="flex-1 pl-16 py-12">
            {/* Category badge */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="mb-8"
              >
                <span className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 border border-slate-200 rounded-full px-3 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500" />
                  {currentQuestion.type === "mcq" ? "Select One" : "Your Answer"}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Question with character reveal */}
            <div className="relative mb-12 min-h-[100px]">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={activeIndex}
                  className="text-4xl md:text-5xl font-light leading-[1.15] tracking-tight"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {currentQuestion.question.split(" ").map((word, i) => (
                    <motion.span
                      key={i}
                      className="inline-block mr-[0.3em] bg-gradient-to-r from-slate-800 via-emerald-700 to-teal-700 bg-clip-text text-transparent"
                      variants={{
                        hidden: { opacity: 0, y: 20, rotateX: 90 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          rotateX: 0,
                          transition: {
                            duration: 0.5,
                            delay: i * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        },
                        exit: {
                          opacity: 0,
                          y: -10,
                          transition: { duration: 0.2, delay: i * 0.02 },
                        },
                      }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.h2>
              </AnimatePresence>
            </div>

            {/* Input area */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="mb-12"
              >
                {currentQuestion.type === "mcq" && currentQuestion.options ? (
                  <div className="space-y-3">
                    {currentQuestion.options.map((option, idx) => (
                      <motion.button
                        key={option}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + idx * 0.1 }}
                        onClick={() => handleAnswerChange(option)}
                        className={`w-full text-left px-6 py-4 rounded-xl border-2 transition-all duration-300 ${
                          currentAnswer === option
                            ? "border-emerald-500 bg-emerald-50 text-slate-900"
                            : "border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                              currentAnswer === option
                                ? "border-emerald-500 bg-emerald-500"
                                : "border-slate-300"
                            }`}
                          >
                            {currentAnswer === option && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-2 h-2 rounded-full bg-white"
                              />
                            )}
                          </div>
                          <span className="text-lg">{option}</span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                ) : currentQuestion.type === "textarea" ? (
                  <textarea
                    value={currentAnswer}
                    onChange={(e) => handleAnswerChange(e.target.value)}
                    placeholder={currentQuestion.placeholder}
                    rows={4}
                    className="w-full px-0 py-4 text-2xl bg-transparent border-0 border-b-2 border-slate-200 focus:border-emerald-500 focus:outline-none focus:ring-0 text-slate-900 placeholder:text-slate-300 resize-none transition-colors"
                  />
                ) : (
                  <input
                    type={currentQuestion.inputType || "text"}
                    value={currentAnswer}
                    onChange={(e) => handleAnswerChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={currentQuestion.placeholder}
                    autoFocus
                    className="w-full px-0 py-4 text-2xl bg-transparent border-0 border-b-2 border-slate-200 focus:border-emerald-500 focus:outline-none focus:ring-0 text-slate-900 placeholder:text-slate-300 transition-colors"
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation row */}
            <div className="flex items-end justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="flex items-center gap-4"
                >
                  {/* Animated line */}
                  <motion.div
                    className="w-8 h-px bg-gradient-to-r from-emerald-500 to-teal-500"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    style={{ originX: 0 }}
                  />
                  <div>
                    <p className="text-sm text-slate-400">
                      {currentAnswer ? "Press Enter or click Next" : "Type your answer"}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center gap-4">
                <motion.button
                  onClick={goPrev}
                  disabled={activeIndex === 0}
                  className="group relative w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center overflow-hidden disabled:opacity-30 disabled:cursor-not-allowed"
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-slate-900"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="relative z-10 text-slate-600 group-hover:text-white transition-colors"
                  >
                    <path
                      d="M10 12L6 8L10 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.button>

                <motion.button
                  onClick={goNext}
                  disabled={!currentAnswer?.trim() && currentQuestion.type !== "textarea"}
                  className="group relative w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center overflow-hidden disabled:opacity-30 disabled:cursor-not-allowed"
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-600"
                    initial={{ x: "100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="relative z-10 text-slate-600 group-hover:text-white transition-colors"
                  >
                    <path
                      d="M6 4L10 8L6 12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom branding */}
        <div className="absolute -bottom-16 left-0 right-0 overflow-hidden opacity-[0.04] pointer-events-none">
          <motion.div
            className="flex whitespace-nowrap text-6xl font-bold tracking-tight text-slate-900"
            animate={{ x: [0, -500] }}
            transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          >
            {[...Array(10)].map((_, i) => (
              <span key={i} className="mx-8">
                Altuva Wellness • Patient Care • Health Journey •
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
