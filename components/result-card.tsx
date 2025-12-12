"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Award, TrendingUp } from "lucide-react"

interface ResultCardProps {
  cgpa: number | null
  totalCredits: number
  weightedSum: number
}

export function ResultCard({ cgpa, totalCredits, weightedSum }: ResultCardProps) {
  if (cgpa === null) return null

  const getGradeColor = (cgpa: number) => {
    if (cgpa >= 9.0) return "text-emerald-600 dark:text-emerald-400"
    if (cgpa >= 8.0) return "text-green-600 dark:text-green-400"
    if (cgpa >= 7.0) return "text-blue-600 dark:text-blue-400"
    if (cgpa >= 6.0) return "text-yellow-600 dark:text-yellow-400"
    return "text-orange-600 dark:text-orange-400"
  }

  const getGradeDescription = (cgpa: number) => {
    if (cgpa >= 9.0) return "Outstanding! 🌟"
    if (cgpa >= 8.0) return "Excellent! 🎯"
    if (cgpa >= 7.0) return "Very Good! 👍"
    if (cgpa >= 6.0) return "Good! 📚"
    return "Keep Improving! 💪"
  }

  return (
    <Card className="mt-6 bg-linear-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-950/30 dark:via-purple-950/30 dark:to-pink-950/30 border-2 border-indigo-200 dark:border-indigo-800 shadow-lg">
      <CardHeader className="text-center pb-4">
        <div className="flex justify-center mb-2">
          <div className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900/50">
            <Award className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
          </div>
        </div>
        <CardTitle className="text-lg text-muted-foreground">Your CGPA</CardTitle>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        {/* CGPA Display */}
        <div>
          <p className={`text-6xl font-bold ${getGradeColor(cgpa)} tracking-tight`}>
            {cgpa.toFixed(2)}
          </p>
          <p className="text-sm text-muted-foreground mt-2 flex items-center justify-center gap-1">
            <TrendingUp className="h-4 w-4" />
            {getGradeDescription(cgpa)}
          </p>
        </div>

        <Separator className="my-4" />

        {/* Additional Info */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="space-y-1">
            <p className="text-muted-foreground">Total Credits</p>
            <p className="text-xl font-semibold text-foreground">{totalCredits}</p>
          </div>
          <div className="space-y-1">
            <p className="text-muted-foreground">Weighted Sum</p>
            <p className="text-xl font-semibold text-foreground">{weightedSum.toFixed(2)}</p>
          </div>
        </div>

        {/* Formula Reference */}
        <div className="mt-4 p-3 bg-white/60 dark:bg-black/20 rounded-lg">
          <p className="text-xs font-medium text-muted-foreground mb-1">Formula Used:</p>
          <p className="text-xs font-mono text-foreground">
            CGPA = Σ(SGPA × Credits) / Σ(Credits)
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
