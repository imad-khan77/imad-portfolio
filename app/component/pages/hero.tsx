"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";


export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center overflow-hidden px-2 py-10"
    >
      <div className="grid w-full items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        {/* Left: Text */}
        <div className="text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-4 py-1.5 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="font-mono text-xs tracking-widest text-muted-foreground">
              AVAILABLE FOR WORK AND FULL TIME
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display mt-8 text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl lg:text-8xl"
          >
            <span className="text-gradient">Imad</span> <span>Khan.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 text-lg text-muted-foreground md:text-xl"
          >
            Frontend Developer <span className="text-primary">— Next.js & React</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:mx-0"
          >
            Building scalable ERP systems and high-performance web applications with
            clean architecture and pixel-perfect interfaces.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:mx-0"
          >
            I also deliver accountant-grade bookkeeping, fast data entry and
            analysis, and targeted Google Ads + social media advertising for online
            businesses looking to grow on digital platforms.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4 md:justify-start"
          >
            <Button
              asChild
              size="lg"
              className="group bg-primary text-primary-foreground shadow-[var(--shadow-glow)] hover:bg-primary/90"
            >
              <a href="#projects">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-border bg-transparent">
              <a href="/imad-resume.pdf" download>
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </a>
            </Button>
          </motion.div>
        </div>

        {/* Right: Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm md:max-w-none"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-accent/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-elegant)]">
            <Image
              src="/imad-portfolio.png" alt="Imad Khan portrait"
              width={896}
              height={1152}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between font-mono text-xs">
              <span className="text-muted-foreground">// frontend.engineer</span>
              <span className="rounded-full border border-primary/40 bg-primary/10 px-2 py-1 text-primary">
                React · Next.js
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
