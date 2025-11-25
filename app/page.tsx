"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Chatbot } from "@/components/chatbot"
import { SolarPanelTracker3D } from "@/components/solar-panel-tracker-3d"
import Link from "next/link"
import {
  ArrowRight,
  Zap,
  TrendingUp,
  Wifi,
  Gauge,
  AlertCircle,
  Sun,
  Droplets,
  Eye,
  BarChart3,
  Activity,
} from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Chatbot />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/30 rounded-full mb-6">
              <span className="text-accent text-sm font-semibold">Next-Gen Solar Optimization</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
              Monitor, Predict & <span className="gradient-text">Optimize</span> Solar Energy
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Advanced AI-powered platform for real-time solar energy monitoring, intelligent prediction, and dynamic
              panel tracking. Increase efficiency by up to 50%.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/dashboards"
                className="px-8 py-3 bg-accent text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-accent/30 transition-all font-medium flex items-center gap-2"
              >
                Explore Dashboards <ArrowRight size={20} />
              </Link>
              <Link
                href="/dashboards/simulator"
                className="px-8 py-3 border border-accent text-accent rounded-lg hover:bg-accent/10 transition-all font-medium flex items-center gap-2"
              >
                View Simulator <Sun size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Solar Tracker */}
      <section className="py-16 md:py-24 bg-card/50 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Dynamic Solar Tracking</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Watch how intelligent tracking systems follow the sun's path throughout the day, maximizing energy capture
              in real-time.
            </p>
          </div>
          <div className="flex justify-center">
            <SolarPanelTracker3D />
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Why Choose SolarFlow?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: TrendingUp,
                title: "AI Prediction",
                desc: "24-hour forecasting with 95%+ accuracy using neural networks",
                stat: "95%",
              },
              {
                icon: Gauge,
                title: "Real-time Monitoring",
                desc: "Live tracking of power generation and system performance",
                stat: "Live",
              },
              {
                icon: Sun,
                title: "Smart Tracking",
                desc: "Automatic panel orientation for maximum energy capture",
                stat: "+50%",
              },
              {
                icon: AlertCircle,
                title: "Fault Detection",
                desc: "Instant alerts for anomalies and performance issues",
                stat: "24/7",
              },
            ].map((item, i) => (
              <div key={i} className="tech-card group">
                <div className="flex items-center justify-between mb-4">
                  <item.icon className="w-12 h-12 text-accent group-hover:scale-110 transition-transform" />
                  <span className="text-2xl font-bold text-secondary">{item.stat}</span>
                </div>
                <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dashboards Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Explore Our Dashboards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Prediction Dashboard */}
            <Link href="/dashboards/prediction">
              <div className="tech-card group cursor-pointer hover:shadow-lg hover:shadow-accent/20 h-full transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                    <TrendingUp className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold">Prediction Engine</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-3">
                  ML-powered 24-hour forecasting using weather data, feature selection, and neural networks with 95%+
                  accuracy.
                </p>
                <div className="text-xs text-accent">View Dashboard →</div>
              </div>
            </Link>

            {/* Production Monitor */}
            <Link href="/dashboards/production">
              <div className="tech-card group cursor-pointer hover:shadow-lg hover:shadow-secondary/20 h-full transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-secondary/10 rounded-lg group-hover:bg-secondary/20 transition-colors">
                    <Zap className="w-5 h-5 text-secondary" />
                  </div>
                  <h3 className="text-lg font-semibold">Real-Time Monitoring</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-3">
                  Live solar panel tracking with efficiency metrics, fault detection alerts, and performance analysis.
                </p>
                <div className="text-xs text-secondary">View Dashboard →</div>
              </div>
            </Link>

            {/* Panel Simulator */}
            <Link href="/dashboards/simulator">
              <div className="tech-card group cursor-pointer hover:shadow-lg hover:shadow-accent/20 h-full transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                    <Activity className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold">Panel Simulator</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-3">
                  Interactive 3D visualization showing sun position tracking and optimal panel orientation throughout
                  the day.
                </p>
                <div className="text-xs text-accent">Launch Simulator →</div>
              </div>
            </Link>

            {/* Scoring Analytics */}
            <Link href="/dashboards/scoring">
              <div className="tech-card group cursor-pointer hover:shadow-lg hover:shadow-secondary/20 h-full transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-secondary/10 rounded-lg group-hover:bg-secondary/20 transition-colors">
                    <BarChart3 className="w-5 h-5 text-secondary" />
                  </div>
                  <h3 className="text-lg font-semibold">Performance Analytics</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-3">
                  Comprehensive analytics dashboard with system performance metrics, scoring breakdowns, and trend
                  analysis.
                </p>
                <div className="text-xs text-secondary">View Analytics →</div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-24 bg-card/50 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Platform Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Eye,
                title: "Production Dashboard",
                desc: "Real-time monitoring of power output, efficiency metrics, and system health with live alerts.",
                features: ["Live power tracking", "Daily/monthly stats", "Efficiency analysis"],
              },
              {
                icon: TrendingUp,
                title: "Prediction Engine",
                desc: "ML-powered forecasting using weather data to predict energy production 24 hours in advance.",
                features: ["24h forecasts", "ML algorithms", "Weather correlation"],
              },
              {
                icon: Wifi,
                title: "IoT Integration",
                desc: "Connect sensors and controllers via Arduino, ESP32, Raspberry Pi, and other IoT platforms.",
                features: ["Multi-device", "Real-time sync", "Cloud storage"],
              },
              {
                icon: Sun,
                title: "3D Simulator",
                desc: "Interactive visualization showing how panel orientation affects energy generation throughout the day.",
                features: ["Sun tracking", "Efficiency comparison", "Real-time rendering"],
              },
              {
                icon: Droplets,
                title: "Weather Analysis",
                desc: "Correlate weather patterns with energy production to identify optimization opportunities.",
                features: ["Weather data", "Pattern analysis", "Predictions"],
              },
              {
                icon: Zap,
                title: "Performance Scoring",
                desc: "Comprehensive analytics dashboard showing system performance across multiple dimensions.",
                features: ["Score breakdown", "Trends", "Recommendations"],
              },
            ].map((item, i) => (
              <div key={i} className="tech-card group hover:border-accent/80">
                <item.icon className="w-10 h-10 text-accent mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{item.desc}</p>
                <ul className="space-y-1">
                  {item.features.map((feature, j) => (
                    <li key={j} className="text-xs text-accent flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-secondary"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Powered by Modern Tech</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              "Python/TensorFlow",
              "Arduino/ESP32",
              "Raspberry Pi",
              "IoT/MQTT",
              "AWS/Cloud",
              "Real-time Databases",
              "LoRa Networks",
              "5G/4G",
              "React/Next.js",
              "PostgreSQL",
              "Docker",
              "Kubernetes",
            ].map((tech, i) => (
              <div key={i} className="tech-card text-center text-sm">
                <p className="font-semibold">{tech}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-accent/10 to-secondary/10 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "+1,000", label: "Systems Monitored" },
              { number: "95%+", label: "Prediction Accuracy" },
              { number: "50%", label: "Efficiency Gain" },
              { number: "24/7", label: "System Uptime" },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.number}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Optimize Your Solar Installation?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Start monitoring and predicting solar energy production in real-time with our advanced AI-powered platform.
          </p>
          <Link
            href="/dashboards"
            className="inline-block px-8 py-3 bg-gradient-to-r from-accent to-secondary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-accent/30 transition-all font-medium"
          >
            Get Started Now
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
