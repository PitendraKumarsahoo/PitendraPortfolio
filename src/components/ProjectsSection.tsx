import { useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  Database,
  ExternalLink,
  Film,
  GraduationCap,
  Github,
  HeartPulse,
  Home,
  Keyboard,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

const filters = ["All", "Full Stack", "AI/ML", "Tools", "Education", "Productivity"] as const;
type ProjectFilter = (typeof filters)[number];

const projects = [
  {
    title: "SahayShield",
    description: "A Slack scam-checking agent that analyzes suspicious messages and screenshots, flags repeat scam patterns, and explains risks in English, Hindi, and Odia.",
    tech: ["Node.js", "Slack", "Gemini", "MCP"],
    category: "AI/ML",
    liveUrl: "https://sahayshield.onrender.com/",
    githubUrl: "https://github.com/PitendraKumarsahoo/SahayShield",
    icon: ShieldCheck,
  },
  {
    title: "Digital Evidence Triage System",
    description: "A cybercrime investigation platform combining OCR, audio transcription, suspicious-keyword scoring, district-scoped case workflows, timelines, and PDF reports.",
    tech: ["Next.js", "Java", "Spring Boot", "Python", "EasyOCR", "MySQL"],
    category: "AI/ML",
    liveUrl: "https://digital-evidence-triage-system-for.vercel.app/",
    githubUrl: "https://github.com/PitendraKumarsahoo/DIGITAL-EVIDENCE-TRIAGE-SYSTEM-FOR-CYBER-CRIME-INVESTIGATION-",
    icon: BriefcaseBusiness,
  },
  {
    title: "StudyPDF",
    description: "A PDF study workspace with page navigation, highlights, search, study notes, reading tools, and saved study progress.",
    tech: ["React", "TypeScript", "PDF.js"],
    category: "Education",
    liveUrl: "https://study-pdf-pitendra.vercel.app/",
    githubUrl: "https://github.com/PitendraKumarsahoo/StudyPDF",
    icon: BookOpen,
  },
  {
    title: "InterviewHub",
    description: "A campus placement community for browsing and sharing real interview debriefs, round-by-round questions, company insights, and frequently repeated questions.",
    tech: ["React", "TypeScript", "Firebase", "Gemini"],
    category: "Education",
    liveUrl: "https://interview-hub-woad.vercel.app/",
    githubUrl: "https://github.com/PitendraKumarsahoo/InterviewHub",
    icon: BriefcaseBusiness,
  },
  {
    title: "Vivaly AI Explainer",
    description: "Analyzes a project ZIP or public GitHub repository, maps its stack and files, and generates grounded explanations, architecture diagrams, interview Q&A, and PDF or DOCX reports.",
    tech: ["AI Analysis", "GitHub / ZIP", "PDF / DOCX"],
    category: "AI/ML",
    liveUrl: "https://vivaly-ai-explainer.lovable.app/",
    icon: Sparkles,
  },
  {
    title: "AI Shorts Generator",
    description: "Uses Gemini to transcribe and segment long videos, find high-impact highlights, auto-frame clips, and prepare vertical Shorts for export.",
    tech: ["React", "TypeScript", "Gemini"],
    category: "AI/ML",
    liveUrl: "https://ai-shorts-generator-u08r.onrender.com/",
    githubUrl: "https://github.com/PitendraKumarsahoo/AI-Shorts-Generator",
    icon: Film,
  },
  {
    title: "MultiData",
    description: "A hiring-profile transformer that merges candidate data from CSV, ATS JSON, GitHub, LinkedIn, resumes, and notes into a confidence-scored profile with source provenance.",
    tech: ["React", "TypeScript", "Python", "FastAPI"],
    category: "Full Stack",
    liveUrl: "https://multidata.vercel.app/",
    githubUrl: "https://github.com/PitendraKumarsahoo/multidata",
    icon: Database,
  },
  {
    title: "HealAI",
    description: "A health diagnostics platform with condition-screening modules, a multilingual voice assistant, and nearby doctor and clinic discovery.",
    tech: ["React", "TypeScript", "Flask", "SQLite", "ML"],
    category: "AI/ML",
    liveUrl: "https://heal-ai-zbb5.vercel.app/",
    githubUrl: "https://github.com/PitendraKumarsahoo/HealAI",
    icon: HeartPulse,
  },
  {
    title: "UtilityX",
    description: "A Kotlin Android application project with source code and Android Studio setup instructions in its repository.",
    tech: ["Android", "Kotlin", "Gemini API"],
    category: "Tools",
    liveUrl: "https://github.com/PitendraKumarsahoo/UtilityX-Offline-Utility-Hub",
    githubUrl: "https://github.com/PitendraKumarsahoo/UtilityX-Offline-Utility-Hub",
    icon: Wrench,
  },
  {
    title: "GharSetu Odisha",
    description: "An Odisha-focused property marketplace with district and neighborhood discovery, property listings, rental and affordability calculators, and owner tools.",
    tech: ["TypeScript", "Firebase", "PWA"],
    category: "Full Stack",
    liveUrl: "https://ghar-setu-odisha.vercel.app/",
    githubUrl: "https://github.com/PitendraKumarsahoo/GharSetu-Odisha",
    icon: Home,
  },
  {
    title: "EduCore",
    description: "A campus management platform spanning academics, admissions, attendance, exams, fees, student services, and administration.",
    tech: ["TypeScript", "Firebase"],
    category: "Education",
    liveUrl: "https://edu-core-phi.vercel.app/",
    githubUrl: "https://github.com/PitendraKumarsahoo/EduCore",
    icon: GraduationCap,
  },
  {
    title: "DayNest",
    description: "A personal and household organizer for daily planning, tasks and calendar, INR-aware budgeting, smart lists, and notes, with an installable offline shell.",
    tech: ["TypeScript", "PostgreSQL", "Drizzle ORM", "PWA"],
    category: "Productivity",
    liveUrl: "https://daynest-1.ai.studio/",
    githubUrl: "https://github.com/PitendraKumarsahoo/DayNest",
    icon: CalendarDays,
  },
  {
    title: "TypeRush",
    description: "A competitive typing game where speed and accuracy drive races, supported by practice, challenges, leaderboards, and player analytics.",
    tech: ["TypeScript", "Firebase"],
    category: "Productivity",
    liveUrl: "https://typerush-sand.vercel.app/",
    githubUrl: "https://github.com/PitendraKumarsahoo/typerush",
    icon: Keyboard,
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
            A selection of 13 projects across software, AI/ML, education, and productivity, with links to each live experience and available source.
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

        <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.36) }}
              className="group flex h-full min-h-[380px] flex-col rounded-2xl border border-border/70 bg-background/65 p-6 shadow-lg shadow-background/20 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-primary/10"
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
                  <span key={technology} className="rounded-md border border-primary/10 bg-gradient-to-r from-primary/10 to-accent/10 px-2.5 py-1 text-xs font-medium text-foreground/85">
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border/70 pt-5">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Live Demo <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                {"githubUrl" in project && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" /> Source Code <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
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