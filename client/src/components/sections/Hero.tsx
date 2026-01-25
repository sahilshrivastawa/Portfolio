import { motion } from "framer-motion";
import { ArrowDown, Code2, Terminal, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/dark_abstract_technical_wireframe_background.png";
import avatar from "@assets/generated_images/modern_developer_avatar_placeholder.png";

export function Hero() {
  return (
    <section 
      id="about" 
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Software Developer • AI/ML Enthusiast
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-heading leading-tight mb-6">
              I am <span className="text-gradient">Sahil Kumar</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Software Developer with experience in AI/ML, Data Science, and Full-Stack development. Building scalable applications and AI-powered solutions.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="rounded-full text-base px-8 bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all hover:scale-105"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Projects
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-full text-base px-8 border-white/10 hover:bg-white/5 hover:text-white"
                asChild
              >
                <a href="/resume.pdf" download="Sahil_Kumar_Resume.pdf">
                  Download Resume
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="relative w-[500px] h-[500px] mx-auto">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
              <img 
                src={avatar} 
                alt="Sahil Kumar" 
                className="relative z-10 w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              />
              
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 right-0 p-4 glass-card rounded-2xl flex items-center gap-3"
              >
                <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                  <Code2 size={24} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Backend</p>
                  <p className="font-bold text-sm">Spring Boot / .NET</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 left-0 p-4 glass-card rounded-2xl flex items-center gap-3"
              >
                <div className="p-2 bg-violet-500/20 rounded-lg text-violet-400">
                  <Cpu size={24} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">AI / ML</p>
                  <p className="font-bold text-sm">PyTorch / MLOps</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground">
        <ArrowDown size={24} />
      </div>
    </section>
  );
}
