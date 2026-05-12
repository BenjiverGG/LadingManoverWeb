"use client"

import { useEffect, useRef } from "react"
import { Stethoscope, Home, UtensilsCrossed, Building2, Scale, ShoppingCart } from "lucide-react"

export function UseCasesSection() {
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

  const useCases = [
    { icon: Stethoscope, label: "Clínicas y consultorios" },
    { icon: Home, label: "Inmobiliarias" },
    { icon: UtensilsCrossed, label: "Restaurantes y bares" },
    { icon: Building2, label: "Hoteles y cabañas" },
    { icon: Scale, label: "Estudios profesionales" },
    { icon: ShoppingCart, label: "Comercios y tiendas" },
  ]

  return (
    <section id="casos-de-uso" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        {/* Title */}
        <h2 className="animate-on-scroll opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-12">
          Para cualquier tipo de{" "}
          <span className="text-primary">empresa</span>
        </h2>

        {/* Use Case Pills */}
        <div className="animate-on-scroll opacity-0 flex flex-wrap justify-center gap-4 mb-8" style={{ animationDelay: "0.1s" }}>
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 rounded-full px-6 py-3 transition-all duration-300 hover:scale-105"
            >
              <useCase.icon className="w-5 h-5 text-primary" />
              <span className="text-foreground font-medium">{useCase.label}</span>
            </div>
          ))}
        </div>

        {/* Subtitle */}
        <p className="animate-on-scroll opacity-0 text-muted-foreground text-lg max-w-2xl mx-auto" style={{ animationDelay: "0.2s" }}>
          Si tu empresa recibe mensajes o tiene tareas repetitivas, te podemos ayudar.
        </p>
      </div>
    </section>
  )
}
