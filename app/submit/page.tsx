"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Upload, FileText, Video, Package } from "lucide-react"
import { useState } from "react"

export default function SubmitPage() {
  const [formData, setFormData] = useState({
    teamName: "",
    university: "",
    email: "",
    phase: "phase1",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Thank you for your interest! Submission form functionality would be connected to backend.")
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="py-12 md:py-16 bg-card/50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Submit Your Solution</h1>
          <p className="text-lg text-muted-foreground">Join the IEEE TSYP13 Challenge and showcase your innovation</p>
        </div>
      </section>

      {/* Submission Form */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Team Information */}
            <div className="tech-card">
              <h2 className="text-2xl font-bold mb-6">Team Information</h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Team Name</label>
                  <input
                    type="text"
                    name="teamName"
                    value={formData.teamName}
                    onChange={handleChange}
                    required
                    placeholder="e.g., SolarMax Innovators"
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">University/Organization</label>
                  <input
                    type="text"
                    name="university"
                    value={formData.university}
                    onChange={handleChange}
                    required
                    placeholder="Your IEEE Student Branch"
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Contact Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="team@example.com"
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Submission Phase</label>
                  <select
                    name="phase"
                    value={formData.phase}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  >
                    <option value="phase1">Phase 1 - Initial Submission (Nov 25)</option>
                    <option value="phase2">Phase 2 - Final Submission (Dec 18)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Deliverables */}
            <div className="tech-card">
              <h2 className="text-2xl font-bold mb-6">Deliverables Upload</h2>

              <div className="space-y-6">
                {[
                  {
                    icon: FileText,
                    title: "Presentation Slides",
                    desc: "Problem, solution, architecture, and impact summary",
                    accept: ".pdf,.pptx",
                  },
                  {
                    icon: Video,
                    title: "Demo Video",
                    desc: "Maximum 2 minutes showcasing your prototype",
                    accept: ".mp4,.mov,.avi",
                  },
                  {
                    icon: FileText,
                    title: "Technical Report",
                    desc: "Include tools, budget, timeline, and technical details",
                    accept: ".pdf,.docx",
                  },
                  {
                    icon: Package,
                    title: "Prototype Documentation",
                    desc: "Photos, diagrams, or detailed specifications",
                    accept: ".zip,.pdf",
                  },
                ].map((item, i) => (
                  <div key={i} className="border border-border rounded-lg p-6 hover:border-accent/50 transition-colors">
                    <div className="flex items-start gap-4">
                      <item.icon className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{item.desc}</p>
                        <div className="flex items-center justify-center border-2 border-dashed border-border rounded-lg p-6 hover:border-accent/50 transition-colors cursor-pointer bg-background/50">
                          <div className="text-center">
                            <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                            <input type="file" accept={item.accept} className="hidden" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Declarations */}
            <div className="tech-card bg-accent/5 border border-accent/30">
              <h2 className="text-lg font-bold mb-4 text-accent">Declarations & Agreements</h2>

              <div className="space-y-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" required className="mt-1 w-4 h-4 rounded border-border text-accent" />
                  <span className="text-sm text-foreground">
                    I confirm all team members are IEEE SB members and this is an original submission
                  </span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" required className="mt-1 w-4 h-4 rounded border-border text-accent" />
                  <span className="text-sm text-foreground">Deliverables will remain anonymous during evaluation</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" required className="mt-1 w-4 h-4 rounded border-border text-accent" />
                  <span className="text-sm text-foreground">
                    I agree to the challenge rules and evaluation criteria
                  </span>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-accent to-secondary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-accent/30 transition-all font-semibold"
            >
              Submit Entry
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  )
}
