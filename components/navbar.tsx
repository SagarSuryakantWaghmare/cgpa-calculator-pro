"use client"

import { Info } from "lucide-react"
import { Button } from "@/components/ui/button"

interface NavbarProps {
  onInfoClick: () => void
}

export function Navbar({ onInfoClick }: NavbarProps) {
  return (
    <nav className="border-b backdrop-blur-sm sticky top-0 z-50" style={{ borderColor: "#FF6B35", backgroundColor: "rgba(245, 231, 198, 0.8)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg flex items-center justify-center" style={{ backgroundColor: "#FF6B35" }}>
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 512 512"
                fill="#FFFFFF"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M243.4 2.6l-224 96c-14 6-21.8 21-18.7 35.8S16.8 160 32 160v8c0 13.3 10.7 24 24 24H456c13.3 0 24-10.7 24-24v-8c15.2 0 28.3-10.7 31.3-25.6s-4.8-29.9-18.7-35.8l-224-96c-8-3.4-17.2-3.4-25.2 0zM128 224H64V420.3c-.6 .3-1.2 .7-1.8 1.1l-48 32c-11.7 7.8-17 22.4-12.9 35.9S17.9 512 32 512H480c14.1 0 26.5-9.2 30.6-22.7s-1.1-28.1-12.9-35.9l-48-32c-.6-.4-1.2-.7-1.8-1.1V224H384V416H344V224H280V416H232V224H168V416H128V224zM256 64a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"/>
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold" style={{ color: "#2B2B2B" }}>
                CGPA Calculator
              </h1>
            </div>
          </div>

          {/* Info Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onInfoClick}
            style={{ color: "#FF6B35" }}
          >
            <Info className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  )
}
