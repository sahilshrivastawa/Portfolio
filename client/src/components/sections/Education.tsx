import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Award } from "lucide-react";

const certifications = [
  { issuer: "Infosys Springboard", title: "Data Structures & Algorithms with Python" },
  { issuer: "Amazon", title: "AWS Academy Cloud Foundations" },
];

export function Education() {
  return (
    <section id="education" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6">
            Education & <span className="text-gradient">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="h-full bg-card/40 backdrop-blur-xl border-white/5 hover:border-primary/30 transition-colors">
              <CardContent className="p-8">
                <div className="p-3 w-fit rounded-xl bg-primary/10 text-primary mb-6">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <p className="text-sm text-primary font-medium mb-2">Sep 2022 – June 2026</p>
                <h3 className="text-2xl font-bold font-heading mb-1">B.Tech, Computer Science & Engineering</h3>
                <p className="text-muted-foreground">ITS Engineering College</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="h-full bg-card/40 backdrop-blur-xl border-white/5 hover:border-primary/30 transition-colors">
              <CardContent className="p-8">
                <div className="p-3 w-fit rounded-xl bg-violet-500/10 text-violet-400 mb-6">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold font-heading mb-6">Certifications</h3>
                <ul className="space-y-5">
                  {certifications.map((c) => (
                    <li key={c.title} className="border-l-2 border-primary/40 pl-4">
                      <p className="font-semibold text-foreground">{c.title}</p>
                      <p className="text-sm text-muted-foreground">{c.issuer}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
