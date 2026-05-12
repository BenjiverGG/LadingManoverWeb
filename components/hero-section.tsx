"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Clock, TrendingDown, TrendingUp } from "lucide-react"

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)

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

    const elements = heroRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const metrics = [
    {
      icon: Clock,
      value: "24/7",
      label: "Respuestas automáticas",
    },
    {
      icon: TrendingDown,
      value: "-80%",
      label: "Tiempo en tareas repetitivas",
    },
    {
      icon: TrendingUp,
      value: "+40%",
      label: "Conversión de consultas",
    },
  ]

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline */}
        <h1
          className="animate-on-scroll opacity-0 text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground leading-tight mb-6"
          style={{ animationDelay: "0.1s" }}
        >
          Tu empresa responde.
          <br />
          <span className="text-primary">Aunque no estés.</span>
        </h1>

        {/* Subtitle */}
        <p
          className="animate-on-scroll opacity-0 text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed"
          style={{ animationDelay: "0.2s" }}
        >
          Automatizá mensajes, eliminá tareas repetitivas y recuperá horas de tu día con inteligencia artificial. 
          Para cualquier negocio, sin saber programar.
        </p>

        {/* CTA Buttons */}
        <div
          className="animate-on-scroll opacity-0 flex flex-col sm:flex-row gap-4 justify-center mb-16"
          style={{ animationDelay: "0.3s" }}
        >
          <Button
            asChild
            size="lg"
            className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg"
          >
            <Link href="#contacto">Quiero automatizar mi empresa</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-full border-border hover:bg-secondary text-foreground px-8 py-6 text-lg"
          >
            <Link href="#como-funciona">Ver cómo funciona</Link>
          </Button>
        </div>

        {/* Metrics */}
        <div
          className="animate-on-scroll opacity-0 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto"
          style={{ animationDelay: "0.4s" }}
        >
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-card/50 backdrop-blur-sm border border-border rounded-full px-6 py-3"
            >
              <metric.icon className="w-5 h-5 text-primary" />
              <span className="text-foreground font-bold">{metric.value}</span>
              <span className="text-muted-foreground text-sm">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
