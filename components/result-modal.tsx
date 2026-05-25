"use client"

import { useEffect, useState } from "react"
import Confetti from "react-confetti"
import { Button } from "@/components/ui/button"
import { Award, X } from "lucide-react"

interface ResultModalProps {
  isOpen: boolean
  onClose: () => void
  cgpa: number | null
  totalCredits: number
  weightedSum: number
}

// ── Circular SVG progress ring constants ──────────────────────
const RING_R = 52
const STROKE_W = 8
const NORM_R = RING_R - STROKE_W / 2
const CIRCUMFERENCE = NORM_R * 2 * Math.PI

export function ResultModal({ isOpen, onClose, cgpa, totalCredits, weightedSum }: ResultModalProps) {
  const [showConfetti, setShowConfetti] = useState(false)
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    if (isOpen && cgpa !== null) {
      setShowConfetti(true)
      const timer = setTimeout(() => setShowConfetti(false), 5000)
      return () => clearTimeout(timer)
    }
  }, [isOpen, cgpa])

  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => { if (e.key === "Escape" && isOpen) onClose() }
    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      document.body.style.overflow = "hidden"
    }
    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "unset"
    }
  }, [isOpen, onClose])

  if (!isOpen || cgpa === null) return null

  const getGradeDescription = (cgpa: number) => {
    if (cgpa >= 9.0) return "Outstanding Performance!"
    if (cgpa >= 8.0) return "Excellent Achievement!"
    if (cgpa >= 7.0) return "Very Good Work!"
    if (cgpa >= 6.0) return "Good Performance!"
    return "Keep Improving!"
  }

  const strokeDashoffset = CIRCUMFERENCE - (cgpa / 10) * CIRCUMFERENCE

  return (
    <>
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
          gravity={0.3}
        />
      )}

      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ backgroundColor: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
        onClick={onClose}
      >
        {/* Modal */}
        <div
          className="relative bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden animate-fade-in-scale"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClose() }}
            className="absolute top-3 right-3 z-50 p-1.5 rounded-full bg-white/90 hover:bg-white text-[#FF6B35] hover:text-[#FF6B35]/70 transition-colors shadow-md cursor-pointer"
            aria-label="Close"
            type="button"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Header */}
          <div
            className="px-6 pt-7 pb-5 text-white text-center"
            style={{ background: "linear-gradient(135deg, #FF6B35 0%, #ff9b6c 100%)" }}
          >
            <div className="flex justify-center mb-2">
              <Award className="w-10 h-10 text-white/90" />
            </div>
            <h2 className="text-xl font-bold font-heading tracking-tight">
              {getGradeDescription(cgpa)}
            </h2>
          </div>

          {/* Body */}
          <div className="px-6 py-6 space-y-5">

            {/* Circular progress + CGPA */}
            <div className="flex justify-center">
              <div className="relative inline-flex items-center justify-center">
                <svg width={RING_R * 2} height={RING_R * 2} className="-rotate-90">
                  {/* Track */}
                  <circle
                    cx={RING_R}
                    cy={RING_R}
                    r={NORM_R}
                    fill="none"
                    stroke="#F5E7C6"
                    strokeWidth={STROKE_W}
                  />
                  {/* Progress */}
                  <circle
                    cx={RING_R}
                    cy={RING_R}
                    r={NORM_R}
                    fill="none"
                    stroke="#FF6B35"
                    strokeWidth={STROKE_W}
                    strokeLinecap="round"
                    strokeDasharray={CIRCUMFERENCE}
                    strokeDashoffset={strokeDashoffset}
                    className="animate-draw-ring"
                  />
                </svg>

                {/* Center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span
                    className="text-3xl font-bold font-heading leading-none"
                    style={{ color: "#FF6B35" }}
                  >
                    {cgpa.toFixed(2)}
                  </span>
                  <span className="text-[10px] text-gray-400 font-medium mt-0.5">/ 10.0</span>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div style={{ borderTop: "1px solid #F3F4F6" }} />

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3">
              <div
                className="p-3 rounded-2xl text-center"
                style={{ backgroundColor: "#F5E7C6" }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#2B2B2B" }}>
                  Credits
                </p>
                <p className="text-2xl font-bold" style={{ color: "#FF6B35" }}>
                  {totalCredits}
                </p>
              </div>
              <div
                className="p-3 rounded-2xl text-center"
                style={{ backgroundColor: "#F5E7C6" }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#2B2B2B" }}>
                  Weighted Sum
                </p>
                <p className="text-2xl font-bold" style={{ color: "#FF6B35" }}>
                  {weightedSum.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Formula */}
            <div
              className="px-4 py-3 rounded-2xl border-2"
              style={{ backgroundColor: "#F5E7C6", borderColor: "rgba(255,107,53,0.35)" }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#2B2B2B" }}>
                Formula Used
              </p>
              <p className="text-xs font-mono" style={{ color: "#FF6B35" }}>
                CGPA = Σ(SGPA × Credits) / Σ(Credits)
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 pb-6">
            <Button
              onClick={onClose}
              className="w-full h-11 text-white rounded-2xl font-semibold tracking-wide transition-all hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
              style={{ background: "linear-gradient(135deg, #FF6B35 0%, #ff8c5a 100%)" }}
            >
              Close
            </Button>
          </div>

        </div>
      </div>
    </>
  )
}
