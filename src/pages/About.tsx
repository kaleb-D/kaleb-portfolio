import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, Globe, Palette, Server, Smartphone } from "lucide-react"

const skills = [
  { category: "Frontend", icon: Globe, skills: ["React",   "Tailwind CSS"] },
  { category: "Backend", icon: Server, skills: ["Node.js",  "Express", "FastAPI"] },
  { category: "Database", icon: Database, skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Supabase", "Firebase"] },
  { category: "Tools", icon: Code, skills: ["Git", "Docker", "AWS", "Vercel", "Figma", "VS Code"] },
  { category: "Mobile", icon: Smartphone, skills: ["React Native",  "Expo"] },
  { category: "Design", icon: Palette, skills: ["UI/UX", "Figma", "Adobe XD", "Photoshop", "Responsive Design"] },
]

const services = [
  {
    title: "Frontend Development",
    description: "Building responsive, interactive user interfaces with modern frameworks and best practices.",
  },
  {
    title: "Backend Development",
    description: "Creating robust APIs, databases, and server-side logic for scalable web applications.",
  },
  {
    title: "Full-Stack Solutions",
    description: "End-to-end web application development from concept to deployment.",
  },
]

export default function About() {
  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-up">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate fullstack developer with expertise in modern web technologies
            and a love for creating exceptional digital experiences.
          </p>
        </div>

        {/* Bio Section */}
        <div className="mb-16 animate-slide-up">
          <Card className="p-8 hover-glow">
            <h2 className="text-2xl font-semibold mb-4">My Story</h2>
            <div className="text-muted-foreground leading-relaxed space-y-4">
              <p>
                With over 3 years of experience in web development, I specialize in creating
                scalable, user-friendly applications that solve real-world problems. My journey
                began with a curiosity about how websites work, which evolved into a passion
                for building comprehensive digital solutions.
              </p>
              <p>
                I believe in writing clean, maintainable code and staying up-to-date with the
                latest technologies and best practices. Whether it's crafting pixel-perfect
                interfaces or architecting robust backend systems, I approach every project
                with attention to detail and a commitment to excellence.
              </p>
              <p>
                When I'm not coding, you can find me contributing to open-source projects,
                learning new technologies, or sharing knowledge with the developer community.
              </p>
            </div>
          </Card>
        </div>

        {/* Skills Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skillGroup, index) => {
              const Icon = skillGroup.icon
              return (
                <Card key={skillGroup.category} className="p-6 hover-glow animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex items-center mb-4">
                    <Icon className="h-6 w-6 text-primary mr-2" />
                    <h3 className="text-lg font-semibold">{skillGroup.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              )
            })}
          </div>
        </div>

        {/* What I Can Do */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            What I Can <span className="gradient-text">Do</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={service.title} className="p-6 hover-glow animate-slide-up" style={{ animationDelay: `${index * 200}ms` }}>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}