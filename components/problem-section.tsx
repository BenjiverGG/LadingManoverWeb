"use client"

import { useEffect, useRef } from "react"
import { Moon, RefreshCw, TrendingDown, Frown } from "lucide-react"

export function ProblemSection() {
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

  const problems = [
    {
      icon: Moon,
      title: "Consultas fuera de horario",
      description: "Los clientes escriben cuando tu equipo no está",
    },
    {
      icon: RefreshCw,
      title: "Tareas que se repiten",
      description: "Las mismas preguntas y procesos, todos los días",
    },
    {
      icon: TrendingDown,
      title: "Seguimientos olvidados",
      description: "Sin seguimiento, el cliente se va a la competencia",
    },
    {
      icon: Frown,
      title: "Equipo saturado",
      description: "Tu gente pierde tiempo en lo que una IA puede hacer",
    },
  ]

  return (
    <section ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h2
          className="animate-on-scroll opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-foreground mb-16"
        >
          Cada mensaje sin respuesta es{" "}
          <span className="text-primary">dinero que se va.</span>
        </h2>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="animate-on-scroll opacity-0 group p-6 rounded-2xl bg-card/30 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300"
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <problem.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {problem.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
