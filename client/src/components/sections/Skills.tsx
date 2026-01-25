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
    skills: ["HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "React.js", "Next.js", "JavaScript (ES6+)"]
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

        <div className="grid md:grid-cols-2 gap-10 xl:gap-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full bg-card/30 backdrop-blur-xl border-white/5 hover:border-primary/40 transition-all duration-700 group relative overflow-hidden shadow-2xl hover:shadow-primary/10 hover:-translate-y-3">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <CardContent className="p-12 relative z-10">
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-10">
                    <div className="p-6 rounded-3xl bg-white/5 ring-1 ring-white/10 group-hover:ring-primary/40 group-hover:bg-primary/10 transition-all duration-700 shadow-2xl">
                      {category.icon}
                    </div>
                    <div className="text-center md:text-left">
                      <h3 className="font-bold text-3xl font-heading group-hover:text-primary transition-colors tracking-tight mb-3">
                        {category.title}
                      </h3>
                      <p className="text-muted-foreground text-sm max-w-xs">
                        Expertise in {category.title.toLowerCase()} for building modern software systems.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-4">
                    {category.skills.map((skill) => (
                      <Badge 
                        key={skill} 
                        variant="secondary" 
                        className="bg-white/5 hover:bg-primary/20 text-muted-foreground hover:text-primary transition-all duration-300 cursor-default border border-white/5 hover:border-primary/40 px-5 py-2 text-sm font-medium rounded-full"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
