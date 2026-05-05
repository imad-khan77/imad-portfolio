export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="mb-14 flex flex-col items-center text-center">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
            02 — Skills
          </span>
          <h2 className="font-display mt-4 text-4xl font-semibold md:text-5xl">
            Tools I reach for.
          </h2>
          <div className="mt-6 h-px w-24 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-border bg-[image:var(--gradient-card)] p-8 shadow-[var(--shadow-card)]">
            <h3 className="font-display text-xl font-semibold">Core</h3>
            <div className="mt-6 space-y-3 text-sm text-muted-foreground">
              <div>JavaScript</div>
              <div>React.js</div>
              <div>Next.js</div>
              <div>HTML5</div>
              <div>Tailwind CSS</div>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-[image:var(--gradient-card)] p-8 shadow-[var(--shadow-card)]">
            <h3 className="font-display text-xl font-semibold">Backend & Data</h3>
            <div className="mt-6 space-y-3 text-sm text-muted-foreground">
              <div>RESTful APIs</div>
              <div>PostgreSQL</div>
              <div>MySQL</div>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-[image:var(--gradient-card)] p-8 shadow-[var(--shadow-card)]">
            <h3 className="font-display text-xl font-semibold">Tools & Workflow</h3>
            <div className="mt-6 space-y-3 text-sm text-muted-foreground">
              <div>Git</div>
              <div>Jira</div>
              <div>Redux Toolkit</div>
              <div>Bootstrap</div>
              <div>jQuery</div>
              <div>Ajax</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
