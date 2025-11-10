import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"
import project1 from "@/assets/project-1.jpg"
import project2 from "@/assets/project-2.jpg"
import project3 from "@/assets/project-3.jpg"
import project4 from "@/assets/project-4.png"
import project5 from "@/assets/project-5.png"
import project6 from "@/assets/project-6.png"

const projects = [
  {
    id: 1,
    title: "Analytics Dashboard",
    description: "A comprehensive analytics dashboard built with React and TypeScript, featuring real-time data visualization, user management, and responsive design.",
    image: project1,
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    features: ["Real-time Analytics", "User Authentication", "Data Visualization", "Responsive Design"],
    githubUrl: "https://github.com/example/analytics-dashboard",
    liveUrl: "https://analytics-demo.example.com",
    status: "Completed"
  },
  {
    id: 2,
    title: "NoteTaking web-App",
    description: "A lightweight full-stack note-taking app built with a modern React frontend and Node.js backend. Create, tag, search, and persist notes in real time — with user auth, browser-level offline support, and clean, keyboard-friendly UI for fast capture.",
    image: project5,
    technologies: ["Next.js", "Stripe", "Prisma", "MySQL", "Vercel"],
    features: ["Product Catalog", "Payment Processing", "Order Management", "Admin Dashboard"],
    githubUrl: "https://github.com/example/ecommerce-platform",
    liveUrl: "https://shop-demo.example.com",
    status: "Completed"
  },
  {
    id: 3,
    title: "Real-Time Chat App",
    description: "Modern chat application with real-time messaging, file sharing, emoji support, and dark/light theme. Supports both web and mobile platforms.",
    image: project3,
    technologies: ["React", "Socket.io", "Express", "MongoDB", "React Native"],
    features: ["Real-time Messaging", "File Sharing", "Theme Support", "Cross-platform"],
    githubUrl: "https://github.com/example/chat-app",
    liveUrl: "https://chat-demo.example.com",
    status: "In Progress"
  },
  {
    id: 4,
    title: "Task Management System",
    description: "UNi Mate — your all-in-one student task manager and campus life organizer.Plan assignments, track classes, set reminders, and manage every part of your student life from one clean, connected app. I've contributed as backend developer",
    image: project4, // Reusing image for demo
    technologies: ["Vue.js", "Python", "FastAPI", "PostgreSQL", "Docker"],
    features: ["Team Collaboration", "Project Tracking", "Time Management", "Analytics"],
    githubUrl: "https://github.com/example/task-manager",
    liveUrl: "https://tasks-demo.example.com",
    status: "Completed"
  },
  {
    id: 5,
    title: "Weather Forecast App",
    description: "Beautiful weather application with location-based forecasts, interactive maps, and weather alerts. Built with modern design principles.",
    image: project2, // Reusing image for demo
    technologies: ["React Native", "Weather API", "Maps SDK", "Redux", "Expo"],
    features: ["Location Services", "Weather Maps", "Push Notifications", "Offline Support"],
    githubUrl: "https://github.com/example/weather-app",
    liveUrl: "https://weather-demo.example.com",
    status: "Completed"
  },
  {
    id: 6,
    title: "Portfolio Website",
    description: "Modern, responsive portfolio website with dark/light theme, smooth animations, and SEO optimization. Built with performance in mind.",
    image: project6, // Reusing image for demo
    technologies: ["React", "Tailwind CSS", "Framer Motion", "Vite", "Netlify"],
    features: ["Responsive Design", "Theme Toggle", "Smooth Animations", "SEO Optimized"],
    githubUrl: "https://github.com/example/portfolio",
    liveUrl: "https://portfolio-demo.example.com",
    status: "Completed"
  }
]

const categories = ["All", "Web Apps", "Mobile Apps", "APIs", "Frontend"]

export default function Portfolio() {
  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-up">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            My <span className="gradient-text">Portfolio</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of my recent projects and technical expertise.
            Each project represents a unique challenge and innovative solution.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in">
          {categories.map((category) => (
            <Button
              key={category}
              variant="outline"
              className="hover-glow"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className="overflow-hidden hover-glow animate-slide-up group"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-2 right-2">
                  <Badge 
                    variant={project.status === "Completed" ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {project.status}
                  </Badge>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{project.technologies.length - 3}
                    </Badge>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-1 mb-6">
                  {project.features.slice(0, 2).map((feature) => (
                    <div key={feature} className="flex items-center text-xs">
                      <div className="w-1 h-1 bg-primary rounded-full mr-2" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="w-3 h-3 mr-1" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" className="flex-1" asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center animate-fade-up">
          <Button variant="outline" size="lg" className="hover-glow">
            Load More Projects
          </Button>
        </div>
      </div>
    </div>
  )
}