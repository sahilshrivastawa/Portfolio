import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Code2, Sparkles, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Software Development & QA Automation",
    icon: <ShieldCheck className="w-7 h-7" />,
    accent: "text-blue-400 bg-blue-500/10 ring-blue-500/20",
    description:
      "Enterprise application development and end-to-end test automation, so releases ship with fewer defects and less manual effort.",
    points: [
      "ERP and database-driven application development",
      "SQL / PL-SQL logic and Oracle APEX forms, reports and grids",
      "Automated test suites with Playwright (Python & TypeScript)",
      "Functional, regression, smoke and sanity testing",
    ],
    tags: ["Oracle", "PL/SQL", "Oracle APEX", "Playwright", "FireFlink"],
  },
  {
    title: "Python & Web Development",
    icon: <Code2 className="w-7 h-7" />,
    accent: "text-cyan-400 bg-cyan-500/10 ring-cyan-500/20",
    description:
      "Full-stack web applications and Python back ends, from REST APIs and authentication to responsive front ends.",
    points: [
      "Python scripts, tools and back-end services",
      "REST APIs with FastAPI, Spring Boot or Node.js",
      "Responsive React and Tailwind CSS interfaces",
      "Secure login and role-based access (JWT / OAuth)",
    ],
    tags: ["Python", "FastAPI", "React", "Spring Boot", "MySQL"],
  },
  {
    title: "AI & Automation Solutions",
    icon: <Sparkles className="w-7 h-7" />,
    accent: "text-violet-400 bg-violet-500/10 ring-violet-500/20",
    description:
      "Practical AI and workflow automation that turns repetitive tasks and raw data into time savings and insight.",
    points: [
      "AI-assisted test generation and failure analysis",
      "Workflow and process automation with Python",
      "Machine learning models for forecasting and prediction",
      "Data cleaning, analysis and visualisation",
    ],
    tags: ["Machine Learning", "Pandas", "Scikit-learn", "NLP", "OpenCV"],
  },
];

export function Services() {
  return (
    <section id="services" className="py-32 relative overflow-hidden bg-secondary/10">
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-[150px] -z-10" />
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6">
            Services I <span className="text-gradient">Provide</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            How I can help your team build, test and automate software.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full bg-card/40 backdrop-blur-xl border-white/5 hover:border-primary/40 hover:-translate-y-2 transition-all duration-500 group">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className={`p-4 w-fit rounded-2xl ring-1 mb-6 ${service.accent}`}>
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold font-heading mb-3 group-hover:text-primary transition-colors leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {service.points.map((p) => (
                      <li key={p} className="flex gap-2 text-sm text-foreground/90">
                        <ArrowRight className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((t) => (
                      <Badge key={t} variant="outline" className="border-white/10 text-muted-foreground rounded-full px-3 py-1 text-[11px]">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full px-8 py-3 bg-primary hover:bg-primary/90 text-white font-medium shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all hover:scale-105"
          >
            Discuss a project <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
