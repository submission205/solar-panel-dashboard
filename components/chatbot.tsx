"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const SAMPLE_RESPONSES: Record<string, string> = {
  hello:
    "Hello! I'm SolarFlow's AI assistant. I'm here to help you explore our solar energy platform. You can ask me about our dashboards, features, or how solar tracking works!",
  dashboard:
    "We have 4 amazing dashboards: Prediction (ML-powered forecasting), Production (real-time monitoring), Simulator (interactive 3D tracking), and Scoring (performance analytics). Which would you like to learn about?",
  prediction:
    "Our Prediction Dashboard uses advanced machine learning to forecast solar energy production 24 hours ahead. It compares multiple algorithms including Neural Networks and Gradient Boosting for maximum accuracy!",
  production:
    "The Production Monitor shows real-time power output from your solar installation, daily totals, efficiency metrics, and any system alerts. Perfect for live performance tracking!",
  simulator:
    "Our 3D Solar Panel Simulator shows how panels dynamically track the sun's position. You can see the efficiency gains from tracking versus fixed installations - typically 18-42% improvement!",
  tracking:
    "Solar tracking systems use motors to orient panels toward the sun throughout the day. Our simulator demonstrates dual-axis tracking, which follows both the sun's altitude and azimuth for optimal energy capture.",
  features:
    "SolarFlow offers: Real-time monitoring, AI-powered prediction, Interactive 3D tracking, Performance analytics, Weather correlation analysis, Fault detection, and Historical data tracking.",
  how: "Our platform works by collecting weather and solar panel data, running it through ML algorithms, and displaying insights through interactive dashboards. The 3D simulator shows theoretical optimization potential.",
  help: "I can help you with: learning about dashboards, understanding solar tracking, exploring features, or answering general questions about solar energy. What interests you?",
  default:
    "Great question! I'd be happy to help. You can explore our Dashboards for real-time monitoring and predictions, or learn about how solar tracking works. What would you like to discover?",
}

function getResponse(input: string): string {
  const lower = input.toLowerCase()

  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) return SAMPLE_RESPONSES.hello
  if (lower.includes("dashboard")) return SAMPLE_RESPONSES.dashboard
  if (lower.includes("prediction")) return SAMPLE_RESPONSES.prediction
  if (lower.includes("production") || lower.includes("monitor")) return SAMPLE_RESPONSES.production
  if (lower.includes("simulator") || (lower.includes("tracking") && lower.includes("3d")))
    return SAMPLE_RESPONSES.simulator
  if (lower.includes("tracking") || lower.includes("sun") || lower.includes("follow")) return SAMPLE_RESPONSES.tracking
  if (lower.includes("feature") || lower.includes("feature")) return SAMPLE_RESPONSES.features
  if (lower.includes("how") || lower.includes("work")) return SAMPLE_RESPONSES.how
  if (lower.includes("help")) return SAMPLE_RESPONSES.help

  return SAMPLE_RESPONSES.default
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hi there! I'm your SolarFlow guide. Ask me about our dashboards, solar tracking, or anything about the platform!",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getResponse(input),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 500)
  }

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-24 right-4 w-96 max-w-full h-96 bg-card border border-border rounded-lg shadow-2xl flex flex-col z-40">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h3 className="font-semibold text-foreground">SolarFlow Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.role === "user"
                      ? "bg-accent text-primary-foreground rounded-br-none"
                      : "bg-muted text-foreground rounded-bl-none"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted text-foreground px-4 py-2 rounded-lg rounded-bl-none">
                  <div className="flex gap-1">
                    <div
                      className="w-2 h-2 bg-accent rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-accent rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-accent rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-border p-4 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask me anything..."
              className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent"
            />
            <button
              onClick={handleSend}
              disabled={isLoading}
              className="bg-accent text-primary-foreground rounded-lg px-3 py-2 hover:shadow-lg hover:shadow-accent/30 transition-all disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 w-14 h-14 bg-gradient-to-br from-accent to-secondary text-primary-foreground rounded-full shadow-lg hover:shadow-xl hover:shadow-accent/50 transition-all flex items-center justify-center z-40 hover:scale-110"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </>
  )
}
