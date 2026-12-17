import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Cloud, Code2, Sparkles } from "lucide-react";

const focusAreas = [
  { title: "Software Development", icon: Code2 },
  { title: "Backend Engineering", icon: Cloud },
  { title: "AI / Machine Learning", icon: Sparkles },
];

export const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding relative overflow-hidden bg-secondary/20" ref={ref}>
      <div className="absolute -left-24 top-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

      <div className="container mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">What I’m Exploring</span>
          <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">
            Building toward <span className="text-gradient">what’s next</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            I’m interested in developing reliable software, intelligent tools, and cloud-ready applications.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-3">
          {focusAreas.map(({ title, icon: Icon }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="group rounded-2xl border border-border/70 bg-background/60 p-6 transition-colors hover:border-primary/40"
            >
              <span className="mb-5 inline-flex rounded-xl bg-primary/10 p-3 text-primary transition-transform group-hover:scale-105">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                An area I’m interested in learning, building, and growing through professional opportunities.
              </p>
            </motion.div>
          ))}
        </div>

        <motion.a
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.35 }}
          href="#contact"
          className="mx-auto mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          Available for internships and full-time opportunities <ArrowUpRight className="h-4 w-4" />
        </motion.a>
      </div>
    </section>
  );
};