"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useState } from "react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, Cloud } from "lucide-react"

// Simulated hourly prediction data
const predictionData = [
  { hour: 0, actual: 0, predicted: 5, temp: 15, humidity: 65, cloudCover: 90, windSpeed: 3 },
  { hour: 1, actual: 0, predicted: 2, temp: 14, humidity: 70, cloudCover: 95, windSpeed: 2 },
  { hour: 2, actual: 0, predicted: 0, temp: 12, humidity: 75, cloudCover: 100, windSpeed: 1 },
  { hour: 3, actual: 0, predicted: 0, temp: 11, humidity: 80, cloudCover: 100, windSpeed: 2 },
  { hour: 4, actual: 0, predicted: 0, temp: 10, humidity: 78, cloudCover: 98, windSpeed: 1 },
  { hour: 5, actual: 15, predicted: 18, temp: 12, humidity: 72, cloudCover: 85, windSpeed: 2 },
  { hour: 6, actual: 120, predicted: 125, temp: 15, humidity: 65, cloudCover: 60, windSpeed: 3 },
  { hour: 7, actual: 280, predicted: 275, temp: 18, humidity: 55, cloudCover: 40, windSpeed: 4 },
  { hour: 8, actual: 450, predicted: 455, temp: 21, humidity: 50, cloudCover: 30, windSpeed: 5 },
  { hour: 9, actual: 620, predicted: 615, temp: 24, humidity: 45, cloudCover: 20, windSpeed: 6 },
  { hour: 10, actual: 750, predicted: 755, temp: 26, humidity: 42, cloudCover: 15, windSpeed: 7 },
  { hour: 11, actual: 820, predicted: 825, temp: 27, humidity: 40, cloudCover: 10, windSpeed: 8 },
  { hour: 12, actual: 880, predicted: 875, temp: 28, humidity: 38, cloudCover: 8, windSpeed: 8 },
  { hour: 13, actual: 850, predicted: 845, temp: 29, humidity: 35, cloudCover: 5, windSpeed: 7 },
  { hour: 14, actual: 780, predicted: 785, temp: 28, humidity: 40, cloudCover: 10, windSpeed: 6 },
  { hour: 15, actual: 650, predicted: 655, temp: 26, humidity: 45, cloudCover: 20, windSpeed: 5 },
  { hour: 16, actual: 480, predicted: 475, temp: 24, humidity: 48, cloudCover: 35, windSpeed: 4 },
  { hour: 17, actual: 300, predicted: 305, temp: 21, humidity: 55, cloudCover: 50, windSpeed: 3 },
  { hour: 18, actual: 100, predicted: 95, temp: 18, humidity: 60, cloudCover: 70, windSpeed: 3 },
  { hour: 19, actual: 20, predicted: 15, temp: 16, humidity: 65, cloudCover: 85, windSpeed: 2 },
  { hour: 20, actual: 0, predicted: 0, temp: 14, humidity: 70, cloudCover: 95, windSpeed: 2 },
  { hour: 21, actual: 0, predicted: 0, temp: 13, humidity: 75, cloudCover: 100, windSpeed: 2 },
  { hour: 22, actual: 0, predicted: 0, temp: 12, humidity: 78, cloudCover: 100, windSpeed: 1 },
  { hour: 23, actual: 0, predicted: 2, temp: 11, humidity: 80, cloudCover: 98, windSpeed: 1 },
]

// Algorithm comparison data
const algorithmData = [
  { algorithm: "Linear Regression", mae: 45.2, rmse: 62.1, r2: 0.876 },
  { algorithm: "Linear + PCA", mae: 41.8, rmse: 58.5, r2: 0.891 },
  { algorithm: "Gradient Boosting", mae: 28.5, rmse: 38.2, r2: 0.942 },
  { algorithm: "Neural Network", mae: 24.3, rmse: 32.1, r2: 0.958 },
  { algorithm: "LSTM Network", mae: 18.7, rmse: 24.5, r2: 0.975 },
]

// Feature importance
const featureImportance = [
  { feature: "Solar Irradiance", importance: 95 },
  { feature: "Cloud Cover", importance: 88 },
  { feature: "Temperature", importance: 72 },
  { feature: "Humidity", importance: 45 },
  { feature: "Wind Speed", importance: 38 },
  { feature: "Time of Day", importance: 92 },
]

export default function PredictionDashboard() {
  const [selectedMetric, setSelectedMetric] = useState("mae")

  const totalEnergy = predictionData.reduce((acc, d) => acc + d.actual, 0)
  const predictedEnergy = predictionData.reduce((acc, d) => acc + d.predicted, 0)
  const avgError = (Math.abs(totalEnergy - predictedEnergy) / totalEnergy) * 100

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="py-12 md:py-16 bg-card/50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Solar Energy Prediction Dashboard</h1>
          <p className="text-lg text-muted-foreground">ML-based hourly photovoltaic power production forecasting</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-accent" />
                  Daily Energy Output
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{(totalEnergy / 1000).toFixed(1)} kWh</div>
                <p className="text-xs text-muted-foreground mt-1">Actual production</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-secondary" />
                  Predicted Output
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{(predictedEnergy / 1000).toFixed(1)} kWh</div>
                <p className="text-xs text-muted-foreground mt-1">Model forecast</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Cloud className="w-4 h-4 text-blue-400" />
                  Prediction Error
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{avgError.toFixed(1)}%</div>
                <p className="text-xs text-muted-foreground mt-1">Mean absolute percentage</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  Peak Power
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">880 W</div>
                <p className="text-xs text-muted-foreground mt-1">At 12:00 PM</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <Tabs defaultValue="prediction" className="space-y-6">
            <TabsList className="bg-card border border-border">
              <TabsTrigger value="prediction" className="text-foreground data-[state=active]:text-accent">
                Hourly Prediction
              </TabsTrigger>
              <TabsTrigger value="algorithms" className="text-foreground data-[state=active]:text-accent">
                Algorithm Comparison
              </TabsTrigger>
              <TabsTrigger value="features" className="text-foreground data-[state=active]:text-accent">
                Feature Importance
              </TabsTrigger>
              <TabsTrigger value="weather" className="text-foreground data-[state=active]:text-accent">
                Weather Data
              </TabsTrigger>
            </TabsList>

            {/* Prediction Chart */}
            <TabsContent value="prediction" className="space-y-4">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Predicted vs Actual Power Output</CardTitle>
                  <CardDescription>24-hour forecast comparison for photovoltaic system</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={predictionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(45, 49, 57, 0.5)" />
                      <XAxis dataKey="hour" stroke="rgba(156, 163, 175, 0.7)" />
                      <YAxis
                        stroke="rgba(156, 163, 175, 0.7)"
                        label={{ value: "Power (W)", angle: -90, position: "insideLeft" }}
                      />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#1a1f28", border: "1px solid #2d3139" }}
                        labelStyle={{ color: "#e4e6eb" }}
                      />
                      <Legend wrapperStyle={{ color: "#e4e6eb" }} />
                      <Line
                        type="monotone"
                        dataKey="actual"
                        stroke="#00d4ff"
                        name="Actual Output"
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="predicted"
                        stroke="#ffa500"
                        name="Predicted Output"
                        strokeWidth={2}
                        dot={false}
                        strokeDasharray="5 5"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Algorithm Comparison */}
            <TabsContent value="algorithms" className="space-y-4">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Machine Learning Models Performance</CardTitle>
                  <CardDescription>Comparison of different regression algorithms</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex gap-4 mb-6">
                      {["mae", "rmse", "r2"].map((metric) => (
                        <button
                          key={metric}
                          onClick={() => setSelectedMetric(metric)}
                          className={`px-4 py-2 rounded-lg transition-all ${
                            selectedMetric === metric
                              ? "bg-accent text-primary-foreground"
                              : "bg-card border border-border text-foreground hover:border-accent"
                          }`}
                        >
                          {metric === "mae" ? "MAE" : metric === "rmse" ? "RMSE" : "R² Score"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={algorithmData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(45, 49, 57, 0.5)" />
                      <XAxis dataKey="algorithm" stroke="rgba(156, 163, 175, 0.7)" />
                      <YAxis stroke="rgba(156, 163, 175, 0.7)" />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#1a1f28", border: "1px solid #2d3139" }}
                        labelStyle={{ color: "#e4e6eb" }}
                      />
                      <Bar
                        dataKey={selectedMetric}
                        fill={selectedMetric === "r2" ? "#10b981" : "#00d4ff"}
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-6 border-t border-border">
                    {algorithmData.map((algo, i) => (
                      <div key={i} className="p-4 rounded-lg bg-background border border-border">
                        <h4 className="font-semibold text-foreground mb-2">{algo.algorithm}</h4>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <p>
                            MAE: <span className="text-accent font-semibold">{algo.mae}</span>
                          </p>
                          <p>
                            RMSE: <span className="text-secondary font-semibold">{algo.rmse}</span>
                          </p>
                          <p>
                            R²: <span className="text-green-400 font-semibold">{algo.r2}</span>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Feature Importance */}
            <TabsContent value="features" className="space-y-4">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Feature Importance in Prediction Model</CardTitle>
                  <CardDescription>Correlation analysis between weather features and energy output</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={featureImportance} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(45, 49, 57, 0.5)" />
                      <XAxis type="number" stroke="rgba(156, 163, 175, 0.7)" />
                      <YAxis dataKey="feature" type="category" stroke="rgba(156, 163, 175, 0.7)" width={150} />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#1a1f28", border: "1px solid #2d3139" }}
                        labelStyle={{ color: "#e4e6eb" }}
                      />
                      <Bar dataKey="importance" fill="#ffa500" radius={[0, 8, 8, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Weather Data */}
            <TabsContent value="weather" className="space-y-4">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Weather Data Analysis</CardTitle>
                  <CardDescription>Environmental conditions affecting solar generation</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <ComposedChart data={predictionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(45, 49, 57, 0.5)" />
                      <XAxis dataKey="hour" stroke="rgba(156, 163, 175, 0.7)" />
                      <YAxis yAxisId="left" stroke="rgba(0, 212, 255, 0.7)" />
                      <YAxis yAxisId="right" orientation="right" stroke="rgba(255, 165, 0, 0.7)" />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#1a1f28", border: "1px solid #2d3139" }}
                        labelStyle={{ color: "#e4e6eb" }}
                      />
                      <Legend wrapperStyle={{ color: "#e4e6eb" }} />
                      <Line yAxisId="left" type="monotone" dataKey="temp" stroke="#00d4ff" name="Temperature (°C)" />
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="cloudCover"
                        stroke="#ffa500"
                        name="Cloud Cover (%)"
                        strokeDasharray="5 5"
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Model Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Data Pre-processing</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>• National Oceanographic & Atmospheric Administration (NOAA) weather data</p>
                <p>• Urbana-Champaign solar farm production data</p>
                <p>• Hourly aggregation with data cleaning and normalization</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Feature Selection</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>• Correlation analysis with energy output</p>
                <p>• Principal Component Analysis (PCA) dimension reduction</p>
                <p>• Temporal and seasonal feature engineering</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Model Implementation</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>• Python, MATLAB, R implementation</p>
                <p>• Gradient Boosting Trees and LSTM Neural Networks</p>
                <p>• Vanishing gradient optimization techniques</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
