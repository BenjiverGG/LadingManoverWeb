"use client"

import { useEffect, useRef } from "react"
import { MessageSquare, Cog, Rocket } from "lucide-react"

export function ServicesSection() {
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

  const services = [
    {
      icon: MessageSquare,
      title: "Bot de IA para mensajes",
      description:
        "Un asistente inteligente que responde por WhatsApp, Instagram y tu web. Atiende consultas, califica leads y agenda citas — solo o sin vos.",
      badge: "El más pedido",
    },
    {
      icon: Cog,
      title: "Automatización de procesos",
      description:
        "Eliminamos las tareas manuales y repetitivas de tu operación: carga de datos, respuestas de email, notificaciones, seguimientos y más.",
      badge: null,
    },
    {
      icon: Rocket,
      title: "Setup y consultoría",
      description:
        "Analizamos tu negocio y diseñamos el flujo de IA ideal. En menos de una semana tu empresa ya está automatizada.",
      badge: null,
    },
  ]

  return (
    <section id="servicios" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h2 className="animate-on-scroll opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-foreground mb-16">
          Lo que hacemos por{" "}
          <span className="text-primary">tu empresa</span>
        </h2>

        {/* Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="animate-on-scroll opacity-0 relative group p-8 rounded-3xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300"
              style={{ animationDelay: `${0.1 + index * 0.15}s` }}
            >
              {/* Badge */}
              {service.badge && (
                <div className="absolute -top-3 right-6 bg-primary text-primary-foreground text-xs font-medium px-4 py-1.5 rounded-full">
                  {service.badge}
                </div>
              )}

              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-4">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
