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
    <section id="skills" className="py-24 relative bg-background/50 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-[120px] -z-10" />
      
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

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full bg-card/40 backdrop-blur-sm border-white/5 hover:border-primary/50 transition-all duration-500 group relative overflow-hidden shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
                {/* Subtle internal gradient glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <CardContent className="p-8 relative z-10">
                  <div className="flex flex-col items-center text-center mb-8">
                    <div className="p-4 rounded-2xl bg-white/5 ring-1 ring-white/10 group-hover:ring-primary/50 group-hover:bg-primary/10 transition-all duration-500 mb-4 shadow-inner">
                      {category.icon}
                    </div>
                    <h3 className="font-bold text-xl font-heading group-hover:text-primary transition-colors tracking-tight">
                      {category.title}
                    </h3>
                  </div>
                  
                  <div className="flex flex-wrap justify-center gap-2.5">
                    {category.skills.map((skill) => (
                      <Badge 
                        key={skill} 
                        variant="secondary" 
                        className="bg-white/5 hover:bg-primary/20 text-muted-foreground hover:text-primary transition-all duration-300 cursor-default border border-white/5 hover:border-primary/40 px-3 py-1 text-xs font-medium"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                
                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
