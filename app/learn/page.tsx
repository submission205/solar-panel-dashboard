"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Chatbot } from "@/components/chatbot"
import { BookOpen, Lightbulb, Zap, Sun, Wind, TrendingUp } from "lucide-react"

export default function Learn() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Chatbot />

      {/* Hero */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-accent/10 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Learning Hub</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover the science behind solar energy, machine learning prediction, and IoT systems.
          </p>
        </div>
      </section>

      {/* Courses */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Featured Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Sun,
                title: "Solar Energy Fundamentals",
                desc: "Learn how photovoltaic cells convert sunlight into electricity, efficiency factors, and installation best practices.",
                lessons: 12,
                duration: "4 weeks",
              },
              {
                icon: Zap,
                title: "ML for Energy Prediction",
                desc: "Advanced machine learning techniques for forecasting solar output using weather data and historical patterns.",
                lessons: 15,
                duration: "5 weeks",
              },
              {
                icon: Lightbulb,
                title: "IoT System Design",
                desc: "Build connected solar monitoring systems using Arduino, ESP32, Raspberry Pi, and cloud platforms.",
                lessons: 18,
                duration: "6 weeks",
              },
              {
                icon: Wind,
                title: "Smart Grid Integration",
                desc: "Understand how solar systems integrate with smart grids, load balancing, and energy storage solutions.",
                lessons: 10,
                duration: "3 weeks",
              },
            ].map((course, i) => (
              <div key={i} className="tech-card group">
                <course.icon className="w-12 h-12 text-accent mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold mb-3">{course.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{course.desc}</p>
                <div className="flex items-center justify-between text-xs text-secondary mb-4">
                  <span>{course.lessons} lessons</span>
                  <span>{course.duration}</span>
                </div>
                <button className="w-full px-4 py-2 bg-accent text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-accent/30 transition-all font-medium text-sm">
                  Start Learning
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Concepts */}
      <section className="py-16 md:py-24 bg-card/50 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Key Concepts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Solar Tracking Systems",
                content:
                  "Dual-axis tracking systems automatically orient solar panels to follow the sun's position. This can increase energy generation by 30-50% compared to fixed installations.",
              },
              {
                title: "Machine Learning Models",
                content:
                  "Neural Networks, Gradient Boosting, and LSTM models analyze weather patterns to predict solar output with 95%+ accuracy 24 hours in advance.",
              },
              {
                title: "IoT Integration",
                content:
                  "Connect sensors, controllers, and monitoring systems via MQTT, LoRa, or 5G networks to enable real-time data collection and remote management.",
              },
              {
                title: "Performance Metrics",
                content:
                  "Track key metrics like efficiency ratio, capacity factor, performance ratio, and soiling losses to optimize system performance.",
              },
              {
                title: "Weather Correlation",
                content:
                  "Analyze how weather features (cloud cover, temperature, humidity, wind speed) correlate with energy production to improve predictions.",
              },
              {
                title: "Energy Storage",
                content:
                  "Learn how battery systems and other storage solutions integrate with solar installations to provide reliable power 24/7.",
              },
            ].map((concept, i) => (
              <div key={i} className="tech-card">
                <h3 className="text-lg font-semibold mb-3 text-accent">{concept.title}</h3>
                <p className="text-muted-foreground text-sm">{concept.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Recommended Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Solar Efficiency Guide", icon: BookOpen, link: "#" },
              { title: "ML Algorithm Comparison", icon: Zap, link: "#" },
              { title: "IoT Best Practices", icon: Lightbulb, link: "#" },
              { title: "System Installation", icon: Sun, link: "#" },
              { title: "Performance Optimization", icon: TrendingUp, link: "#" },
              { title: "Data Analysis Toolkit", icon: Zap, link: "#" },
            ].map((resource, i) => (
              <a key={i} href={resource.link} className="tech-card group cursor-pointer hover:border-accent/80">
                <resource.icon className="w-10 h-10 text-accent mb-3 group-hover:scale-110 transition-transform" />
                <p className="font-semibold group-hover:text-accent transition-colors">{resource.title}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
