"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Logo } from "./logo"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="border-b border-border bg-background sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-secondary rounded-lg flex items-center justify-center text-primary-foreground group-hover:shadow-lg group-hover:shadow-accent/50 transition-all">
              <Logo />
            </div>
            <span className="font-bold text-lg gradient-text hidden sm:inline">SolarFlow</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-accent transition-colors">
              Home
            </Link>
            <Link href="/dashboards" className="text-foreground hover:text-accent transition-colors">
              Dashboards
            </Link>
            <Link
              href="/dashboards"
              className="px-6 py-2 bg-accent text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-accent/30 transition-all font-medium"
            >
              Explore
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-foreground hover:text-accent">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 space-y-3 pb-4 border-t border-border pt-4">
            <Link href="/" className="block text-foreground hover:text-accent transition-colors">
              Home
            </Link>
            <Link href="/dashboards" className="block text-foreground hover:text-accent transition-colors">
              Dashboards
            </Link>
            <Link
              href="/dashboards"
              className="block px-6 py-2 bg-accent text-primary-foreground rounded-lg text-center font-medium"
            >
              Explore
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
