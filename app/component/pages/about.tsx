"use client";
import { motion } from "framer-motion";

const meta = [
  { k: "Focus", v: "Frontend Engineering" },
  { k: "Stack", v: "Next.js · React · Redux" },
  { k: "Based in", v: "Pakistan — Remote" },
];

const education = [
  { degree: "B.Sc. Computer Science", school: "Abasyn University Islamabad Campus", year: "2024" },
];

const languages = ["English", "Urdu", "Pashto", ];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-10">
      <div className="container mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col items-center text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
            01 — About
          </span>
          <h2 className="font-display mt-4 text-4xl font-semibold md:text-5xl">
            About <span className="text-gradient">Me.</span>
          </h2>
          <div className="mt-6 h-px w-24 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center text-lg leading-relaxed text-muted-foreground"
        >
          I&apos;m a Frontend Developer specializing in{" "}
          <span className="text-foreground">Next.js</span> and{" "}
          <span className="text-foreground">React</span>, with hands-on
          experience building enterprise-level ERP systems. I focus on
          performance, scalability, and clean architecture — delivering modern,
          responsive interfaces that feel effortless to use.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {meta.map((item) => (
            <div
              key={item.k}
              className="rounded-xl border border-border bg-[image:var(--gradient-card)] p-5 text-center shadow-[var(--shadow-card)] transition-colors hover:border-primary/40"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                {item.k}
              </p>
              <p className="mt-2 text-foreground">{item.v}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mt-16 grid max-w-5xl gap-6 lg:grid-cols-2"
        >
          <div className="rounded-3xl border border-border bg-[image:var(--gradient-card)] p-8 shadow-[var(--shadow-card)]">
            <h3 className="font-display text-2xl font-semibold">Education</h3>
            <div className="mt-6 space-y-4">
              {education.map((item) => (
                <div key={item.degree} className="rounded-2xl border border-border/60 bg-background/80 p-5">
                  <p className="font-display text-lg font-semibold">{item.degree}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.school}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-primary">{item.year}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-[image:var(--gradient-card)] p-8 shadow-[var(--shadow-card)]">
            <h3 className="font-display text-2xl font-semibold">Languages</h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {languages.map((language) => (
                <span
                  key={language}
                  className="rounded-full border border-border/60 bg-secondary/40 px-4 py-2 text-sm text-foreground"
                >
                  {language}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
