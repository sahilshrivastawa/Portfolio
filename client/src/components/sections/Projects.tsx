import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Rocket, Server, Brain, Shield, Cloud, LineChart } from "lucide-react";

import project1 from "@assets/generated_images/project_thumbnail_data_visualization.png";
import project2 from "@assets/generated_images/project_thumbnail_code_editor.png";
import project3 from "@assets/generated_images/project_thumbnail_mobile_app.png";
import infinezeImg from "@assets/generated_images/infineze_preview.png";
import tradingImg from "@assets/generated_images/trading_simulator_preview.png";

const projects = [
  {
    title: "INFINEZE — Client Website (Freelance)",
    description: "Developed a professional, mobile-first business website focused on performance and brand presence. Delivered interactive UI components and SEO optimization.",
    role: "Freelance Developer",
    impact: "Achieved 100% mobile responsiveness and significantly improved brand visibility through SEO optimization.",
    tags: ["React.js", "Tailwind CSS"],
    image: infinezeImg,
    links: { demo: "#", github: "#" },
    icon: <Rocket className="w-5 h-5" />
  },
  {
    title: "MyITS — Centralized Academic Platform",
    description: "A cloud-based academic management system for 500+ users with secure login and multi-role access. Designed responsive dashboards and integrated REST APIs.",
    role: "Full Stack Developer",
    impact: "Designed and integrated REST APIs for real-time academic operations and secure grade tracking.",
    tags: ["React (Vite)", "Spring Boot", "MySQL", "MongoDB"],
    image: project1,
    links: { demo: "#", github: "#" },
    icon: <Server className="w-5 h-5" />
  },
  {
    title: "ScanPayEat — QR-based Ordering System",
    description: "Offline-first food ordering app enabling QR-based menu access and digital payments. Optimized for low-network areas using PWA caching.",
    role: "Full Stack Developer",
    impact: "Implemented PWA caching for offline menu access and real-time order tracking.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
    image: project3,
    links: { demo: "#", github: "#" },
    icon: <ExternalLink className="w-5 h-5" />
  },
  {
    title: "ML Based Trading Simulator",
    description: "Built a stock market trading simulator using machine learning for price prediction and trend analysis. Integrated real-time data visualization.",
    role: "ML Engineer",
    impact: "Implemented price prediction models and real-time data visualization for informed trading decisions.",
    tags: ["Python", "Scikit-Learn", "Pandas", "Matplotlib"],
    image: tradingImg,
    links: { demo: "#", github: "#" },
    icon: <LineChart className="w-5 h-5" />
  },
  {
    title: "NOVA — Next-Gen Virtual Assistant",
    description: "Desktop voice assistant for real-time task automation and system monitoring using natural voice interaction and computer vision.",
    role: "Python Developer",
    impact: "Integrated natural voice interaction and computer vision for smart command execution.",
    tags: ["Python", "OpenCV", "PyAudio", "SpeechRecognition"],
    image: project2,
    links: { demo: "#", github: "#" },
    icon: <Brain className="w-5 h-5" />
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

        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border-white/5 overflow-hidden group hover:border-primary/40 transition-all duration-700">
                <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className="lg:w-1/2 relative h-[300px] lg:h-auto overflow-hidden">
                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute top-8 left-8 z-20">
                      <div className="px-6 py-2 rounded-full bg-black/80 backdrop-blur-xl border border-white/10 text-xs font-bold uppercase tracking-[0.2em] text-primary shadow-2xl">
                        {project.role}
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center">
                    <div className="flex justify-between items-center mb-8">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-primary/10 text-primary">
                          {project.icon}
                        </div>
                        <h3 className="text-3xl lg:text-4xl font-bold font-heading group-hover:text-primary transition-colors tracking-tight leading-tight">
                          {project.title}
                        </h3>
                      </div>
                      <div className="flex gap-4">
                        <a href={project.links.github} className="p-2 text-muted-foreground hover:text-white transition-colors bg-white/5 rounded-lg border border-white/5">
                          <Github size={20} />
                        </a>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-2xl p-8 mb-10 border border-primary/20 relative overflow-hidden group/impact">
                      <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Rocket size={60} className="text-primary group-hover/impact:scale-110 transition-transform duration-500" />
                      </div>
                      <div className="flex items-center gap-3 text-sm font-bold text-primary mb-3 uppercase tracking-widest relative z-10">
                        <Rocket size={16} /> Key Achievement
                      </div>
                      <p className="text-lg text-foreground font-medium leading-relaxed relative z-10">
                        {project.impact}
                      </p>
                    </div>
                    
                    <div className="flex flex-wrap gap-3">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="px-4 py-1.5 rounded-full border-white/10 text-muted-foreground text-xs uppercase tracking-wider font-semibold group-hover:border-primary/30 transition-colors">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
