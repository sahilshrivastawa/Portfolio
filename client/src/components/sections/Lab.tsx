import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FlaskConical, Beaker, Zap, Play } from "lucide-react";
import labImg from "@assets/generated_images/interactive_lab_experiment_thumbnail.png";

const experiments = [
  {
    title: "Force-Directed Graph v2",
    description: "An interactive visualization exploring relationship densities using D3 physics and React.",
    tech: "D3.js • React",
    image: labImg
  },
  {
    title: "Neuro-Synth Audio",
    description: "A browser-based synthesizer mapped to mouse movement and neural frequency patterns.",
    tech: "Web Audio API • Canvas",
    image: labImg
  }
];

export function Lab() {
  return (
    <section id="lab" className="py-24 bg-secondary/5 border-y border-white/5 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 text-primary bg-primary/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <FlaskConical size={14} /> The Laboratory
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Creative <span className="text-gradient">Experiments</span></h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Where technical exploration meets creative expression. These are my unfinished thoughts and proofs of concept.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-8">
          {experiments.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Card className="bg-background/40 border-white/5 hover:border-primary/50 transition-all overflow-hidden">
                <div className="relative aspect-video overflow-hidden">
                  <img src={exp.image} alt={exp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm">
                    <Button size="sm" className="rounded-full bg-primary hover:bg-primary/90">
                      Launch Experiment <Play className="ml-2 w-4 h-4 fill-current" />
                    </Button>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold font-heading group-hover:text-primary transition-colors">{exp.title}</h3>
                    <div className="text-primary"><Beaker size={18} /></div>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2 leading-relaxed">{exp.description}</p>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest bg-white/5 inline-block px-2 py-1 rounded">
                    {exp.tech}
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
