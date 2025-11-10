import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Download } from "lucide-react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import developerPhoto from "@/assets/developer-photo.jpg"

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-hero opacity-10" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="animate-fade-up">
            {/* Profile Image */}
            <div className="mb-8">
              <img
                src={developerPhoto}
                alt="Developer Profile"
                className="w-32 h-32 rounded-full mx-auto object-cover shadow-glow border-4 border-primary/20"
              />
            </div>

            {/* Hero Text */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6">
              Hi, I'm{" "}
              <span className="gradient-text">Kaleb Dereje</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Fullstack Web Developer crafting beautiful, scalable web applications
              with modern technologies and clean code.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="hover-glow" asChild>
                <Link to="/portfolio">
                  View My Work
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              
              <Button onClick={()=>window.open("https://drive.google.com/file/d/1rTJQpkLvHVAQJvQnj-yZK4Aj8mToFixt/view?usp=drivesdk")} variant="outline" size="lg" className="hover-glow">
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 text-center hover-glow animate-fade-in">
              <div className="text-3xl font-bold text-primary mb-2">15+</div>
              <div className="text-muted-foreground">Projects Completed</div>
            </Card>
            
            <Card className="p-6 text-center hover-glow animate-fade-in">
              <div className="text-3xl font-bold text-primary mb-2">2+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </Card>
            
            <Card className="p-6 text-center hover-glow animate-fade-in">
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">Client Satisfaction</div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}