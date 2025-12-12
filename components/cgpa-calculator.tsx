"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SemesterRow } from "@/components/semester-row"
import { ResultModal } from "@/components/result-modal"
import { InfoModal } from "@/components/info-modal"
import { Navbar } from "@/components/navbar"
import { Plus, Calculator, Trash2, Star, Share2 } from "lucide-react"

interface Semester {
  id: number
  sgpa: string
  credits: string
}

export default function CGPACalculator() {
  const [semesters, setSemesters] = useState<Semester[]>([
    { id: 1, sgpa: "", credits: "" },
    { id: 2, sgpa: "", credits: "" },
  ])
  const [cgpa, setCgpa] = useState<number | null>(null)
  const [totalCredits, setTotalCredits] = useState<number>(0)
  const [weightedSum, setWeightedSum] = useState<number>(0)
  const [showModal, setShowModal] = useState(false)
  const [showInfoModal, setShowInfoModal] = useState(false)
  const [errors, setErrors] = useState<{ [key: number]: { sgpa?: string; credits?: string } }>({})

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("cgpa-semesters")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Use functional update to avoid triggering the effect again
          setSemesters(() => parsed)
        }
      } catch (e) {
        console.error("Failed to load saved data:", e)
      }
    }
  }, [])

  // Save to localStorage when semesters change
  useEffect(() => {
    if (semesters.length > 0) {
      localStorage.setItem("cgpa-semesters", JSON.stringify(semesters))
    }
  }, [semesters])

  const addSemester = () => {
    const newId = semesters.length > 0 ? Math.max(...semesters.map((s) => s.id)) + 1 : 1
    setSemesters([...semesters, { id: newId, sgpa: "", credits: "" }])
  }

  const removeSemester = (id: number) => {
    if (semesters.length > 1) {
      setSemesters(semesters.filter((sem) => sem.id !== id))
    }
  }

  const updateSemester = (id: number, field: "sgpa" | "credits", value: string) => {
    setSemesters(
      semesters.map((sem) => (sem.id === id ? { ...sem, [field]: value } : sem))
    )
  }

  const validateInputs = () => {
    const newErrors: { [key: number]: { sgpa?: string; credits?: string } } = {}
    let hasErrors = false

    for (const sem of semesters) {
      const semErrors: { sgpa?: string; credits?: string } = {}
      
      // Validate SGPA
      if (!sem.sgpa || sem.sgpa.trim() === "") {
        semErrors.sgpa = "SGPA is required"
        hasErrors = true
      } else {
        const sgpa = parseFloat(sem.sgpa)
        if (isNaN(sgpa)) {
          semErrors.sgpa = "SGPA must be a number"
          hasErrors = true
        } else if (sgpa < 1) {
          semErrors.sgpa = "SGPA must be at least 1.0"
          hasErrors = true
        } else if (sgpa > 10) {
          semErrors.sgpa = "SGPA cannot exceed 10.0"
          hasErrors = true
        }
      }

      // Validate Credits
      if (!sem.credits || sem.credits.trim() === "") {
        semErrors.credits = "Credits are required"
        hasErrors = true
      } else {
        const credits = parseFloat(sem.credits)
        if (isNaN(credits)) {
          semErrors.credits = "Credits must be a number"
          hasErrors = true
        } else if (credits <= 0) {
          semErrors.credits = "Credits must be greater than 0"
          hasErrors = true
        }
      }

      if (Object.keys(semErrors).length > 0) {
        newErrors[sem.id] = semErrors
      }
    }

    setErrors(newErrors)
    return !hasErrors
  }

  const calculateCGPA = () => {
    // Validate inputs first
    if (!validateInputs()) {
      return
    }

    let sumWeightedSGPA = 0
    let sumCredits = 0
    let validSemesters = 0

    for (const sem of semesters) {
      const sgpa = parseFloat(sem.sgpa)
      const credits = parseFloat(sem.credits)

      if (!isNaN(sgpa) && !isNaN(credits) && sgpa >= 1 && credits > 0 && sgpa <= 10) {
        sumWeightedSGPA += sgpa * credits
        sumCredits += credits
        validSemesters++
      }
    }

    if (validSemesters > 0 && sumCredits > 0) {
      const result = sumWeightedSGPA / sumCredits
      setCgpa(result)
      setTotalCredits(sumCredits)
      setWeightedSum(sumWeightedSGPA)
      setShowModal(true)
      setErrors({}) // Clear errors on successful calculation
    }
  }

  const clearAll = () => {
    setSemesters([
      { id: 1, sgpa: "", credits: "" },
      { id: 2, sgpa: "", credits: "" },
    ])
    setCgpa(null)
    setTotalCredits(0)
    setWeightedSum(0)
    setShowModal(false)
    setErrors({})
    localStorage.removeItem("cgpa-semesters")
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F5E7C6" }}>
      {/* Navbar */}
      <Navbar onInfoClick={() => setShowInfoModal(true)} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#2B2B2B]">
            Calculate Your CGPA
          </h2>
          <p className="text-base text-[#2B2B2B]/70 max-w-2xl mx-auto">
            Enter your semester details below
          </p>
        </div>

        {/* Main Calculator Card */}
        <Card className="shadow-xl border-2 bg-white" style={{ borderColor: "#FF6B35" }}>
          <CardHeader className="space-y-2 border-b pb-4" style={{ borderColor: "#FF6B35" }}>
            <CardTitle className="text-2xl font-heading text-[#2B2B2B]">Semester Details</CardTitle>
            <CardDescription className="text-[#2B2B2B]/60">
              Enter SGPA and Credits for each semester
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 pt-6">
            {/* Semester Rows */}
            <div className="space-y-3">
              {semesters.map((sem, index) => (
                <SemesterRow
                  key={sem.id}
                  index={index}
                  sgpa={sem.sgpa}
                  credits={sem.credits}
                  onSgpaChange={(value) => updateSemester(sem.id, "sgpa", value)}
                  onCreditsChange={(value) => updateSemester(sem.id, "credits", value)}
                  onDelete={() => removeSemester(sem.id)}
                  canDelete={semesters.length > 1}
                  errors={errors[sem.id]}
                />
              ))}
            </div>

            {/* Add Semester Button */}
            <Button
              variant="outline"
              onClick={addSemester}
              className="w-full border-dashed border-2 h-11"
              style={{ borderColor: "#FF6B35", color: "#FF6B35" }}
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Semester
            </Button>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                onClick={calculateCGPA}
                className="flex-1 text-white shadow-lg h-11 font-semibold"
                style={{ backgroundColor: "#FF6B35" }}
              >
                <Calculator className="h-5 w-5 mr-2" />
                Calculate CGPA
              </Button>
              <Button
                onClick={clearAll}
                variant="outline"
                className="sm:w-auto h-11"
                style={{ borderColor: "#2B2B2B", color: "#2B2B2B" }}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear All
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Result Modal with Confetti */}
        <ResultModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          cgpa={cgpa}
          totalCredits={totalCredits}
          weightedSum={weightedSum}
        />

        {/* Info Modal */}
        <InfoModal
          isOpen={showInfoModal}
          onClose={() => setShowInfoModal(false)}
        />

        {/* Footer */}
        <footer className="mt-12 py-6 border-t" style={{ borderColor: "#FF6B35" }}>
          <div className="flex flex-col items-center justify-center gap-4">
            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://github.com/SagarSuryakantWaghmare/cgpa-calculator-pro"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  className="gap-2 border-2"
                  style={{ 
                    borderColor: "#FF6B35", 
                    color: "#FF6B35",
                    backgroundColor: "white"
                  }}
                >
                  <Star className="h-4 w-4 fill-current" />
                  Star on GitHub
                </Button>
              </a>
              <Button
                variant="outline"
                className="gap-2 border-2"
                style={{ 
                  borderColor: "#FF6B35", 
                  color: "#FF6B35",
                  backgroundColor: "white"
                }}
                onClick={() => {
                  const url = window.location.href
                  if (navigator.share) {
                    navigator.share({
                      title: "CGPA Calculator",
                      text: "Check out this amazing CGPA Calculator!",
                      url: url
                    }).catch(() => {
                      navigator.clipboard.writeText(url)
                      alert("Link copied to clipboard!")
                    })
                  } else {
                    navigator.clipboard.writeText(url)
                    alert("Link copied to clipboard!")
                  }
                }}
              >
                <Share2 className="h-4 w-4" />
                Share Website
              </Button>
            </div>
            <p className="text-xs" style={{ color: "#2B2B2B" }}>
              Made with ❤️ for students everywhere
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}
