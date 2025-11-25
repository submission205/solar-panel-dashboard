import Link from "next/link"
import { Github, Linkedin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-accent mb-4">SolarFlow</h3>
            <p className="text-sm text-muted-foreground">
              Advanced solar energy monitoring, prediction, and optimization platform powered by AI and IoT.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/dashboards" className="text-muted-foreground hover:text-accent transition-colors">
                  Dashboards
                </Link>
              </li>
              <li>
                <Link href="/learn" className="text-muted-foreground hover:text-accent transition-colors">
                  Learning Hub
                </Link>
              </li>
              <li>
                <Link href="/" className="text-muted-foreground hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Real-time Monitoring</li>
              <li>AI Prediction</li>
              <li>Panel Tracking</li>
              <li>Performance Analytics</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:support@solarflow.io"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  support@solarflow.io
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  Documentation
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-muted-foreground">&copy; 2025 SolarFlow. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
              <Github size={20} />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
              <Linkedin size={20} />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
              <Mail size={20} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
