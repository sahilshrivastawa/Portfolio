import { motion } from "framer-motion";

type Props = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ index, eyebrow, title, description }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-14 max-w-3xl"
    >
      <div className="flex items-center gap-3 mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        <span className="font-mono text-muted-foreground">{index}</span>
        <span className="h-px w-8 bg-primary/50" />
        {eyebrow}
      </div>
      <h2 className="text-3xl md:text-5xl font-bold font-heading text-foreground leading-tight">{title}</h2>
      {description && (
        <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">{description}</p>
      )}
    </motion.div>
  );
}
