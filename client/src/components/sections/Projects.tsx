import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Rocket, Server, Brain, Shield, Cloud } from "lucide-react";

import project1 from "@assets/generated_images/project_thumbnail_data_visualization.png";
import project2 from "@assets/generated_images/secure_file_system.png";
import project3 from "@assets/generated_images/nova_assistant.png";
import project4 from "@assets/generated_images/mlops_pipeline.png";

const projects = [
  {
    title: "MyITS — Centralized Academic Platform",
    description: "Designed scalable REST APIs for multi-user workflows with role-based access. Deployed cloud-ready backend services following SDLC practices.",
    role: "Full Stack Developer",
    impact: "Collaborated on multi-user workflow architecture and cloud-ready service deployment.",
    tags: ["React", "Spring Boot", "MySQL", "MongoDB"],
    image: project1,
    links: { demo: "#", github: "#" },
    icon: <Server className="w-5 h-5" />
  },
  {
    title: "Secure File System",
    description: "Application for secure file upload with JWT-based authentication and role-based access control (RBAC). Built with ASP.NET Core REST APIs.",
    role: "Backend Lead",
    impact: "Ensured secure file management and robust authorization using JWT and SQL Server.",
    tags: ["C#", "ASP.NET Core", "SQL Server", "JWT"],
    image: project2,
    links: { demo: "#", github: "#" },
    icon: <Shield className="w-5 h-5" />
  },
  {
    title: "NOVA — Next-Gen Virtual Assistant",
    description: "Desktop voice assistant for real-time task automation and system monitoring using natural voice interaction and computer vision.",
    role: "Python Developer",
    impact: "Integrated OpenCV and Speech Recognition for smart command execution and system monitoring.",
    tags: ["Python", "OpenCV", "PyAudio", "SpeechRecognition"],
    image: project3,
    links: { demo: "#", github: "#" },
    icon: <Brain className="w-5 h-5" />
  },
  {
    title: "MLOps End-to-End Pipeline",
    description: "End-to-end ML pipeline covering data preprocessing, model training, tracking, deployment, and monitoring.",
    role: "ML Engineer",
    impact: "Implemented experiment tracking and monitoring using MLflow and Airflow.",
    tags: ["Python", "Scikit-Learn", "Docker", "FastAPI", "MLflow", "Airflow"],
    image: project4,
    links: { demo: "#", github: "#" },
    icon: <Cloud className="w-5 h-5" />
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-32 bg-secondary/10 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6">Project <span className="text-gradient">Experience</span></h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            Hands-on experience building full-stack applications, secure systems, and AI/ML pipelines.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-card/40 backdrop-blur-md border-white/5 hover:border-primary/30 transition-all duration-500 group overflow-hidden flex flex-col">
                <div className="relative aspect-video overflow-hidden">
                  <div className="absolute inset-0 bg-primary/20 group-hover:opacity-0 transition-opacity duration-500 z-10" />
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-3 left-3 z-20">
                    <div className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-wider text-primary shadow-xl">
                      {project.role}
                    </div>
                  </div>
                  <div className="absolute top-3 right-3 z-20 flex gap-2">
                    <a href={project.links.github} target="_blank" className="p-2 rounded-lg bg-background/80 hover:bg-primary text-foreground hover:text-white transition-all backdrop-blur-sm border border-white/5">
                      <Github size={16} />
                    </a>
                  </div>
                </div>
                
                <CardContent className="p-5 flex flex-col flex-grow">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      {project.icon}
                    </div>
                    <h3 className="text-lg font-bold group-hover:text-primary transition-colors line-clamp-1">{project.title}</h3>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-auto">
                    <div className="bg-primary/5 rounded-xl p-3 mb-4 border border-primary/10">
                      <p className="text-[10px] text-foreground font-medium line-clamp-2 italic">
                        "{project.impact}"
                      </p>
                    </div>
                    
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map(tag => (
                        <Badge key={tag} variant="outline" className="px-2 py-0 h-5 border-white/5 text-muted-foreground text-[9px] uppercase tracking-tighter font-semibold group-hover:border-primary/20 transition-colors">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
