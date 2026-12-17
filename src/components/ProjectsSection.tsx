import { useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  Code2,
  Database,
  ExternalLink,
  Github,
  HeartPulse,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
} from "lucide-react";

const filters = ["All", "Full Stack", "AI/ML", "Tools"] as const;
type ProjectFilter = (typeof filters)[number];

const projects = [
  {
    title: "SahayShield",
    description: "An AI-powered Slack agent that helps communities identify and understand financial scam messages.",
    tech: ["Node.js", "Slack", "Gemini AI", "MCP"],
    category: "AI/ML",
    liveUrl: "https://sahayshield.onrender.com/",
    githubUrl: "https://github.com/PitendraKumarsahoo/SahayShield",
    icon: ShieldCheck,
  },
  {
    title: "Digital Evidence Triage System",
    description: "A digital evidence platform for cybercrime investigations, with OCR, suspicious-content scoring and case workflows.",
    tech: ["Next.js", "Spring Boot", "Python", "MySQL"],
    category: "AI/ML",
    liveUrl: "https://digital-evidence-triage-system-for.vercel.app/",
    githubUrl: "https://github.com/PitendraKumarsahoo/DIGITAL-EVIDENCE-TRIAGE-SYSTEM-FOR-CYBER-CRIME-INVESTIGATION-",
    icon: BriefcaseBusiness,
  },
  {
    title: "StudyPDF",
    description: "A browser-based PDF study toolkit with notes, highlights, bookmarks, reading progress, and a focused study mode.",
    tech: ["React", "TypeScript", "PDF.js"],
    category: "Tools",
    liveUrl: "https://study-pdf-pitendra.vercel.app/",
    githubUrl: "https://github.com/PitendraKumarsahoo/StudyPDF",
    icon: Code2,
  },
  {
    title: "InterviewHub",
    description: "A platform for discovering and sharing interview experiences, with AI-assisted resume analysis.",
    tech: ["React", "TypeScript", "Gemini AI"],
    category: "Full Stack",
    liveUrl: "https://interview-hub-woad.vercel.app/",
    githubUrl: "https://github.com/PitendraKumarsahoo/InterviewHub",
    icon: BriefcaseBusiness,
  },
  {
    title: "Vivaly AI Explainer",
    description: "Understand a codebase with a stack overview, file-by-file explanations, architecture diagrams, and interview prep.",
    tech: ["AI", "Code Analysis", "Architecture"],
    category: "AI/ML",
    liveUrl: "https://vivaly-ai-explainer.lovable.app/",
    githubUrl: "https://github.com/PitendraKumarsahoo/project-clarity-ai-expalnation",
    icon: Sparkles,
  },
  {
    title: "AI Shorts Generator",
    description: "An AI-assisted workflow for turning longer videos into vertical short-form clips.",
    tech: ["React", "TypeScript", "Gemini AI"],
    category: "AI/ML",
    liveUrl: "https://ai-shorts-generator-u08r.onrender.com/",
    githubUrl: "https://github.com/PitendraKumarsahoo/AI-Shorts-Generator",
    icon: Bot,
  },
  {
    title: "MultiData",
    description: "An AI-assisted data transformation tool for merging, validating, and standardizing information from multiple sources.",
    tech: ["React", "TypeScript", "Python", "FastAPI"],
    category: "Full Stack",
    liveUrl: "https://multidata.vercel.app/",
    githubUrl: "https://github.com/PitendraKumarsahoo/multidata",
    icon: Database,
  },
  {
    title: "HealAI",
    description: "An AI-assisted health diagnostics platform with prediction tools for multiple conditions.",
    tech: ["React", "Python", "Flask", "Machine Learning"],
    category: "AI/ML",
    liveUrl: "https://heal-ai-zbb5.vercel.app/",
    githubUrl: "https://github.com/PitendraKumarsahoo/HealAI",
    icon: HeartPulse,
  },
  {
    title: "UtilityX",
    description: "An offline utility hub for Android, built with Kotlin.",
    tech: ["Android", "Kotlin", "Offline Tools"],
    category: "Tools",
    githubUrl: "https://github.com/PitendraKumarsahoo/UtilityX-Offline-Utility-Hub",
    icon: Wrench,
  },
] as const;

const isProjectFilter = (value: string | null): value is ProjectFilter =>
  filters.some((filter) => filter === value);

export const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedFilter = searchParams.get("projectFilter");
  const activeFilter: ProjectFilter = isProjectFilter(requestedFilter) ? requestedFilter : "All";

  const visibleProjects = useMemo(
    () => projects.filter((project) => activeFilter === "All" || project.category === activeFilter),
    [activeFilter],
  );

  const changeFilter = (filter: ProjectFilter) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      if (filter === "All") next.delete("projectFilter");
      else next.set("projectFilter", filter);
      return next;
    }, { preventScrollReset: true });
  };

  return (
    <section id="projects" className="section-padding bg-secondary/20" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Selected Work</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">Projects Built for Real Problems</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Explore software, AI/ML, and utility projects. Each card links directly to its live project and source when available.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-10" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => changeFilter(filter)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                activeFilter === filter
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.36) }}
              className="group flex h-full flex-col rounded-2xl border border-border/70 bg-background/65 p-6 shadow-lg shadow-background/20 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-primary/10"
            >
              <div className="mb-5 flex items-start justify-between gap-3">
                <div className="rounded-xl bg-primary/10 p-3 text-primary ring-1 ring-primary/15">
                  <project.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">{project.category}</span>
              </div>
              <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-primary">{project.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((technology) => (
                  <span key={technology} className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-foreground/85">
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border/70 pt-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Live Demo <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Github className="h-4 w-4" aria-hidden="true" /> Source Code <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://github.com/PitendraKumarsahoo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 font-medium transition-colors hover:bg-secondary"
          >
            <Github className="h-5 w-5" aria-hidden="true" /> Explore GitHub <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};