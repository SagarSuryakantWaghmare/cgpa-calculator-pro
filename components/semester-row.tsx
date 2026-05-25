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
    <Card
      className="p-4 transition-all duration-200 hover:shadow-md border-2 rounded-2xl animate-slide-in-left"
      style={{
        borderColor: errors ? "#ef4444" : "#FF6B35",
        animationDelay: `${index * 55}ms`,
      }}
    >
      <div className="flex items-center gap-3">

        {/* Semester badge */}
        <div
          className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-xl text-white text-sm font-bold shadow-md select-none"
          style={{
            background: "linear-gradient(135deg, #FF6B35 0%, #ff8c5a 100%)",
          }}
        >
          {index + 1}
        </div>

        {/* Inputs */}
        <div className="flex-1 grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label htmlFor={`sgpa-${index}`} className="text-xs font-semibold uppercase tracking-wide" style={{ color: "#2B2B2B" }}>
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
              className={`h-10 rounded-xl transition-shadow focus:shadow-md ${errors?.sgpa ? "border-red-500 focus-visible:ring-red-500" : "focus-visible:ring-[#FF6B35]/40"}`}
            />
            {errors?.sgpa && (
              <p className="text-xs text-red-500 flex items-center gap-1">{errors.sgpa}</p>
            )}
          </div>

          <div className="space-y-1">
            <Label htmlFor={`credits-${index}`} className="text-xs font-semibold uppercase tracking-wide" style={{ color: "#2B2B2B" }}>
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
              className={`h-10 rounded-xl transition-shadow focus:shadow-md ${errors?.credits ? "border-red-500 focus-visible:ring-red-500" : "focus-visible:ring-[#FF6B35]/40"}`}
            />
            {errors?.credits && (
              <p className="text-xs text-red-500 flex items-center gap-1">{errors.credits}</p>
            )}
          </div>
        </div>

        {/* Delete */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onDelete}
          disabled={!canDelete}
          className="flex-shrink-0 h-9 w-9 rounded-xl text-red-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-25 transition-colors"
          title={canDelete ? "Remove semester" : "At least one semester required"}
        >
          <Trash2 className="h-4 w-4" />
        </Button>

      </div>
    </Card>
  )
}
