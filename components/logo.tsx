export function Logo() {
  return (
    <div className="relative w-10 h-10 flex items-center justify-center">
      <svg viewBox="0 0 40 40" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Solar panels forming a sun shape */}
        <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" opacity="0.3" />

        {/* Outer rays */}
        <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="20" y1="2" x2="20" y2="6" />
          <line x1="20" y1="34" x2="20" y2="38" />
          <line x1="2" y1="20" x2="6" y2="20" />
          <line x1="34" y1="20" x2="38" y2="20" />
          <line x1="7.5" y1="7.5" x2="10.5" y2="10.5" />
          <line x1="29.5" y1="29.5" x2="32.5" y2="32.5" />
          <line x1="32.5" y1="7.5" x2="29.5" y2="10.5" />
          <line x1="10.5" y1="29.5" x2="7.5" y2="32.5" />
        </g>

        {/* Inner panels grid */}
        <g fill="currentColor" opacity="0.8">
          <circle cx="20" cy="20" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="20" cy="20" r="10" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
          <path d="M16 18 L24 22 M16 22 L24 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Center highlight */}
        <circle cx="20" cy="20" r="3" fill="url(#grad1)" />
        <defs>
          <radialGradient id="grad1" cx="30%" cy="30%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.3" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  )
}
