"use client"

import { useEffect } from "react"
import { Info, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface InfoModalProps {
  isOpen: boolean
  onClose: () => void
}

const steps = [
  {
    title: "Enter SGPA",
    body: "Enter your Semester Grade Point Average (1–10) for each semester. SGPA must be between 1.0 and 10.0.",
  },
  {
    title: "Enter Credits",
    body: "Enter the total credits for that semester. Credits must be greater than 0.",
  },
  {
    title: "Add More Semesters",
    body: "Click “Add Semester” to add more rows as needed. You can delete semesters except the last one.",
  },
  {
    title: "Calculate",
    body: "Click “Calculate CGPA” to see your result with a celebration! You can then share or download your result as an image.",
  },
]

export function InfoModal({ isOpen, onClose }: InfoModalProps) {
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

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto animate-fade-in-scale"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white/90 hover:bg-white text-[#FF6B35] hover:text-[#FF6B35]/70 transition-colors shadow-md"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div
          className="px-6 pt-6 pb-5 text-white rounded-t-3xl"
          style={{ background: "linear-gradient(135deg, #FF6B35 0%, #ff9b6c 100%)" }}
        >
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-xl bg-white/20">
              <Info className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold font-heading">How to Use</h2>
          </div>
        </div>

        {/* Steps */}
        <div className="p-6 space-y-3">
          {steps.map((step, i) => (
            <div
              key={i}
              className="flex gap-3 p-4 rounded-2xl animate-slide-in-left"
              style={{
                backgroundColor: "rgba(245, 231, 198, 0.55)",
                border: "1px solid rgba(255,107,53,0.15)",
                animationDelay: `${i * 70}ms`,
              }}
            >
              {/* Step number */}
              <div
                className="flex-shrink-0 w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold text-white shadow-sm mt-0.5"
                style={{ background: "linear-gradient(135deg, #FF6B35 0%, #ff8c5a 100%)" }}
              >
                {i + 1}
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-0.5" style={{ color: "#2B2B2B" }}>
                  {step.title}
                </h4>
                <p className="text-xs leading-relaxed" style={{ color: "#2B2B2B99" }}>
                  {step.body}
                </p>
              </div>
            </div>
          ))}

          {/* Formula */}
          <div
            className="px-4 py-3 rounded-2xl border-2 mt-1"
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
            Got it!
          </Button>
        </div>

      </div>
    </div>
  )
}
