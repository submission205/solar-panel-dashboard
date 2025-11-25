"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CheckCircle2, AlertCircle, BarChart3, Lightbulb } from "lucide-react"

export default function ChallengePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="py-12 md:py-16 bg-card/50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Challenge Details</h1>
          <p className="text-lg text-muted-foreground">Understanding the TSYP13 Technical Challenge</p>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/30 rounded-full mb-6">
              <span className="text-accent text-sm font-semibold">Challenge Scope</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Problem Statement</h2>
            <div className="tech-card border-accent/50">
              <p className="text-lg text-muted-foreground leading-relaxed">
                <span className="text-accent font-semibold">
                  How can emerging ICT technologies be used to monitor, optimize, and predict the performance of solar
                  and wind energy systems in real time, ensuring minimal energy loss, fault detection, and better
                  integration with the grid?
                </span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Lightbulb className="w-6 h-6 text-secondary" />
                Challenge Goals
              </h3>
              <ul className="space-y-4">
                {[
                  "Promote the use of smart technologies in renewable energy",
                  "Encourage interdisciplinary prototyping (hardware + software)",
                  "Support energy efficiency through automation, prediction, and intelligent control",
                  "Engage students in solving real-world energy challenges",
                ].map((goal, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <AlertCircle className="w-6 h-6 text-secondary" />
                Key Requirements
              </h3>
              <ul className="space-y-4">
                {[
                  "Student Branches (SBs) only - 1 team per SB",
                  "Team size: Maximum 3 members",
                  "Must include working prototype",
                  "Deliverables must remain anonymous",
                  "Pitching language: English",
                ].map((req, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-16 md:py-24 bg-card/50 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Technical Focus Areas</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {[
              {
                title: "Embedded Systems & IoT",
                items: ["Arduino, STM32, ESP32", "Raspberry Pi platforms", "LoRa communication", "Sensor integration"],
              },
              {
                title: "Artificial Intelligence",
                items: [
                  "Machine learning models",
                  "Predictive analytics",
                  "Real-time optimization",
                  "Anomaly detection",
                ],
              },
              {
                title: "5G/4G Communication",
                items: ["Wireless connectivity", "Data transmission", "Low-latency control", "Edge computing"],
              },
              {
                title: "Integration & Control",
                items: ["Grid integration", "Fault detection systems", "Automated control", "Monitoring dashboards"],
              },
            ].map((area, i) => (
              <div key={i} className="tech-card group">
                <h3 className="text-lg font-bold text-accent mb-4 group-hover:text-secondary transition-colors">
                  {area.title}
                </h3>
                <ul className="space-y-2">
                  {area.items.map((item, j) => (
                    <li key={j} className="text-muted-foreground text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Phase 1 Deliverables</h2>

          <div className="space-y-6">
            {[
              {
                title: "Presentation",
                desc: "Summarizes the problem, solution, architecture, and expected impact. Pitching Duration: 5 minutes + 2 minutes for video (optional)",
              },
              {
                title: "Working Prototype",
                desc: "A functional demonstration of your solution showing real-time monitoring, prediction, or optimization capabilities",
              },
              {
                title: "Demo Video",
                desc: "Maximum 2 minutes showcasing the working prototype in action with clear explanation of capabilities",
              },
              {
                title: "Technical Report",
                desc: "Include technical details, tools used, budget estimation, timeline, and implementation challenges",
              },
              {
                title: "GitHub Repository (Optional)",
                desc: "Well-documented repository with code, documentation, and setup instructions",
              },
            ].map((item, i) => (
              <div key={i} className="tech-card border-l-4 border-l-accent">
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scoring Criteria */}
      <section className="py-16 md:py-24 bg-card/50 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-accent" />
            Evaluation Criteria
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-6">
              <div className="tech-card border-t-4 border-t-accent">
                <h3 className="text-lg font-bold mb-4 text-accent">Technical (11 points)</h3>
                <ul className="space-y-3">
                  <li className="flex justify-between items-center">
                    <span className="text-muted-foreground">Technical quality and feasibility</span>
                    <span className="font-bold text-accent">4 pts</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-muted-foreground">ICT technologies integration</span>
                    <span className="font-bold text-secondary">3 pts</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-muted-foreground">Prototype quality & completeness</span>
                    <span className="font-bold text-accent">4 pts</span>
                  </li>
                </ul>
              </div>

              <div className="tech-card border-t-4 border-t-secondary">
                <h3 className="text-lg font-bold mb-4 text-secondary">Bonus (2 points)</h3>
                <ul className="space-y-3">
                  <li className="flex justify-between items-center">
                    <span className="text-muted-foreground">CASS/CRFID member participation</span>
                    <span className="font-bold">1 pt</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-muted-foreground">Business or market potential</span>
                    <span className="font-bold">1 pt</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="tech-card border-t-4 border-t-accent">
                <h3 className="text-lg font-bold mb-4 text-accent">Non-Technical (7 points)</h3>
                <ul className="space-y-3">
                  <li className="flex justify-between items-center">
                    <span className="text-muted-foreground">Presentation quality</span>
                    <span className="font-bold text-accent">3 pts</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-muted-foreground">Adherence to rules</span>
                    <span className="font-bold text-secondary">2 pts</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-muted-foreground">Creativity & originality</span>
                    <span className="font-bold text-accent">2 pts</span>
                  </li>
                </ul>
              </div>

              <div className="tech-card bg-accent/5 border-l-4 border-l-accent">
                <p className="text-sm text-muted-foreground mb-2">Phase 2 Bonus:</p>
                <p className="text-lg font-bold text-accent">+5 extra points for pitching and Q&A</p>
              </div>
            </div>
          </div>

          <div className="tech-card border-2 border-accent/50 bg-accent/5">
            <p className="text-center text-lg">
              <span className="font-bold text-accent">Total Score: </span>
              <span className="text-2xl font-bold text-accent">20 points (Phase 1) + 5 points (Phase 2)</span>
            </p>
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Important Dates</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="tech-card border-2 border-accent/50 bg-gradient-to-br from-accent/10 to-transparent">
              <h3 className="text-2xl font-bold text-accent mb-4">Phase 1 Deadline</h3>
              <p className="text-4xl font-bold mb-2">November 25, 2025</p>
              <p className="text-muted-foreground text-sm">23:59 GMT+1</p>
              <p className="text-sm text-foreground mt-4">
                First submission of presentation, video, report, prototype, and demo
              </p>
            </div>

            <div className="tech-card border-2 border-secondary/50 bg-gradient-to-br from-secondary/10 to-transparent">
              <h3 className="text-2xl font-bold text-secondary mb-4">Phase 2 Deadline</h3>
              <p className="text-4xl font-bold mb-2">December 18, 2025</p>
              <p className="text-muted-foreground text-sm">23:59 GMT+1</p>
              <p className="text-sm text-foreground mt-4">Final presentation and refined video submission</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 md:py-24 bg-card/50 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Questions?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Contact the challenge organizers for any inquiries or clarifications
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-lg">
            <a href="mailto:cass@ieee.tn" className="text-accent hover:text-secondary transition-colors font-semibold">
              cass@ieee.tn
            </a>
            <span className="text-muted-foreground hidden sm:inline">or</span>
            <a
              href="mailto:wassim.jmal@ieee.org"
              className="text-accent hover:text-secondary transition-colors font-semibold"
            >
              wassim.jmal@ieee.org
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
