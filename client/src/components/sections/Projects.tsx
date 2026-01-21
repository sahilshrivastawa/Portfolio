import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Code2, Rocket, Zap } from "lucide-react";

import project1 from "@assets/generated_images/project_thumbnail_data_visualization.png";
import project2 from "@assets/generated_images/project_thumbnail_code_editor.png";
import project3 from "@assets/generated_images/project_thumbnail_mobile_app.png";

const projects = [
  {
    title: "Analytics Dashboard Pro",
    description: "A high-performance real-time data visualization platform processing millions of events per second with WebGL.",
    role: "Lead Frontend Developer",
    impact: "Reduced data latency by 60% using optimized WebGL buffers.",
    tags: ["React", "WebGL", "TypeScript", "Node.js"],
    image: project1,
    links: { demo: "#", github: "#" }
  },
  {
    title: "CodeSync Editor",
    description: "Cloud-based collaborative IDE featuring real-time syntax highlighting, multiple cursors, and AI completion.",
    role: "Full Stack Engineer",
    impact: "Implemented Operational Transformation for 99.9% sync accuracy.",
    tags: ["Vue.js", "WebSockets", "Go", "Docker"],
    image: project2,
    links: { demo: "#", github: "#" }
  },
  {
    title: "Nova Mobile App",
    description: "Cross-platform fitness tracking application with social features, gamification, and health device integration.",
    role: "Mobile App Architect",
    impact: "Scaled architecture to support 50k+ daily active users.",
    tags: ["React Native", "Firebase", "Redux", "GraphQL"],
    image: project3,
    links: { demo: "#", github: "#" }
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Project <span className="text-gradient">Experience</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Deep dives into specific technical challenges I've solved and the impact of my contributions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <Card className="bg-card border-white/5 overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 group-hover:-translate-y-2 h-full flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-widest text-primary">
                      {project.role}
                    </span>
                  </div>
                </div>
                
                <CardContent className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold font-heading group-hover:text-primary transition-colors">{project.title}</h3>
                    <div className="flex gap-2">
                      <a href={project.links.github} className="text-muted-foreground hover:text-white transition-colors">
                        <Github size={18} />
                      </a>
                      <a href={project.links.demo} className="text-muted-foreground hover:text-white transition-colors">
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="bg-white/5 rounded-lg p-3 mb-6 border border-white/5">
                    <div className="flex items-center gap-2 text-xs font-bold text-primary mb-1 uppercase tracking-tighter">
                      <Rocket size={12} /> Key Impact
                    </div>
                    <p className="text-xs text-muted-foreground italic leading-snug">
                      "{project.impact}"
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-muted-foreground border border-white/5 uppercase font-medium">
                        {tag}
                      </span>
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
