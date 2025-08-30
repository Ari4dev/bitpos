"use client"

import { CreditCard } from "lucide-react"

interface BrandProps {
  size?: "sm" | "md" | "lg"
  className?: string
  animate?: boolean
}

export function Brand({ size = "md", className = "", animate = false }: BrandProps) {
  const sizes = {
    sm: {
      container: "flex items-center space-x-3",
      icon: "h-6 w-6",
      iconContainer: "bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl p-2 shadow-lg",
      text: "text-lg font-bold",
      subtext: "text-xs text-muted-foreground font-medium"
    },
    md: {
      container: "flex items-center space-x-4",
      icon: "h-7 w-7", 
      iconContainer: "bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl p-2.5 shadow-lg",
      text: "text-xl font-bold",
      subtext: "text-sm text-muted-foreground font-medium"
    },
    lg: {
      container: "flex items-center space-x-5",
      icon: "h-8 w-8",
      iconContainer: "bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl p-3 shadow-lg", 
      text: "text-2xl font-bold",
      subtext: "text-base text-muted-foreground font-medium"
    }
  }

  const config = sizes[size]
  const animationClass = animate ? "animate-fade-in delay-brand" : ""

  return (
    <div className={`${config.container} ${animationClass} ${className}`}>
      <div className={`${config.iconContainer} transition-all duration-200 hover:scale-105`}>
        <CreditCard className={`${config.icon} text-white`} />
      </div>
      <div className="flex flex-col">
        <span className={`${config.text} text-foreground tracking-tight bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent`}>
          Bitkode POS
        </span>
        <span className={config.subtext}>
          Point of Sale System
        </span>
      </div>
    </div>
  )
}
