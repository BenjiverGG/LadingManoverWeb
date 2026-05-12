"use client"

import { useEffect, useRef } from "react"
import { Search, Cpu, Rocket } from "lucide-react"

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      number: "01",
      icon: Search,
      title: "Diagnóstico gratuito",
      description:
        "Analizamos tu negocio, qué mensajes recibís y qué procesos se repiten.",
    },
    {
      number: "02",
      icon: Cpu,
      title: "Diseñamos tu IA",
      description:
        "Configuramos tu bot y tus automatizaciones a medida. Sin código, sin vos.",
    },
    {
      number: "03",
      icon: Rocket,
      title: "Lo lanzamos juntos",
      description:
        "En menos de una semana tu empresa ya trabaja sola mientras vos te enfocás en lo importante.",
    },
  ]

  return (
    <section id="como-funciona" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h2 className="animate-on-scroll opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-foreground mb-16">
          Empezar es más fácil de{" "}
          <span className="text-primary">lo que pensás</span>
        </h2>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="animate-on-scroll opacity-0 relative"
              style={{ animationDelay: `${0.1 + index * 0.15}s` }}
            >
              {/* Connector Line (hidden on mobile and after last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-gradient-to-r from-border via-primary/30 to-border z-0" />
              )}

              <div className="relative z-10 text-center lg:text-left">
                {/* Step Number */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 mb-6">
                  <span className="text-2xl font-bold text-primary">{step.number}</span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
