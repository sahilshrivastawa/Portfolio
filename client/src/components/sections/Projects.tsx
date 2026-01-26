import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Rocket, Server, Brain, Shield, Cloud } from "lucide-react";

import project1 from "@assets/generated_images/project_thumbnail_data_visualization.png";
import project2 from "@assets/generated_images/project_thumbnail_code_editor.png";
import project3 from "@assets/generated_images/project_thumbnail_mobile_app.png";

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
    image: undefined,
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border-white/5 overflow-hidden group hover:border-primary/40 transition-all duration-700 h-full flex flex-col">
                {project.image && (
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute top-4 left-4 z-20">
                      <div className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-widest text-primary shadow-xl">
                        {project.role}
                      </div>
                    </div>
                  </div>
                )}
                
                <CardContent className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        {project.icon}
                      </div>
                      <h3 className="text-xl font-bold font-heading group-hover:text-primary transition-colors tracking-tight leading-tight">
                        {project.title}
                      </h3>
                    </div>
                    <a href={project.links.github} className="p-1.5 text-muted-foreground hover:text-white transition-colors bg-white/5 rounded-lg border border-white/5 flex-shrink-0">
                      <Github size={16} />
                    </a>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  <div className="bg-gradient-to-br from-primary/5 to-transparent rounded-xl p-4 mb-6 border border-primary/10 relative overflow-hidden">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-primary mb-2 uppercase tracking-widest">
                      <Rocket size={12} /> Achievement
                    </div>
                    <p className="text-xs text-foreground font-medium leading-relaxed">
                      {project.impact}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="px-3 py-1 rounded-full border-white/5 text-muted-foreground text-[10px] uppercase tracking-wider font-semibold group-hover:border-primary/20 transition-colors">
                        {tag}
                      </Badge>
                    ))}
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
