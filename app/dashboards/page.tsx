"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Zap, TrendingUp, Activity } from "lucide-react"

export default function DashboardsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="py-12 md:py-16 bg-card/50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Energy Dashboards</h1>
          <p className="text-lg text-muted-foreground">
            Real-time monitoring and prediction tools powered by machine learning
          </p>
        </div>
      </section>

      {/* Dashboard Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Solar Prediction Dashboard */}
            <Link href="/dashboards/prediction">
              <div className="tech-card h-full group cursor-pointer hover:shadow-lg hover:shadow-accent/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                    <TrendingUp className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Solar Energy Prediction</h3>
                    <p className="text-sm text-muted-foreground">ML-based hourly forecasting</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  Predict photovoltaic power production using weather data, feature selection, and advanced regression
                  algorithms.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                    Weighted Linear Regression
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                    Gradient Boosting Trees
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                    Neural Networks with LSTM
                  </li>
                </ul>
                <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/30 rounded-lg group-hover:border-accent group-hover:bg-accent/20 transition-all text-accent font-semibold text-sm">
                  Explore Dashboard →
                </div>
              </div>
            </Link>

            {/* Real Production Monitor */}
            <Link href="/dashboards/production">
              <div className="tech-card h-full group cursor-pointer hover:shadow-lg hover:shadow-secondary/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-secondary/10 rounded-lg group-hover:bg-secondary/20 transition-colors">
                    <Zap className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Real-Time Production</h3>
                    <p className="text-sm text-muted-foreground">Live solar panel monitoring</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  Monitor real-time power generation from solar panels, track efficiency metrics, and detect anomalies
                  in production data.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    Live power output tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    Efficiency analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    Fault detection alerts
                  </li>
                </ul>
                <div className="inline-block px-4 py-2 bg-secondary/10 border border-secondary/30 rounded-lg group-hover:border-secondary group-hover:bg-secondary/20 transition-all text-secondary font-semibold text-sm">
                  View Live Data →
                </div>
              </div>
            </Link>

            {/* Panel Movement Simulator */}
            <Link href="/dashboards/simulator">
              <div className="tech-card h-full group cursor-pointer hover:shadow-lg hover:shadow-accent/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                    <Activity className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Panel Movement Simulator</h3>
                    <p className="text-sm text-muted-foreground">Interactive tracking system</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  Simulate solar panel orientation and movement based on sun position, demonstrating optimal angle
                  calculations and tracking algorithms.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                    Sun position tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                    Optimal angle visualization
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                    Performance comparison
                  </li>
                </ul>
                <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/30 rounded-lg group-hover:border-accent group-hover:bg-accent/20 transition-all text-accent font-semibold text-sm">
                  Launch Simulator →
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
