import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, MapPin, CheckCircle2 } from "lucide-react";

const experiences = [
  {
    company: "Eastern Software Solutions",
    role: "Software Engineer",
    period: "Feb 2026 – Present",
    location: "Noida, India",
    summary:
      "Working on enterprise ERP applications for international clients, spanning database development, Oracle APEX application functionality and test automation.",
    highlights: [
      "Worked on enterprise ERP applications across HR, Fixed Asset, POS, Sales and Purchase modules.",
      "Developed and validated SQL/PL-SQL database logic for application workflows and data validation.",
      "Built Oracle APEX forms, reports, interactive grids and database-driven application functionality.",
      "Automated application workflows using Python and Playwright with TypeScript, developing and maintaining automated test scenarios.",
      "Contributed to 9+ enterprise software projects for international clients across multiple countries, covering diverse business workflows and requirements.",
      "Gained cross-project experience in ERP systems, Oracle database development, application functionality and automation testing.",
    ],
    stack: ["Oracle Database", "SQL", "PL/SQL", "Oracle APEX", "Python", "Playwright", "TypeScript", "ERP"],
  },
];

const modules = ["HR", "Fixed Asset", "POS", "Sales", "Purchase"];

export function Experience() {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] -z-10" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional experience building and testing enterprise software in production.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border-white/5 hover:border-primary/30 transition-colors overflow-hidden">
                <CardContent className="p-8 md:p-12">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
                    <div className="flex items-start gap-5">
                      <div className="p-4 rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
                        <Briefcase className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold font-heading text-foreground">{exp.role}</h3>
                        <p className="text-lg text-primary font-medium">{exp.company}</p>
                        <p className="flex items-center gap-1.5 text-sm text-muted-foreground mt-1">
                          <MapPin size={14} /> {exp.location}
                        </p>
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium whitespace-nowrap">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                      </span>
                      {exp.period}
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed mb-8">{exp.summary}</p>

                  <ul className="grid md:grid-cols-2 gap-x-8 gap-y-4 mb-10">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-foreground/90 leading-relaxed">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="grid md:grid-cols-2 gap-8 pt-8 border-t border-white/5">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-3">ERP Modules</p>
                      <div className="flex flex-wrap gap-2">
                        {modules.map((m) => (
                          <Badge key={m} variant="secondary" className="bg-white/5 border border-white/5 text-muted-foreground rounded-full px-3 py-1">
                            {m}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-3">Tech Used</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.stack.map((t) => (
                          <Badge key={t} variant="outline" className="border-white/10 text-muted-foreground rounded-full px-3 py-1">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </div>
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
