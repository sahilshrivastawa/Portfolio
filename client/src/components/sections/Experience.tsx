import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "TechNova Systems",
    role: "Senior Frontend Engineer",
    period: "2023 - Present",
    description: "Leading the frontend team in rebuilding the core product dashboard using Next.js and Tailwind. Improved load times by 40% and established a comprehensive design system."
  },
  {
    company: "Creative Pulse Studio",
    role: "Full Stack Developer",
    period: "2021 - 2023",
    description: "Developed custom web applications for enterprise clients. Managed end-to-end delivery from database schema design to frontend implementation and deployment."
  },
  {
    company: "StartUp Inc.",
    role: "Junior Web Developer",
    period: "2019 - 2021",
    description: "Collaborated with designers to implement responsive user interfaces. Optimized legacy code and integrated third-party APIs for payment processing."
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Work <span className="text-gradient">Experience</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My professional journey and the companies I've had the privilege to work with.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0 mb-12 last:mb-0 group"
            >
              {/* Timeline Line */}
              <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/10 group-last:bottom-auto group-last:h-full transform md:-translate-x-1/2"></div>
              
              {/* Timeline Dot */}
              <div className="absolute left-[-5px] md:left-1/2 top-0 w-3 h-3 rounded-full bg-primary transform md:-translate-x-1/2 mt-1.5 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>

              <div className={`md:flex items-start justify-between gap-10 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="hidden md:block w-1/2" />
                
                <div className="md:w-1/2">
                  <Card className="bg-card/50 backdrop-blur-sm border-white/5 hover:border-primary/30 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-2 text-primary text-sm font-medium">
                        <Briefcase size={14} />
                        {exp.period}
                      </div>
                      <h3 className="text-xl font-bold font-heading text-foreground">{exp.role}</h3>
                      <h4 className="text-lg text-muted-foreground mb-4">{exp.company}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {exp.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
