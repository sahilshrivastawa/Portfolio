import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Code, Database, Layout, Server, Brain, Cloud, Terminal } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: <Terminal className="w-8 h-8 text-blue-400" />,
    skills: ["Java", "C#", "Python", "PHP", "SQL", "C++"]
  },
  {
    title: "Backend",
    icon: <Server className="w-8 h-8 text-violet-400" />,
    skills: ["Spring Boot", "ASP.NET Core", "Node.js", "RESTful APIs", "JWT", "OAuth"]
  },
  {
    title: "Frontend",
    icon: <Layout className="w-8 h-8 text-cyan-400" />,
    skills: ["HTML", "Bootstrap", "Tailwind CSS", "React.js", "JavaScript (ES6+)"]
  },
  {
    title: "Databases",
    icon: <Database className="w-8 h-8 text-amber-400" />,
    skills: ["MySQL", "MongoDB", "Firebase Realtime Database", "SQL Server"]
  },
  {
    title: "AI / ML",
    icon: <Brain className="w-8 h-8 text-pink-400" />,
    skills: ["MLOps", "NumPy", "Pandas", "Scikit-Learn", "PyTorch", "TensorFlow", "Transformers", "LLM Fundamentals"]
  },
  {
    title: "Tools & Platforms",
    icon: <Cloud className="w-8 h-8 text-emerald-400" />,
    skills: ["AWS", "Docker", "Firebase", "Git", "GitHub Actions", "Swagger", "Postman"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-32 relative bg-background/50 overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-[150px] -z-10" />
      
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6">Technical <span className="text-gradient">Skills</span></h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            Proficient in full-stack development, AI/ML pipelines, and scalable backend architectures.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="h-full bg-card/30 backdrop-blur-xl border-white/5 hover:border-primary/40 transition-all duration-500 group relative overflow-hidden shadow-xl hover:shadow-primary/5 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 rounded-2xl bg-white/5 ring-1 ring-white/10 group-hover:ring-primary/40 group-hover:bg-primary/10 transition-all duration-500">
                      {category.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-xl font-heading group-hover:text-primary transition-colors tracking-tight">
                        {category.title}
                      </h3>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                        Expertise
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge 
                        key={skill} 
                        variant="secondary" 
                        className="bg-white/5 hover:bg-primary/20 text-muted-foreground hover:text-primary transition-all duration-300 cursor-default border border-white/5 hover:border-primary/30 px-3 py-0.5 text-[10px] font-medium rounded-full"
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
