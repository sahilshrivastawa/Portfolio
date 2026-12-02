import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Rocket, Bot, LineChart, GraduationCap, Mic } from "lucide-react";

import project1 from "@assets/generated_images/project_thumbnail_data_visualization.png";
import project2 from "@assets/generated_images/project_thumbnail_code_editor.png";
import project3 from "@assets/generated_images/project_thumbnail_mobile_app.png";

const projects = [
  {
    title: "AI-Powered ERP Test Automation Platform",
    description: "An AI-powered platform that automates repetitive ERP testing workflows using Python and Playwright with TypeScript, built on a reusable, configuration-driven test execution engine that manages test cases, JSON datasets and page locators across multiple ERP modules.",
    role: "In Progress",
    impact: "Integrating AI for automated test-case generation, test-data generation, locator suggestions and failure analysis.",
    tags: ["Python", "TypeScript", "Playwright", "JSON", "PostgreSQL", "FastAPI"],
    image: project2,
    icon: <Bot className="w-5 h-5" />
  },
  {
    title: "AI-Based Demand Forecasting & Smart Inventory Management",
    description: "A machine learning application that forecasts product demand from historical sales data and identifies inventory trends, with data cleaning, preprocessing and exploratory analysis in Pandas and NumPy.",
    role: "In Progress",
    impact: "Predictive models that flag potential stock shortages and excess inventory for sales prediction and stock optimisation.",
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "SQL"],
    image: project1,
    icon: <LineChart className="w-5 h-5" />
  },
  {
    title: "MyITS — Centralized Academic Platform",
    description: "A cloud-based academic management system with secure login and multi-role access. Designed responsive dashboards and integrated REST APIs for real-time academic operations.",
    role: "Full Stack",
    impact: "Serves 500+ users with role-based access, attendance & grade tracking and a cloud-hosted backend.",
    tags: ["React (Vite)", "Spring Boot", "MySQL", "REST APIs"],
    image: project3,
    icon: <GraduationCap className="w-5 h-5" />
  },
  {
    title: "NOVA — Next-Gen Virtual Assistant",
    description: "A desktop voice assistant for real-time task automation and system monitoring, combining natural voice interaction with computer vision for smart command execution.",
    role: "Python",
    impact: "Voice control, face detection and automated system monitoring.",
    tags: ["Python", "OpenCV", "PyAudio", "pyttsx3", "SpeechRecognition"],
    image: undefined,
    icon: <Mic className="w-5 h-5" />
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
          <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6">Featured <span className="text-gradient">Projects</span></h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            Projects in test automation, machine learning and full-stack development.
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
                    <a href="https://github.com/sahilshrivastawa" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="p-1.5 text-muted-foreground hover:text-white transition-colors bg-white/5 rounded-lg border border-white/5 flex-shrink-0">
                      <Github size={16} />
                    </a>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  <div className="bg-gradient-to-br from-primary/5 to-transparent rounded-xl p-4 mb-6 border border-primary/10 relative overflow-hidden">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-primary mb-2 uppercase tracking-widest">
                      <Rocket size={12} /> Key Features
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
