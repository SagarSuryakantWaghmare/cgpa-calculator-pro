"use client"

import { useEffect } from "react"
import { Info, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface InfoModalProps {
  isOpen: boolean
  onClose: () => void
}

export function InfoModal({ isOpen, onClose }: InfoModalProps) {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose()
    }
    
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
      style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
      onClick={onClose}
    >
      <div 
        className="relative bg-white rounded-lg shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 hover:bg-white text-[#FF6B35] hover:text-[#FF6B35]/80 transition-colors shadow-md"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="p-6 text-white" style={{ backgroundColor: "#FF6B35" }}>
          <div className="flex items-center gap-2">
            <Info className="h-6 w-6" />
            <h2 className="text-2xl font-bold font-heading">How to Use</h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-sm">
          <div>
            <h4 className="font-semibold mb-2" style={{ color: "#2B2B2B" }}>Step 1: Enter SGPA</h4>
            <p style={{ color: "#2B2B2B" }}>
              Enter your Semester Grade Point Average (1-10) for each semester. SGPA must be between 1.0 and 10.0.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2" style={{ color: "#2B2B2B" }}>Step 2: Enter Credits</h4>
            <p style={{ color: "#2B2B2B" }}>
              Enter the total credits for that semester. Credits must be greater than 0.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2" style={{ color: "#2B2B2B" }}>Step 3: Add More Semesters</h4>
            <p style={{ color: "#2B2B2B" }}>
              Click &ldquo;Add Semester&rdquo; to add more rows as needed. You can delete semesters except the last one.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2" style={{ color: "#2B2B2B" }}>Step 4: Calculate</h4>
            <p style={{ color: "#2B2B2B" }}>
              Click &ldquo;Calculate CGPA&rdquo; to see your result with celebration! You can then share or download your result as an image.
            </p>
          </div>
          <div className="p-3 rounded-lg" style={{ backgroundColor: "#F5E7C6" }}>
            <p className="text-xs font-semibold mb-1" style={{ color: "#2B2B2B" }}>
              Formula Used:
            </p>
            <p className="text-xs font-mono" style={{ color: "#FF6B35" }}>
              CGPA = Σ(SGPA × Credits) / Σ(Credits)
            </p>
          </div>
        </div>

        {/* Close Button */}
        <div className="p-4 border-t">
          <Button
            onClick={onClose}
            className="w-full bg-[#FF6B35] hover:bg-[#FF6B35]/90 text-white"
          >
            Got it!
          </Button>
        </div>
      </div>
    </div>
  )
}
