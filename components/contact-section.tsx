"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageCircle } from "lucide-react"
import Link from "next/link"

export function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [formState, setFormState] = useState({
    nombre: "",
    whatsapp: "",
    rubro: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    // Open WhatsApp with prefilled message
    const message = encodeURIComponent(
      `Hola! Soy ${formState.nombre} de ${formState.rubro}. Me interesa el diagnóstico gratuito para automatizar mi empresa.`
    )
    window.open(`https://wa.me/5493513544738?text=${message}`, "_blank")
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <section id="contacto" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="animate-on-scroll opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            ¿Listo para dejar de{" "}
            <span className="text-primary">perder tiempo?</span>
          </h2>
          <p className="animate-on-scroll opacity-0 text-muted-foreground text-lg" style={{ animationDelay: "0.1s" }}>
            Hablemos 15 minutos y te mostramos cómo puede funcionar para tu negocio.
          </p>
        </div>

        {/* Form Card */}
        <div
          className="animate-on-scroll opacity-0 bg-gradient-to-br from-card/70 to-card/40 backdrop-blur-sm border border-border rounded-3xl p-8 sm:p-12"
          style={{ animationDelay: "0.2s" }}
        >
          {isSubmitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                ¡Gracias por tu interés!
              </h3>
              <p className="text-muted-foreground">
                Te contactaremos pronto por WhatsApp.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="nombre"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Nombre
                  </label>
                  <Input
                    id="nombre"
                    type="text"
                    required
                    placeholder="Tu nombre"
                    value={formState.nombre}
                    onChange={(e) =>
                      setFormState({ ...formState, nombre: e.target.value })
                    }
                    className="bg-input border-border focus:border-primary focus:ring-primary rounded-xl"
                  />
                </div>
                <div>
                  <label
                    htmlFor="whatsapp"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    WhatsApp
                  </label>
                  <Input
                    id="whatsapp"
                    type="tel"
                    required
                    placeholder="+54 9 351 123-4567"
                    value={formState.whatsapp}
                    onChange={(e) =>
                      setFormState({ ...formState, whatsapp: e.target.value })
                    }
                    className="bg-input border-border focus:border-primary focus:ring-primary rounded-xl"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="rubro"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Rubro / Tipo de empresa
                </label>
                <Input
                  id="rubro"
                  type="text"
                  required
                  placeholder="Ej: Clínica dental, Inmobiliaria, Restaurante..."
                  value={formState.rubro}
                  onChange={(e) =>
                    setFormState({ ...formState, rubro: e.target.value })
                  }
                  className="bg-input border-border focus:border-primary focus:ring-primary rounded-xl"
                />
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-medium"
              >
                {isSubmitting ? "Enviando..." : "Quiero mi diagnóstico gratuito"}
              </Button>
            </form>
          )}

          {/* WhatsApp Alternative */}
          <div className="mt-8 pt-8 border-t border-border text-center">
            <p className="text-muted-foreground mb-4">
              O escribinos directo por WhatsApp
            </p>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-primary/50 text-primary hover:bg-primary/10"
            >
              <Link
                href="https://wa.me/5493513544738"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                +54 9 351 354-4738
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
