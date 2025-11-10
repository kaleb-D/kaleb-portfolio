import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Code, 
  Smartphone, 
  Database, 
  Globe, 
  Zap, 
  Shield, 
  Search, 
  Palette, 
  Cog 
} from "lucide-react"
import { useNavigate } from "react-router-dom";


  
const services = [
  {
    icon: Code,
    title: "Frontend Development",
    description: "Modern, responsive web applications built with React, Next.js, and TypeScript. Focus on performance, accessibility, and user experience.",
    features: ["React & Next.js", "TypeScript", "Responsive Design", "Performance Optimization"]
  },
  {
    icon: Database,
    title: "Backend Development",
    description: "Scalable server-side solutions with RESTful APIs, databases, and cloud integrations. Built for reliability and security.",
    features: ["Node.js ", "REST APIs", "Database Design", "Cloud Integration"]
  },
  {
    icon: Globe,
    title: "Full-Stack Applications",
    description: "End-to-end web applications from concept to deployment. Complete solutions that grow with your business needs.",
    features: ["Complete Solutions", "Database Integration", "Authentication", "Deployment"]
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Cross-platform mobile applications using React Native and Flutter. Native performance with shared codebase.",
    features: ["React Native",  "Cross-platform", "Native Performance"]
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Speed up your existing applications with code optimization, caching strategies, and performance monitoring.",
    features: ["Code Optimization", "Caching Strategies", "Performance Monitoring", "SEO Optimization"]
  },
  {
    icon: Shield,
    title: "Security & Authentication",
    description: "Implement robust security measures including authentication systems, data encryption, and secure API design.",
    features: ["User Authentication", "Data Encryption", "Secure APIs"]
  },
  {
    icon: Search,
    title: "SEO & Analytics",
    description: "Optimize your web presence with SEO best practices, analytics integration, and performance tracking.",
    features: ["SEO Optimization", "Analytics Setup", "Performance Tracking", "Search Rankings"]
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "User-centered design approach with modern interfaces, prototyping, and design system development.",
    features: ["User Research", "Prototyping", "Design Systems", "Accessibility"]
  },
  {
    icon: Cog,
    title: "API Integration",
    description: "Seamless integration with third-party services, payment gateways, and external APIs for enhanced functionality.",
    features: ["Third-party APIs", , "Data Synchronization"]
  }
]

export default function Services() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-up">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            My <span className="gradient-text">Services</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive web development services to bring your ideas to life.
            From concept to deployment, I provide end-to-end solutions tailored to your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card 
                key={service.title} 
                className="p-6 hover-glow animate-slide-up group transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                </div>

                <div className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full hover-glow">
                  Learn More
                </Button>
              </Card>
            )
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center animate-fade-up">
          <Card className="p-8 bg-gradient-hero text-white max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
            <p className="text-lg mb-6 opacity-90">
              Let's discuss how I can help bring your vision to life with modern web technologies.
            </p>
            <Button  onClick={() => navigate("/contact")} size="lg" variant="secondary" className="hover-glow">
              Get In Touch
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}