import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

import project1 from "@assets/generated_images/project_thumbnail_data_visualization.png";
import project2 from "@assets/generated_images/project_thumbnail_code_editor.png";
import project3 from "@assets/generated_images/project_thumbnail_mobile_app.png";

const projects = [
  {
    title: "Analytics Dashboard Pro",
    description: "A high-performance real-time data visualization platform processing millions of events per second with WebGL.",
    tags: ["React", "WebGL", "TypeScript", "Node.js"],
    image: project1,
    links: { demo: "#", github: "#" }
  },
  {
    title: "CodeSync Editor",
    description: "Cloud-based collaborative IDE featuring real-time syntax highlighting, multiple cursors, and AI completion.",
    tags: ["Vue.js", "WebSockets", "Go", "Docker"],
    image: project2,
    links: { demo: "#", github: "#" }
  },
  {
    title: "Nova Mobile App",
    description: "Cross-platform fitness tracking application with social features, gamification, and health device integration.",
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
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4"
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Featured <span className="text-gradient">Projects</span></h2>
            <p className="text-muted-foreground max-w-xl">
              A selection of projects that showcase my passion for building complex and scalable web applications.
            </p>
          </div>
          <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10">
            View All Projects
          </Button>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                  
                  <p className="text-muted-foreground mb-6 line-clamp-3 text-sm flex-grow">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 py-1 rounded-md bg-white/5 text-muted-foreground border border-white/5">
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
