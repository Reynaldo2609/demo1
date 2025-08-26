"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Bot, Code } from 'lucide-react'

export default function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />

      {/* Floating elements */}
      <div className="absolute top-20 left-10 animate-float">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
          <Code className="w-8 h-8 text-primary" />
        </div>
      </div>

      <div className="absolute top-40 right-20 animate-float" style={{ animationDelay: "2s" }}>
        <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
          <Bot className="w-6 h-6 text-secondary" />
        </div>
      </div>

      <div className="absolute bottom-40 left-20 animate-float" style={{ animationDelay: "4s" }}>
        <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center">
          <Sparkles className="w-10 h-10 text-accent" />
        </div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="font-bold text-4xl sm:text-5xl md:text-7xl mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-gradient">
          INNOVA
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-4 font-medium">
          Desarrollo de Software & Bots con IA
        </p>

        <p className="text-base sm:text-lg md:text-xl text-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
          Transformamos ideas en soluciones tecnológicas innovadoras. Especialistas en desarrollo de software
          personalizado y bots inteligentes que revolucionan tu negocio.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="animate-pulse-glow text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 group w-full sm:w-auto"
            onClick={() =>
              window.open(
                "https://wa.me/51924897901?text=Hola, me interesa conocer más sobre sus servicios de desarrollo de software y bots con IA",
                "_blank",
              )
            }
          >
            Comenzar Proyecto
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 border-primary/50 hover:bg-primary/10 bg-transparent w-full sm:w-auto"
            onClick={() => {
              const element = document.getElementById("servicios")
              if (element) {
                element.scrollIntoView({ behavior: "smooth" })
              }
            }}
          >
            Ver Servicios
          </Button>
        </div>
      </div>
    </section>
  )
}
