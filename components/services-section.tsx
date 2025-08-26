import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bot, Code2, Smartphone, Database, Brain, Zap } from "lucide-react"

const services = [
  {
    icon: Code2,
    title: "Desarrollo de Software",
    description: "Aplicaciones web y móviles personalizadas con las últimas tecnologías.",
    features: ["React & Next.js", "Node.js & Python", "Bases de datos", "APIs REST"],
  },
  {
    icon: Bot,
    title: "Bots con Inteligencia Artificial",
    description: "Chatbots inteligentes que automatizan y mejoran la experiencia del cliente.",
    features: ["ChatGPT Integration", "WhatsApp Bots", "Telegram Bots", "Procesamiento NLP"],
  },
  {
    icon: Smartphone,
    title: "Aplicaciones Móviles",
    description: "Apps nativas e híbridas para iOS y Android con diseño moderno.",
    features: ["React Native", "Flutter", "UI/UX Design", "App Store Deploy"],
  },
  {
    icon: Database,
    title: "Sistemas Empresariales",
    description: "ERP, CRM y sistemas de gestión adaptados a tu empresa.",
    features: ["Gestión de inventario", "CRM personalizado", "Reportes avanzados", "Integración APIs"],
  },
  {
    icon: Brain,
    title: "Machine Learning",
    description: "Modelos de IA para análisis predictivo y automatización inteligente.",
    features: ["Análisis de datos", "Modelos predictivos", "Computer Vision", "Automatización"],
  },
  {
    icon: Zap,
    title: "Automatización",
    description: "Procesos automatizados que optimizan la eficiencia de tu negocio.",
    features: ["RPA", "Workflows", "Integración sistemas", "Notificaciones auto"],
  },
]

export default function ServicesSection() {
  return (
    <section id="servicios" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Nuestros Servicios
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Ofrecemos soluciones tecnológicas completas para impulsar tu negocio hacia el futuro
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-border/50 hover:border-primary/50 bg-card/50 backdrop-blur-sm h-full"
            >
              <CardHeader className="pb-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                </div>
                <CardTitle className="text-lg sm:text-xl font-bold leading-tight">{service.title}</CardTitle>
                <CardDescription className="text-sm sm:text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-xs sm:text-sm text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-secondary mr-3 flex-shrink-0" />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
