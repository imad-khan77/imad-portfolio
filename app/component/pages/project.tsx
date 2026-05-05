"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Netfo ERP",
    desc: "Enterprise ERP system with CRM, HR, Finance modules and role-based access control.",
    tech: ["Next.js", "Redux Toolkit", "REST API"],
  },
  {
    title: "Flaxen ERP",
    desc: "Scalable ERP platform built around a modular, reusable component architecture.",
    tech: ["Next.js", "Tailwind"],
  },
  {
    title: "COVVO",
    desc: "Modern web application with a strong focus on performance optimization and SEO.",
    tech: ["React", "API Integration"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-10">
      <div className="container mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col items-center text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
            02 — Selected Work
          </span>
          <h2 className="font-display mt-4 text-4xl font-semibold md:text-5xl">
            <span className="text-gradient">Projects.</span>
          </h2>
          <div className="mt-6 h-px w-24 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        </motion.div>

        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col rounded-2xl border border-border bg-[image:var(--gradient-card)] p-7 shadow-[var(--shadow-card)] transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-glow)]"
            >
              <div className="mb-5 flex items-start justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  0{i + 1}
                </span>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>

              <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 flex-1 text-muted-foreground">{p.desc}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border bg-secondary/30 px-3 py-1 font-mono text-xs text-muted-foreground transition-colors group-hover:border-primary/30"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
