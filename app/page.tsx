import Hero from "./component/pages/hero";
import About from "./component/pages/about";
import Skills from "./component/pages/skills";
import Projects from "./component/pages/project";
import Experience from "./component/pages/experience";
import Contact from "./component/pages/contact";
import { profile } from "@/data/portfolio";

export default function Portfolio() {
  return (
    <div className="grain min-h-screen">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
     <footer className="border-t border-border py-8">
        <div className="container max-w-6xl flex flex-col items-center justify-between gap-3 md:flex-row">
          <p className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} Imad Khan — Crafted with care.
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            {profile.location}
          </p>
        </div>
      </footer>
    </div>
  );
}