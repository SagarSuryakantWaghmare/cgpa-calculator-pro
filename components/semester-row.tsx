"use client"

import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Trash2 } from "lucide-react"

interface SemesterRowProps {
  index: number
  sgpa: string
  credits: string
  onSgpaChange: (value: string) => void
  onCreditsChange: (value: string) => void
  onDelete: () => void
  canDelete: boolean
  errors?: {
    sgpa?: string
    credits?: string
  }
}

export function SemesterRow({
  index,
  sgpa,
  credits,
  onSgpaChange,
  onCreditsChange,
  onDelete,
  canDelete,
  errors,
}: SemesterRowProps) {
  return (
    <Card className="p-4 transition-all duration-200 hover:shadow-md border" style={{ borderColor: errors ? "#ef4444" : "#FF6B35" }}>
      <div className="flex items-start gap-3">
        {/* Semester Label */}
        <div className="flex items-center pt-7">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl text-white font-bold shadow" style={{ backgroundColor: "#FF6B35" }}>
            {index + 1}
          </div>
        </div>

        {/* Inputs Container */}
        <div className="flex-1 grid grid-cols-2 gap-3">
          {/* SGPA Input */}
          <div className="space-y-1.5">
            <Label htmlFor={`sgpa-${index}`} className="text-sm font-medium" style={{ color: "#2B2B2B" }}>
              SGPA
            </Label>
            <Input
              id={`sgpa-${index}`}
              type="number"
              step="0.01"
              min="1"
              max="10"
              placeholder="8.5"
              value={sgpa}
              onChange={(e) => onSgpaChange(e.target.value)}
              className={`h-10 ${errors?.sgpa ? "border-red-500 focus-visible:ring-red-500" : ""}`}
            />
            {errors?.sgpa && (
              <p className="text-xs text-red-500 mt-1">{errors.sgpa}</p>
            )}
          </div>

          {/* Credits Input */}
          <div className="space-y-1.5">
            <Label htmlFor={`credits-${index}`} className="text-sm font-medium" style={{ color: "#2B2B2B" }}>
              Credits
            </Label>
            <Input
              id={`credits-${index}`}
              type="number"
              step="1"
              min="1"
              placeholder="22"
              value={credits}
              onChange={(e) => onCreditsChange(e.target.value)}
              className={`h-10 ${errors?.credits ? "border-red-500 focus-visible:ring-red-500" : ""}`}
            />
            {errors?.credits && (
              <p className="text-xs text-red-500 mt-1">{errors.credits}</p>
            )}
          </div>
        </div>

        {/* Delete Button */}
        <div className="flex items-center pt-7">
          <Button
            variant="ghost"
            size="icon"
            onClick={onDelete}
            disabled={!canDelete}
            className="h-10 w-10 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950 disabled:opacity-30"
            title={canDelete ? "Remove semester" : "At least one semester required"}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
