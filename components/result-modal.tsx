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
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    }
    
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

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

  if (!isOpen || cgpa === null) return null

  const getGradeDescription = (cgpa: number) => {
    if (cgpa >= 9.0) return "Outstanding Performance!"
    if (cgpa >= 8.0) return "Excellent Achievement!"
    if (cgpa >= 7.0) return "Very Good Work!"
    if (cgpa >= 6.0) return "Good Performance!"
    return "Keep Improving!"
  }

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
      
      {/* Custom Modal */}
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
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onClose()
            }}
            className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/90 hover:bg-white text-[#FF6B35] hover:text-[#FF6B35]/80 transition-colors shadow-md cursor-pointer"
            aria-label="Close"
            type="button"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Content */}
          <div 
            style={{ 
              backgroundColor: "#FFFFFF",
              borderRadius: "8px",
              overflow: "hidden",
              width: "100%",
              maxWidth: "448px",
              margin: "0 auto"
            }}
          >
            {/* Header */}
            <div style={{ 
              padding: "24px", 
              backgroundColor: "#FF6B35",
              color: "#FFFFFF",
              position: "relative"
            }}>
              <div style={{ 
                textAlign: "center",
                position: "relative",
                zIndex: 10
              }}>
                <div style={{ 
                  display: "flex", 
                  justifyContent: "center",
                  marginBottom: "12px"
                }}>
                  <Award 
                    style={{ 
                      width: "48px", 
                      height: "48px",
                      color: "#FFFFFF"
                    }} 
                  />
                </div>
                <h2 style={{ 
                  fontSize: "24px",
                  fontWeight: "bold",
                  color: "#FFFFFF",
                  margin: 0,
                  fontFamily: "Poppins, sans-serif"
                }}>
                  {getGradeDescription(cgpa)}
                </h2>
              </div>
            </div>

            {/* Main Content */}
            <div style={{ padding: "24px" }}>
              {/* CGPA Display */}
              <div style={{ textAlign: "center", marginBottom: "16px" }}>
                <p style={{ 
                  fontSize: "12px",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  fontWeight: "500",
                  color: "#6B7280",
                  margin: "0 0 8px 0"
                }}>
                  Your CGPA
                </p>
                <div style={{ 
                  fontSize: "48px",
                  fontWeight: "bold",
                  color: "#FF6B35",
                  margin: "8px 0",
                  fontFamily: "Poppins, sans-serif"
                }}>
                  {cgpa.toFixed(2)}
                </div>
                <p style={{ 
                  fontSize: "12px",
                  color: "#9CA3AF",
                  margin: 0
                }}>
                  Out of 10.0
                </p>
              </div>

              <div style={{ 
                borderTop: "1px solid #E5E7EB",
                margin: "16px 0"
              }} />

              {/* Additional Info Grid */}
              <div style={{ 
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
                marginBottom: "16px"
              }}>
                <div style={{ 
                  padding: "12px",
                  backgroundColor: "#F5E7C6",
                  borderRadius: "8px",
                  textAlign: "center"
                }}>
                  <p style={{ 
                    fontSize: "12px",
                    fontWeight: "500",
                    color: "#2B2B2B",
                    margin: "0 0 4px 0"
                  }}>
                    Credits
                  </p>
                  <p style={{ 
                    fontSize: "24px",
                    fontWeight: "bold",
                    color: "#FF6B35",
                    margin: 0
                  }}>
                    {totalCredits}
                  </p>
                </div>
                <div style={{ 
                  padding: "12px",
                  backgroundColor: "#F5E7C6",
                  borderRadius: "8px",
                  textAlign: "center"
                }}>
                  <p style={{ 
                    fontSize: "12px",
                    fontWeight: "500",
                    color: "#2B2B2B",
                    margin: "0 0 4px 0"
                  }}>
                    Weighted Sum
                  </p>
                  <p style={{ 
                    fontSize: "24px",
                    fontWeight: "bold",
                    color: "#FF6B35",
                    margin: 0
                  }}>
                    {weightedSum.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Formula Reference */}
              <div style={{ 
                padding: "12px",
                backgroundColor: "#F5E7C6",
                border: "2px solid #FF6B35",
                borderRadius: "8px",
                marginBottom: "16px"
              }}>
                <p style={{ 
                  fontSize: "12px",
                  fontWeight: "500",
                  color: "#2B2B2B",
                  margin: "0 0 4px 0"
                }}>
                  Formula:
                </p>
                <p style={{ 
                  fontSize: "12px",
                  fontFamily: "monospace",
                  color: "#FF6B35",
                  margin: 0
                }}>
                  CGPA = Σ(SGPA × Credits) / Σ(Credits)
                </p>
              </div>

            </div>
          </div>

          {/* Action Buttons - Outside capture area */}
          <div style={{ backgroundColor: "#FFFFFF" }} className="p-4 border-t rounded-b-lg">
            {/* Close Button */}
            <Button
              onClick={onClose}
              className="w-full text-white"
              style={{ backgroundColor: "#FF6B35" }}
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
