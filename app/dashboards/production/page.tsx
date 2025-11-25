"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useState, useEffect } from "react"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertCircle, CheckCircle2, Zap, TrendingUp, Activity } from "lucide-react"

// Simulated real-time production data
const productionData = [
  { time: "00:00", power: 0, efficiency: 0, temp: 15 },
  { time: "01:00", power: 0, efficiency: 0, temp: 14 },
  { time: "02:00", power: 0, efficiency: 0, temp: 12 },
  { time: "03:00", power: 0, efficiency: 0, temp: 11 },
  { time: "04:00", power: 0, efficiency: 0, temp: 10 },
  { time: "05:00", power: 15, efficiency: 18, temp: 12 },
  { time: "06:00", power: 120, efficiency: 16, temp: 15 },
  { time: "07:00", power: 280, efficiency: 17, temp: 18 },
  { time: "08:00", power: 450, efficiency: 18, temp: 21 },
  { time: "09:00", power: 620, efficiency: 19, temp: 24 },
  { time: "10:00", power: 750, efficiency: 19, temp: 26 },
  { time: "11:00", power: 820, efficiency: 19, temp: 27 },
  { time: "12:00", power: 880, efficiency: 20, temp: 28 },
  { time: "13:00", power: 850, efficiency: 20, temp: 29 },
  { time: "14:00", power: 780, efficiency: 19, temp: 28 },
  { time: "15:00", power: 650, efficiency: 19, temp: 26 },
  { time: "16:00", power: 480, efficiency: 18, temp: 24 },
  { time: "17:00", power: 300, efficiency: 17, temp: 21 },
  { time: "18:00", power: 100, efficiency: 16, temp: 18 },
  { time: "19:00", power: 20, efficiency: 18, temp: 16 },
  { time: "20:00", power: 0, efficiency: 0, temp: 14 },
  { time: "21:00", power: 0, efficiency: 0, temp: 13 },
  { time: "22:00", power: 0, efficiency: 0, temp: 12 },
  { time: "23:00", power: 0, efficiency: 0, temp: 11 },
]

// Panel efficiency data
const panelEfficiency = [
  { panel: "Panel A", efficiency: 18.5 },
  { panel: "Panel B", efficiency: 19.2 },
  { panel: "Panel C", efficiency: 18.1 },
  { panel: "Panel D", efficiency: 19.8 },
  { panel: "Panel E", efficiency: 17.9 },
]

// Fault detection data
const faults = [
  { id: 1, type: "Low Output", panel: "Panel C", time: "12:30", severity: "medium" },
  { id: 2, type: "Temperature Anomaly", panel: "Panel A", time: "14:15", severity: "low" },
  { id: 3, type: "Soiling Detected", panel: "Panel B", time: "15:45", severity: "low" },
]

// Daily energy history
const energyHistory = [
  { date: "Mon", energy: 3.2, goal: 4.0 },
  { date: "Tue", energy: 3.8, goal: 4.0 },
  { date: "Wed", energy: 4.1, goal: 4.0 },
  { date: "Thu", energy: 3.5, goal: 4.0 },
  { date: "Fri", energy: 4.3, goal: 4.0 },
  { date: "Sat", energy: 2.9, goal: 4.0 },
  { date: "Sun", energy: 3.2, goal: 4.0 },
]

const statusDistribution = [
  { name: "Healthy", value: 90, color: "#10b981" },
  { name: "Warning", value: 8, color: "#ffa500" },
  { name: "Error", value: 2, color: "#ef4444" },
]

export default function ProductionMonitor() {
  const [currentTime, setCurrentTime] = useState("12:00")
  const currentData = productionData.find((d) => d.time === currentTime) || productionData[12]

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date()
      const hours = String(now.getHours()).padStart(2, "0")
      const minutes = String(now.getMinutes()).padStart(2, "0")
      setCurrentTime(`${hours}:${minutes}`)
    }, 10000)
    return () => clearInterval(interval)
  }, [])

  const totalEnergyToday = productionData.reduce((acc, d) => acc + d.power, 0) / 1000
  const avgEfficiency = (productionData.reduce((acc, d) => acc + d.efficiency, 0) / productionData.length).toFixed(1)
  const peakPower = Math.max(...productionData.map((d) => d.power))

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="py-12 md:py-16 bg-card/50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Real-Time Production Monitor</h1>
          <p className="text-lg text-muted-foreground">Live solar panel performance tracking and fault detection</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Zap className="w-4 h-4 text-accent" />
                  Current Power
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{currentData.power} W</div>
                <p className="text-xs text-muted-foreground mt-1">At {currentTime}</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-secondary" />
                  Daily Total
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{totalEnergyToday.toFixed(1)} kWh</div>
                <p className="text-xs text-muted-foreground mt-1">Energy generated</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Activity className="w-4 h-4 text-green-400" />
                  Avg Efficiency
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{avgEfficiency}%</div>
                <p className="text-xs text-muted-foreground mt-1">System average</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Zap className="w-4 h-4 text-orange-400" />
                  Peak Output
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{peakPower} W</div>
                <p className="text-xs text-muted-foreground mt-1">Today's maximum</p>
              </CardContent>
            </Card>
          </div>

          {/* System Status */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-card border-border border-l-4 border-l-green-400 md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  System Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">5 Panels</span> operating normally
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">3 Alerts</span> requiring attention
                  </p>
                  <p className="text-muted-foreground">
                    System uptime: <span className="font-semibold text-accent">99.8%</span>
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Status Overview</CardTitle>
              </CardHeader>
              <CardContent className="h-32 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      dataKey="value"
                      startAngle={90}
                      endAngle={450}
                    >
                      {statusDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="live" className="space-y-6">
            <TabsList className="bg-card border border-border">
              <TabsTrigger value="live" className="text-foreground data-[state=active]:text-accent">
                Live Power Output
              </TabsTrigger>
              <TabsTrigger value="efficiency" className="text-foreground data-[state=active]:text-accent">
                Panel Efficiency
              </TabsTrigger>
              <TabsTrigger value="faults" className="text-foreground data-[state=active]:text-accent">
                Fault Detection
              </TabsTrigger>
              <TabsTrigger value="history" className="text-foreground data-[state=active]:text-accent">
                Weekly History
              </TabsTrigger>
            </TabsList>

            {/* Live Output */}
            <TabsContent value="live" className="space-y-4">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>24-Hour Power Generation</CardTitle>
                  <CardDescription>Real-time output across all panels</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <AreaChart data={productionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(45, 49, 57, 0.5)" />
                      <XAxis dataKey="time" stroke="rgba(156, 163, 175, 0.7)" />
                      <YAxis stroke="rgba(156, 163, 175, 0.7)" />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#1a1f28", border: "1px solid #2d3139" }}
                        labelStyle={{ color: "#e4e6eb" }}
                      />
                      <Area
                        type="monotone"
                        dataKey="power"
                        fill="rgba(0, 212, 255, 0.2)"
                        stroke="#00d4ff"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Efficiency */}
            <TabsContent value="efficiency" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle>Panel Efficiency Comparison</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={panelEfficiency}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(45, 49, 57, 0.5)" />
                        <XAxis dataKey="panel" stroke="rgba(156, 163, 175, 0.7)" />
                        <YAxis stroke="rgba(156, 163, 175, 0.7)" />
                        <Tooltip
                          contentStyle={{ backgroundColor: "#1a1f28", border: "1px solid #2d3139" }}
                          labelStyle={{ color: "#e4e6eb" }}
                        />
                        <Bar dataKey="efficiency" fill="#ffa500" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle>Efficiency Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={productionData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(45, 49, 57, 0.5)" />
                        <XAxis dataKey="time" stroke="rgba(156, 163, 175, 0.7)" />
                        <YAxis stroke="rgba(156, 163, 175, 0.7)" />
                        <Tooltip
                          contentStyle={{ backgroundColor: "#1a1f28", border: "1px solid #2d3139" }}
                          labelStyle={{ color: "#e4e6eb" }}
                        />
                        <Line type="monotone" dataKey="efficiency" stroke="#10b981" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Fault Detection */}
            <TabsContent value="faults" className="space-y-4">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-orange-400" />
                    Recent Alerts ({faults.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {faults.map((fault) => (
                    <div key={fault.id} className="p-4 border border-border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-foreground">{fault.type}</h4>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            fault.severity === "high"
                              ? "bg-red-500/20 text-red-400"
                              : fault.severity === "medium"
                                ? "bg-orange-500/20 text-orange-400"
                                : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {fault.severity.charAt(0).toUpperCase() + fault.severity.slice(1)}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {fault.panel} • {fault.time}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* History */}
            <TabsContent value="history" className="space-y-4">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Weekly Energy Generation</CardTitle>
                  <CardDescription>Compared to daily target of 4.0 kWh</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={energyHistory}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(45, 49, 57, 0.5)" />
                      <XAxis dataKey="date" stroke="rgba(156, 163, 175, 0.7)" />
                      <YAxis stroke="rgba(156, 163, 175, 0.7)" />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#1a1f28", border: "1px solid #2d3139" }}
                        labelStyle={{ color: "#e4e6eb" }}
                      />
                      <Legend wrapperStyle={{ color: "#e4e6eb" }} />
                      <Bar dataKey="energy" fill="#00d4ff" name="Actual Energy" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="goal" fill="rgba(255, 165, 0, 0.3)" name="Daily Goal" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* System Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>System Configuration</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-3">
                <p>
                  <span className="font-semibold text-foreground">Panels:</span> 5 units (1.2 kW each)
                </p>
                <p>
                  <span className="font-semibold text-foreground">Inverter:</span> 6 kW hybrid inverter
                </p>
                <p>
                  <span className="font-semibold text-foreground">Battery:</span> 10 kWh lithium storage
                </p>
                <p>
                  <span className="font-semibold text-foreground">Monitoring:</span> IoT sensors + SCADA
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Maintenance Tips</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-3">
                <p>• Clean panels monthly for optimal efficiency</p>
                <p>• Monitor temperature for heat dissipation</p>
                <p>• Check inverter firmware updates</p>
                <p>• Review monthly efficiency reports</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
