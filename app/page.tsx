import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { ServicesSection } from "@/components/services-section"
import { UseCasesSection } from "@/components/use-cases-section"
import { ChatDemoSection } from "@/components/chat-demo-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <ServicesSection />
      <UseCasesSection />
      <ChatDemoSection />
      <HowItWorksSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
