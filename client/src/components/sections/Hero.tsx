import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin, Briefcase, GraduationCap, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "9+", label: "Enterprise projects" },
  { value: "5", label: "ERP modules" },
  { value: "Intl.", label: "Client base" },
];

const focus = ["Oracle SQL / PL-SQL", "Oracle APEX", "Python", "Playwright", "TypeScript", "ERP Systems"];

export function Hero() {
  return (
    <section id="about" className="relative min-h-screen flex items-center pt-28 pb-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-xs font-medium text-muted-foreground mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Software Engineer · Eastern Software Solutions
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold font-heading leading-[1.05] mb-6 text-foreground">
              Sahil Kumar
            </h1>
            <p className="text-xl md:text-2xl font-heading font-semibold text-foreground/80 mb-6 max-w-xl leading-snug">
              Building and testing <span className="text-primary">enterprise ERP software</span> with Oracle, Python and Playwright.
            </p>
            <p className="text-base md:text-lg text-muted-foreground mb-10 max-w-xl leading-relaxed">
              I develop SQL/PL-SQL logic and Oracle APEX applications across HR, Fixed Asset, POS, Sales and Purchase modules,
              and automate their testing, for international clients. I'm especially interested in AI and data-driven engineering.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="rounded-lg px-6 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                onClick={() => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Experience <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button variant="outline" size="lg" className="rounded-lg px-6 border-white/15 bg-transparent hover:bg-white/5" asChild>
                <a href="/resume.pdf" download="Sahil_Kumar_Resume.pdf">
                  <Download className="mr-2 w-4 h-4" /> Download Resume
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-3 max-w-lg mt-14 border-t border-white/10 pt-8">
              {stats.map((stat, i) => (
                <div key={stat.label} className={i > 0 ? "pl-6 border-l border-white/10" : ""}>
                  <p className="text-3xl font-extrabold font-heading text-foreground">{stat.value}</p>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="glass-card rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
              <div className="flex items-center gap-2 px-5 py-3 border-b border-white/[0.06] bg-white/[0.02]">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="ml-3 text-xs font-mono text-muted-foreground">profile.json</span>
              </div>
              <div className="p-7 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-xl bg-primary/15 ring-1 ring-primary/30 flex items-center justify-center font-heading font-extrabold text-xl text-primary">
                    SK
                  </div>
                  <div>
                    <p className="font-heading font-bold text-lg">Sahil Kumar</p>
                    <p className="text-sm text-muted-foreground">Software Engineer</p>
                  </div>
                </div>

                <dl className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <Briefcase className="w-4 h-4 text-primary mt-0.5" />
                    <div>
                      <dt className="sr-only">Company</dt>
                      <dd>Eastern Software Solutions <span className="text-muted-foreground">· Feb 2026 – Present</span></dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-primary mt-0.5" />
                    <div>
                      <dt className="sr-only">Location</dt>
                      <dd>Noida, India</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-4 h-4 text-primary mt-0.5" />
                    <div>
                      <dt className="sr-only">Education</dt>
                      <dd>B.Tech CSE <span className="text-muted-foreground">· ITS Engineering College</span></dd>
                    </div>
                  </div>
                </dl>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-3">Core focus</p>
                  <div className="flex flex-wrap gap-2">
                    {focus.map((f) => (
                      <span key={f} className="text-xs px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.07] text-foreground/85">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-5 border-t border-white/[0.06]">
                  {[
                    { href: "https://github.com/sahilshrivastawa", icon: <Github className="w-4 h-4" />, label: "GitHub" },
                    { href: "https://www.linkedin.com/in/sahilkumar-2dev0/", icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn" },
                    { href: "mailto:sahilshrivastav2329@gmail.com", icon: <Mail className="w-4 h-4" />, label: "Email" },
                  ].map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      aria-label={l.label}
                      className="p-2 rounded-lg border border-white/[0.08] text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                    >
                      {l.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
