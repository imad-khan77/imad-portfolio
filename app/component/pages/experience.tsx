"use client";
import { motion } from "framer-motion";

const jobs = [
  {
    role: "Frontend Web Developer (Next.js)",
    company: "Cruise Motors",
    location: "Dubai, UAE",
    period: "Jun 2025 — Present",
    points: [
      "Leading frontend development of Netfo ERP (netfo.co), a comprehensive enterprise resource planning system built with Next.js.",
      "Architecting complex UI modules across CRM, HR, Finance, Inventory, Logistics, and Administration panels.",
      "Building reusable component libraries and maintaining scalable frontend architecture across multiple ERP modules.",
      "Implementing role-based access control (RBAC) and permission-gated UI for enterprise-level security.",
      "Integrating RESTful APIs and managing application state with Redux Toolkit for real-time data handling.",
      "Translating Figma designs into pixel-perfect, responsive interfaces with cross-functional teams.",
    ],
  },
  {
    role: "Web Developer",
    company: "CodeNCode",
    location: "UAE — Remote",
    period: "Dec 2024 — Jan 2025",
    points: [
      "Built scalable, high-performance web apps with Next.js, focused on SSR and SSG to improve SEO and load times.",
      "Led frontend development for Flaxen ERP and COVVO, delivering modular reusable components and strong code structure.",
      "Wrote clean, well-documented, testable code to support long-term project stability.",
      "Collaborated with product and QA teams to ship polished experiences on schedule.",
    ],
  },
  {
    role: "Web Developer",
    company: "Swiss Technologies",
    location: "Lahore",
    period: "Mar 2021 — May 2023",
    points: [
      "Developed responsive, dynamic React.js interfaces focused on performance and cross-browser compatibility.",
      "Translated design mockups into high-quality code with consistent branding across desktop and mobile.",
      "Integrated RESTful APIs in close collaboration with backend developers.",
      "Optimized frontend performance through code-splitting, lazy loading, and asset optimization.",
      "Participated in code reviews, standups, and sprint planning to ensure timely delivery.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="container mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
            03 — Experience
          </span>
          <h2 className="font-display mt-4 text-4xl font-semibold md:text-5xl">
            A track record of shipping.
          </h2>
          <div className="mt-6 h-px w-24 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        </motion.div>

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent" />
          <div className="space-y-12">
            {jobs.map((job, i) => (
              <motion.article
                key={`${job.company}-${job.period}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="relative pl-12"
              >
                <span className="absolute left-[10px] top-2 h-3 w-3 rounded-full bg-primary shadow-[0_0_0_4px_hsl(var(--background)),0_0_20px_hsl(var(--primary))]" />
                <span className="font-mono text-xs uppercase tracking-widest text-primary">
                  {job.period}
                </span>
                <h3 className="font-display mt-3 text-2xl font-semibold">
                  {job.role}
                </h3>
                <p className="mt-1 text-muted-foreground">
                  <span className="text-foreground">{job.company}</span> · {job.location}
                </p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {job.points.map((point) => (
                    <li key={point} className="relative pl-5 before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-primary/70">
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
