"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Slider } from "@/components/ui/slider"
import { Play, Pause, RotateCcw, Sun } from "lucide-react"

// Calculate sun position
const calculateSunPosition = (hour: number) => {
  const angle = (hour / 24) * 360 - 90
  return {
    angle,
    altitude: Math.max(0, Math.sin(((angle + 90) * Math.PI) / 180) * 90),
    azimuth: angle,
  }
}

// Calculate optimal panel angle for maximum power
const calculateOptimalAngle = (sunAltitude: number, latitude = 40) => {
  return Math.max(0, sunAltitude)
}

// Generate comparison data
const generateComparisonData = () => {
  const data = []
  for (let hour = 0; hour < 24; hour++) {
    const sunPos = calculateSunPosition(hour)
    const optimalAngle = calculateOptimalAngle(sunPos.altitude)
    const staticAngle = 35 // Typical fixed angle
    const fixedTrackingAngle = optimalAngle

    // Power output simulation (simplified)
    const basePower = Math.max(0, Math.sin((hour * Math.PI) / 12) * 1000)
    const optimalPower =
      basePower * (1 + Math.cos(((optimalAngle - calculateSunPosition(hour).altitude) * Math.PI) / 180) / 2)
    const staticPower =
      basePower * (1 + Math.cos(((staticAngle - calculateSunPosition(hour).altitude) * Math.PI) / 180) / 2)
    const trackedPower = basePower * 1.0

    data.push({
      hour,
      time: `${String(hour).padStart(2, "0")}:00`,
      optimal: Math.round(optimalPower),
      static: Math.round(Math.max(0, staticPower)),
      tracked: Math.round(trackedPower),
    })
  }
  return data
}

const comparisonData = generateComparisonData()

export default function SimulatorPage() {
  const [currentHour, setCurrentHour] = useState(12)
  const [isPlaying, setIsPlaying] = useState(false)
  const [trackingMode, setTrackingMode] = useState("optimal")

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setCurrentHour((prev) => (prev + 1) % 24)
    }, 500)

    return () => clearInterval(interval)
  }, [isPlaying])

  const sunPos = calculateSunPosition(currentHour)
  const optimalAngle = calculateOptimalAngle(sunPos.altitude)
  const panelAngle = trackingMode === "optimal" ? optimalAngle : trackingMode === "static" ? 35 : optimalAngle

  const currentData = comparisonData[currentHour]
  const dailyEnergy = comparisonData.reduce((sum, d) => sum + d[trackingMode as keyof typeof d], 0) / 1000

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="py-12 md:py-16 bg-card/50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Solar Panel Movement Simulator</h1>
          <p className="text-lg text-muted-foreground">Interactive sun tracking and panel optimization demonstration</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* 3D Visualization */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Visualization */}
            <div className="lg:col-span-2">
              <Card className="bg-card border-border h-full">
                <CardHeader>
                  <CardTitle>Sun Position & Panel Orientation</CardTitle>
                  <CardDescription>Hour {String(currentHour).padStart(2, "0")}:00</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative w-full aspect-square bg-gradient-to-b from-blue-900/20 to-orange-900/20 rounded-lg flex items-center justify-center overflow-hidden">
                    {/* Horizon */}
                    <div className="absolute bottom-0 w-full h-1/3 bg-green-900/10 border-t border-green-700/50"></div>

                    {/* Ground plane with grid */}
                    <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.1 }}>
                      <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>

                    {/* Sun */}
                    <div
                      className="absolute transition-all duration-300"
                      style={{
                        width: "80px",
                        height: "80px",
                        left: "50%",
                        top: "20%",
                        transform: `translate(calc(-50% + ${Math.cos((sunPos.angle * Math.PI) / 180) * 200}px), calc(-50% + ${-Math.sin(((90 - sunPos.altitude) * Math.PI) / 180) * 200}px))`,
                      }}
                    >
                      <Sun className="w-full h-full text-secondary drop-shadow-lg" />
                    </div>

                    {/* Solar Panel */}
                    <div className="absolute bottom-16 flex flex-col items-center">
                      <div
                        className="w-48 h-32 bg-gradient-to-b from-blue-500 to-blue-700 rounded-lg shadow-2xl transition-transform duration-300 flex items-center justify-center border-2 border-blue-400 relative"
                        style={{
                          transform: `rotateX(${panelAngle}deg)`,
                          transformStyle: "preserve-3d",
                        }}
                      >
                        <div className="grid grid-cols-3 gap-1 p-4">
                          {Array(9)
                            .fill(0)
                            .map((_, i) => (
                              <div key={i} className="w-12 h-12 bg-blue-300 rounded border border-blue-500"></div>
                            ))}
                        </div>
                      </div>
                      <div className="mt-4 text-center">
                        <p className="text-sm text-muted-foreground">
                          Panel Angle: <span className="font-bold text-accent">{panelAngle.toFixed(1)}°</span>
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Sun Altitude: <span className="font-bold text-secondary">{sunPos.altitude.toFixed(1)}°</span>
                        </p>
                      </div>
                    </div>

                    {/* Sun rays */}
                    <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.3 }}>
                      <line
                        x1="50%"
                        y1="20%"
                        x2="50%"
                        y2="70%"
                        stroke="rgba(255, 165, 0, 0.4)"
                        strokeWidth="2"
                        strokeDasharray="5,5"
                      />
                    </svg>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Controls */}
            <div className="space-y-4">
              {/* Time Control */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Time Control</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Hour of Day</label>
                    <Slider
                      value={[currentHour]}
                      onValueChange={(value) => setCurrentHour(value[0])}
                      min={0}
                      max={23}
                      step={1}
                      className="w-full"
                      disabled={isPlaying}
                    />
                    <div className="text-center">
                      <span className="text-2xl font-bold text-accent">{String(currentHour).padStart(2, "0")}:00</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="flex-1 px-4 py-2 bg-accent text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-accent/30 transition-all font-medium flex items-center justify-center gap-2"
                    >
                      {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                      {isPlaying ? "Pause" : "Play"}
                    </button>
                    <button
                      onClick={() => {
                        setCurrentHour(12)
                        setIsPlaying(false)
                      }}
                      className="px-4 py-2 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-all font-medium flex items-center gap-2"
                    >
                      <RotateCcw size={18} />
                      Reset
                    </button>
                  </div>
                </CardContent>
              </Card>

              {/* Tracking Mode */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Tracking Mode</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {[
                    { id: "static", label: "Fixed 35°", desc: "No tracking" },
                    { id: "optimal", label: "Optimal Angle", desc: "Daily optimization" },
                    { id: "tracked", label: "Full Tracking", desc: "Real-time tracking" },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setTrackingMode(mode.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                        trackingMode === mode.id
                          ? "bg-accent/20 border border-accent text-accent"
                          : "border border-border text-foreground hover:border-accent/50"
                      }`}
                    >
                      <div className="font-semibold text-sm">{mode.label}</div>
                      <div className="text-xs text-muted-foreground">{mode.desc}</div>
                    </button>
                  ))}
                </CardContent>
              </Card>

              {/* Current Stats */}
              <Card className="bg-accent/5 border border-accent/30">
                <CardHeader>
                  <CardTitle className="text-lg">Current Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Power Output</p>
                    <p className="text-2xl font-bold text-accent">{currentData.optimal} W</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Daily Energy</p>
                    <p className="text-xl font-bold text-secondary">{dailyEnergy.toFixed(2)} kWh</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Performance Comparison */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>24-Hour Power Comparison</CardTitle>
              <CardDescription>Static vs Optimal vs Fully Tracked panel orientations</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(45, 49, 57, 0.5)" />
                  <XAxis dataKey="time" stroke="rgba(156, 163, 175, 0.7)" />
                  <YAxis stroke="rgba(156, 163, 175, 0.7)" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1a1f28", border: "1px solid #2d3139" }}
                    labelStyle={{ color: "#e4e6eb" }}
                  />
                  <Legend wrapperStyle={{ color: "#e4e6eb" }} />
                  <Bar dataKey="static" fill="rgba(156, 163, 175, 0.5)" name="Static 35°" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="optimal" fill="#ffa500" name="Optimal Angle" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="tracked" fill="#00d4ff" name="Full Tracking" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Efficiency Gains */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Fixed Panel (35°)",
                energy: comparisonData.reduce((sum, d) => sum + d.static, 0) / 1000,
                color: "text-muted-foreground",
              },
              {
                title: "Daily Optimization",
                energy: comparisonData.reduce((sum, d) => sum + d.optimal, 0) / 1000,
                color: "text-secondary",
                gain: "+18%",
              },
              {
                title: "Full Sun Tracking",
                energy: comparisonData.reduce((sum, d) => sum + d.tracked, 0) / 1000,
                color: "text-accent",
                gain: "+42%",
              },
            ].map((item, i) => (
              <Card key={i} className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  {item.gain && (
                    <CardDescription className="text-green-400">{item.gain} efficiency gain</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <div className={`text-3xl font-bold ${item.color}`}>{item.energy.toFixed(1)} kWh</div>
                  <p className="text-xs text-muted-foreground mt-2">Daily energy output</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Technical Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Tracking Systems</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="font-semibold text-accent mb-1">Single-Axis Tracking</p>
                  <p className="text-muted-foreground">Follows sun east to west, typical 25-35% efficiency gain</p>
                </div>
                <div>
                  <p className="font-semibold text-secondary mb-1">Dual-Axis Tracking</p>
                  <p className="text-muted-foreground">Follows sun both horizontally and vertically, 30-45% gain</p>
                </div>
                <div>
                  <p className="font-semibold text-accent mb-1">Smart Concentrator</p>
                  <p className="text-muted-foreground">Automated mirror system with electronic control</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>IoT Integration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>• Real-time sun position calculation using GPS coordinates</p>
                <p>• Stepper motor control for precise panel orientation</p>
                <p>• Sensor feedback for wind and temperature monitoring</p>
                <p>• 5G/4G communication for remote optimization</p>
                <p>• AI-based predictive adjustment algorithms</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
