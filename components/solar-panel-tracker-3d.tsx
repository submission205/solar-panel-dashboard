"use client"

import { useEffect, useRef, useState } from "react"

export function SolarPanelTracker3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isTracking, setIsTracking] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let time = 0

    const animate = () => {
      // Clear canvas with gradient background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, "#1a1f28")
      gradient.addColorStop(1, "#0f1419")
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      time += 0.002
      const sunX = canvas.width / 2 + Math.cos(time) * 150
      const sunY = canvas.height / 3 + Math.sin(time) * 100

      // Draw sun with glow
      const sunGradient = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 50)
      sunGradient.addColorStop(0, "rgba(255, 200, 0, 0.8)")
      sunGradient.addColorStop(0.5, "rgba(255, 165, 0, 0.4)")
      sunGradient.addColorStop(1, "rgba(255, 100, 0, 0)")
      ctx.fillStyle = sunGradient
      ctx.fillRect(sunX - 50, sunY - 50, 100, 100)

      ctx.fillStyle = "#ffc800"
      ctx.beginPath()
      ctx.arc(sunX, sunY, 20, 0, Math.PI * 2)
      ctx.fill()

      // Calculate panel angle based on sun position
      const angle = Math.atan2(sunY - canvas.height / 1.5, sunX - canvas.width / 2)

      // Draw ground
      ctx.fillStyle = "#2d3139"
      ctx.fillRect(0, canvas.height / 1.5, canvas.width, canvas.height / 2.5)

      // Draw tracking panels
      const panelCenterX = canvas.width / 2
      const panelCenterY = canvas.height / 1.5
      const panelWidth = 120
      const panelHeight = 60

      if (isTracking) {
        // Draw rotating frame
        ctx.save()
        ctx.translate(panelCenterX, panelCenterY)
        ctx.rotate(angle)

        // Draw mounting pole
        ctx.strokeStyle = "#666"
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(0, -panelHeight / 2 - 20)
        ctx.lineTo(0, panelHeight / 2 + 20)
        ctx.stroke()

        // Draw panel with gradient
        const panelGrad = ctx.createLinearGradient(-panelWidth / 2, 0, panelWidth / 2, 0)
        panelGrad.addColorStop(0, "rgba(0, 200, 255, 0.3)")
        panelGrad.addColorStop(0.5, "rgba(0, 212, 255, 0.6)")
        panelGrad.addColorStop(1, "rgba(0, 200, 255, 0.3)")
        ctx.fillStyle = panelGrad
        ctx.fillRect(-panelWidth / 2, -panelHeight / 2, panelWidth, panelHeight)

        ctx.strokeStyle = "#00d4ff"
        ctx.lineWidth = 2
        ctx.strokeRect(-panelWidth / 2, -panelHeight / 2, panelWidth, panelHeight)

        // Draw panel cells
        ctx.strokeStyle = "rgba(0, 212, 255, 0.3)"
        ctx.lineWidth = 1
        for (let i = 1; i < 4; i++) {
          const x = -panelWidth / 2 + (panelWidth / 4) * i
          ctx.beginPath()
          ctx.moveTo(x, -panelHeight / 2)
          ctx.lineTo(x, panelHeight / 2)
          ctx.stroke()
        }

        ctx.restore()
      } else {
        // Fixed panel (45 degrees)
        ctx.save()
        ctx.translate(panelCenterX, panelCenterY)
        ctx.rotate(Math.PI / 4)

        ctx.fillStyle = "rgba(100, 100, 100, 0.4)"
        ctx.fillRect(-panelWidth / 2, -panelHeight / 2, panelWidth, panelHeight)

        ctx.strokeStyle = "#808080"
        ctx.lineWidth = 2
        ctx.strokeRect(-panelWidth / 2, -panelHeight / 2, panelWidth, panelHeight)

        ctx.restore()
      }

      // Draw efficiency meter
      const efficiency = isTracking ? 95 + Math.sin(time * 0.5) * 5 : 65 + Math.sin(time * 0.5) * 3
      const meterX = canvas.width / 2 - 150
      const meterY = canvas.height - 80

      ctx.fillStyle = "#muted-foreground"
      ctx.font = "14px sans-serif"
      ctx.fillText("Efficiency:", meterX, meterY)

      ctx.strokeStyle = "#404854"
      ctx.lineWidth = 2
      ctx.strokeRect(meterX, meterY + 10, 100, 20)

      const fillWidth = (efficiency / 100) * 100
      const meterGradient = ctx.createLinearGradient(meterX, meterY + 10, meterX + fillWidth, meterY + 30)
      meterGradient.addColorStop(0, "#10b981")
      meterGradient.addColorStop(1, "#00d4ff")
      ctx.fillStyle = meterGradient
      ctx.fillRect(meterX, meterY + 10, fillWidth, 20)

      ctx.fillStyle = "#e4e6eb"
      ctx.font = "bold 12px sans-serif"
      ctx.textAlign = "center"
      ctx.fillText(`${Math.round(efficiency)}%`, meterX + 50, meterY + 24)
      ctx.textAlign = "left"

      // Draw status
      ctx.fillStyle = isTracking ? "#10b981" : "#ffa500"
      ctx.font = "bold 14px sans-serif"
      ctx.fillText(isTracking ? "● Active Tracking" : "● Fixed Position", meterX, meterY + 60)

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => cancelAnimationFrame(animationFrameId)
  }, [isTracking])

  return (
    <div className="w-full space-y-4">
      <canvas ref={canvasRef} width={800} height={500} className="w-full border border-border rounded-lg bg-card" />
      <div className="flex gap-4">
        <button
          onClick={() => setIsTracking(!isTracking)}
          className={`px-6 py-3 rounded-lg font-medium transition-all ${
            isTracking
              ? "bg-accent text-primary-foreground hover:shadow-lg hover:shadow-accent/30"
              : "bg-secondary text-primary-foreground hover:shadow-lg hover:shadow-secondary/30"
          }`}
        >
          {isTracking ? "Stop Tracking" : "Start Tracking"}
        </button>
        <div className="text-sm text-muted-foreground flex items-center">
          <span className="inline-block w-3 h-3 bg-accent rounded-full mr-2"></span>
          Tracking provides 30-50% more energy than fixed panels
        </div>
      </div>
    </div>
  )
}
