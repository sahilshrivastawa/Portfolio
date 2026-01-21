import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Code, Database, Layout, Server, Smartphone, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: <Layout className="w-6 h-6 text-blue-400" />,
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion", "Vue.js", "Three.js", "Redux"]
  },
  {
    title: "Backend",
    icon: <Server className="w-6 h-6 text-violet-400" />,
    skills: ["Node.js", "Express", "Python", "Django", "PostgreSQL", "MongoDB", "GraphQL", "Redis"]
  },
  {
    title: "Tools & DevOps",
    icon: <Wrench className="w-6 h-6 text-emerald-400" />,
    skills: ["Git", "Docker", "AWS", "CI/CD", "Linux", "Nginx", "Jest", "Webpack"]
  },
  {
    title: "Mobile & Other",
    icon: <Smartphone className="w-6 h-6 text-pink-400" />,
    skills: ["React Native", "Flutter", "UI/UX Design", "Figma", "Agile", "WebSockets"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-background/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Technical <span className="text-gradient">Skills</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my expertise and the modern technologies I use to build scalable digital solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full bg-card/50 border-white/5 hover:border-primary/50 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-lg bg-white/5 ring-1 ring-white/10 group-hover:ring-primary/50 group-hover:bg-primary/5 transition-all duration-300">
                      {category.icon}
                    </div>
                    <h3 className="font-bold text-lg font-heading group-hover:text-primary transition-colors">{category.title}</h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge 
                        key={skill} 
                        variant="secondary" 
                        className="bg-white/5 hover:bg-primary/20 text-muted-foreground hover:text-primary transition-all duration-200 cursor-default border-white/5 hover:border-primary/30"
                      >
                        {skill}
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
