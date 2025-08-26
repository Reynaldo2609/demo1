"use client"

import { Eye, Target, Heart, Users, Lightbulb, Shield } from "lucide-react"

export default function AboutSection() {
  return (
    <section id="nosotros" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Nosotros
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Conoce nuestra filosofía y los valores que nos impulsan a crear soluciones tecnológicas excepcionales
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Misión */}
          <div className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 hover:border-primary/40 transition-all duration-300 group">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Target className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-primary">Misión</h3>
            <p className="text-muted-foreground leading-relaxed">
              Transformar ideas en soluciones tecnológicas innovadoras que impulsen el crecimiento de nuestros clientes,
              utilizando las últimas tecnologías en desarrollo de software y inteligencia artificial para crear
              experiencias digitales excepcionales.
            </p>
          </div>

          {/* Visión */}
          <div className="bg-card/50 backdrop-blur-sm border border-secondary/20 rounded-2xl p-8 hover:border-secondary/40 transition-all duration-300 group">
            <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Eye className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-secondary">Visión</h3>
            <p className="text-muted-foreground leading-relaxed">
              Ser la empresa líder en desarrollo de software y bots con IA en la región, reconocida por nuestra
              innovación, calidad y compromiso con la transformación digital de las empresas hacia un futuro más
              inteligente y automatizado.
            </p>
          </div>

          {/* Valores */}
          <div className="bg-card/50 backdrop-blur-sm border border-accent/20 rounded-2xl p-8 hover:border-accent/40 transition-all duration-300 group">
            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Heart className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-accent">Valores</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Lightbulb className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Innovación constante</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="w-4 h-4 text-secondary" />
                <span className="text-sm text-muted-foreground">Calidad y confiabilidad</span>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="w-4 h-4 text-accent" />
                <span className="text-sm text-muted-foreground">Trabajo en equipo</span>
              </div>
            </div>
          </div>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold text-primary">50+</div>
            <div className="text-sm text-muted-foreground">Proyectos Completados</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold text-secondary">30+</div>
            <div className="text-sm text-muted-foreground">Clientes Satisfechos</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold text-accent">5+</div>
            <div className="text-sm text-muted-foreground">Años de Experiencia</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold text-primary">24/7</div>
            <div className="text-sm text-muted-foreground">Soporte Técnico</div>
          </div>
        </div>
      </div>
    </section>
  )
}
