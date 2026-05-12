"use client"

import { useEffect, useRef, useState } from "react"
import { Check, CheckCheck } from "lucide-react"

export function ChatDemoSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [showClientMessage, setShowClientMessage] = useState(false)
  const [showTyping, setShowTyping] = useState(false)
  const [showBotMessage, setShowBotMessage] = useState(false)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true)
            // Animate chat messages
            setTimeout(() => setShowClientMessage(true), 500)
            setTimeout(() => setShowTyping(true), 1500)
            setTimeout(() => {
              setShowTyping(false)
              setShowBotMessage(true)
            }, 3000)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [hasAnimated])

  return (
    <section ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-foreground mb-12">
          Así responde tu bot en{" "}
          <span className="text-primary">segundos</span>
        </h2>

        {/* Chat Window */}
        <div className="rounded-3xl bg-gradient-to-br from-card/70 to-card/40 backdrop-blur-sm border border-border overflow-hidden shadow-2xl">
          {/* Chat Header */}
          <div className="bg-[#075e54] px-4 py-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/30 flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">MS</span>
            </div>
            <div>
              <p className="text-white font-medium text-sm">Manover Bot</p>
              <p className="text-white/70 text-xs">En línea</p>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="p-4 min-h-[280px] bg-[#0b141a] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjIwIiBjeT0iMjAiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IGZpbGw9InVybCgjYSkiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiLz48L3N2Zz4=')] space-y-3">
            {/* Client Message */}
            {showClientMessage && (
              <div className="flex justify-end animate-fade-in-up">
                <div className="max-w-[80%] sm:max-w-[70%] bg-[#005c4b] rounded-2xl rounded-tr-md px-4 py-2">
                  <p className="text-white text-sm">
                    Hola! Tienen turno disponible para el jueves?
                  </p>
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span className="text-white/60 text-xs">21:47</span>
                    <CheckCheck className="w-4 h-4 text-[#53bdeb]" />
                  </div>
                </div>
              </div>
            )}

            {/* Typing Indicator */}
            {showTyping && (
              <div className="flex justify-start animate-fade-in-up">
                <div className="bg-[#202c33] rounded-2xl rounded-tl-md px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            {/* Bot Message */}
            {showBotMessage && (
              <div className="flex justify-start animate-fade-in-up">
                <div className="max-w-[80%] sm:max-w-[70%] bg-[#202c33] rounded-2xl rounded-tl-md px-4 py-2">
                  <p className="text-white text-sm leading-relaxed">
                    ¡Hola! Claro, tenemos turnos el jueves 15 a las 10:00, 14:00 y 17:00 hs.
                    <br /><br />
                    ¿Cuál te queda mejor? También podés reservar directo desde aquí 👇
                  </p>
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span className="text-white/60 text-xs">21:47</span>
                    <Check className="w-4 h-4 text-white/60" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Caption */}
        <p className="text-center text-muted-foreground text-sm mt-6">
          Respuesta en <span className="text-primary font-medium">2 segundos</span>. Sin intervención humana.
        </p>
      </div>
    </section>
  )
}
