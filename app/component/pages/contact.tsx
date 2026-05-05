"use client";
import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
  </svg>
);

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-10">
      <div className="container mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-border bg-[image:var(--gradient-card)] p-10 text-center shadow-[var(--shadow-elegant)] md:p-16"
        >
          <div className="absolute -top-20 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-primary/30 blur-3xl" />

          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            04 — Let's connect
          </span>
          <h2 className="font-display mt-4 text-4xl font-semibold md:text-6xl">
            Get in touch.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Open to frontend roles, freelance engagements, and collaborations on
            ambitious products.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground shadow-[var(--shadow-glow)] hover:bg-primary/90"
            >
              <a href="mailto:imadkhan4977@gmail.com">
                <Mail className="mr-2 h-4 w-4" />
                imadkhan4977@gmail.com
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-border bg-transparent">
              <a href="tel:+923435679297">
                <Phone className="mr-2 h-4 w-4" />
                +92 343 5679297
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-border bg-transparent">
              <a
                href="https://www.linkedin.com/in/imad-khan"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedinIcon className="mr-2 h-4 w-4" />
                LinkedIn
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

