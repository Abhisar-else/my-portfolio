"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
  GraduationCap,
  Briefcase,
  Users,
  Trophy,
  Send,
  Moon,
  Sun,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { projects } from "@/data/projects";

/* ------------------------------------------------------------------ */
/* Content — edit these to update copy without touching the layout.   */
/* Projects live in a separate file: src/data/projects.ts             */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
const NAV_IDS = NAV_LINKS.map((l) => l.id);
const THEME_STORAGE_KEY = "portfolio-theme";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.classList.toggle("light", theme === "light");
}

const TYPED_ROLES = [
  "AI/ML Developer",
  "RAG Developer",
  "Frontend Developer",
  "MERN Stack Engineer",
];

// The 12 core technologies shown in Skills. Each one must also appear in a
// project's `tech` list in src/data/projects.ts. Swap entries freely.
const CORE_TECH = [
  "Python",
  "PyTorch",
  "scikit-learn",
  "Pandas",
  "RAG",
  "Gemini AI",
  "Streamlit",
  "FastAPI",
  "React",
  "TypeScript",
  "Node.js",
  "Flutter",
];

const ABOUT_FOCUS = [
  {
    title: "Machine Learning & Data Science",
    text: "I work with Python, NumPy, Pandas, scikit-learn, XGBoost, CatBoost and Streamlit. My knowledge includes data preprocessing, exploratory data analysis, feature engineering, supervised and unsupervised learning, model development and evaluation.",
  },
  {
    title: "Deep Learning & Artificial Intelligence",
    text: "I have hands-on learning experience with neural networks, Convolutional Neural Networks (CNNs), PyTorch, activation functions, backpropagation and regularization. I am continuously strengthening my understanding of deep learning architectures and model development.",
  },
  {
    title: "Generative AI & LLMs",
    text: "I am exploring Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), embeddings, vector databases and LLMOps. I have worked with Amazon Bedrock, including knowledge bases and guardrails, alongside Google Gemini and locally hosted models using Ollama. I am also exploring AI agents and the Model Context Protocol (MCP).",
  },
  {
    title: "Software Engineering & Development",
    text: "My development experience includes Python, JavaScript, TypeScript, C#, C++ and SQL. I work with Flutter, Node.js, Express.js and .NET 8, with familiarity in REST API development, JWT authentication and application architecture. I also use MySQL, SQLite, Firebase, Git and GitHub, alongside Agile and Scrum practices.",
  },
  {
    title: "Cloud & Emerging Technologies",
    text: "I have explored AWS services, Amazon Bedrock, cloud-based application deployment and data platforms. I am interested in understanding how cloud infrastructure and modern AI technologies can support scalable software solutions.",
  },
];

const EXPERIENCE = [
  {
    role: "MERN Stack Developer Intern",
    org: "UptoSkills",
    period: "Jun – Sep 2025",
    desc: "Built and optimized full-stack web applications with MongoDB, Express, React, and Node.js; integrated REST APIs and handled server-side logic for production features.",
    icon: Briefcase,
  },
  {
    role: "Active IEEE Student Member",
    org: "IEEE Student Branch, SUAS",
    period: "2024 – Present",
    desc: "Participating in technical events, workshops, and hackathons across the student tech community.",
    icon: Users,
  },
];

const ACHIEVEMENTS = [
  {
    title: "Smart India Hackathon 2025",
    desc: "3rd Runner-Up in the internal institutional round, competing with a real-world problem-statement solution.",
    icon: Trophy,
  },
];

const CONTACT_LINKS = [
  {
    icon: Mail,
    label: "Email",
    value: "abhisarsharma2006@gmail.com",
    href: "mailto:abhisarsharma2006@gmail.com",
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    value: "Abhisar Sharma",
    href: "https://www.linkedin.com/in/abhisar-sharma-670107321/",
  },
  {
    icon: GitHubIcon,
    label: "GitHub",
    value: "Abhisar-else",
    href: "https://github.com/Abhisar-else",
  },
];

/* ------------------------------------------------------------------ */
/* Hooks                                                               */
/* ------------------------------------------------------------------ */

function useTypewriter(
  words: string[],
  typingSpeed = 85,
  deletingSpeed = 45,
  pause = 1600
) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }, 0);
    } else {
      const next = deleting
        ? current.slice(0, text.length - 1)
        : current.slice(0, text.length + 1);
      timeout = setTimeout(
        () => setText(next),
        deleting ? deletingSpeed : typingSpeed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typingSpeed, deletingSpeed, pause]);

  return text;
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);

  return active;
}

/* ------------------------------------------------------------------ */
/* Small building blocks                                              */
/* ------------------------------------------------------------------ */

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", visible && "in-view", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  index,
  label,
  title,
  description,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="mb-12 max-w-2xl">
      <div className="mb-3 flex items-center gap-3 font-code text-xs uppercase tracking-[0.2em] text-(--ember)">
        <span>{index}</span>
        <span className="h-px w-8 bg-(--ember)/40" />
        <span>{label}</span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-(--paper) sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-(--paper-dim)">{description}</p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Nav                                                                 */
/* ------------------------------------------------------------------ */

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV_IDS);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    const hasSavedTheme = savedTheme === "light" || savedTheme === "dark";
    const initialTheme: Theme = hasSavedTheme
      ? savedTheme
      : preference.matches
        ? "dark"
        : "light";

    applyTheme(initialTheme);

    if (hasSavedTheme) return;

    const onPreferenceChange = (event: MediaQueryListEvent) => {
      if (window.localStorage.getItem(THEME_STORAGE_KEY)) return;
      applyTheme(event.matches ? "dark" : "light");
    };

    preference.addEventListener("change", onPreferenceChange);
    return () => preference.removeEventListener("change", onPreferenceChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const currentTheme: Theme =
      root.classList.contains("dark") ||
      (!root.classList.contains("light") &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
        ? "dark"
        : "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
  };

  const go = (id: string) => {
    setOpen(false);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    document.getElementById(id)?.scrollIntoView({ behavior });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-(--paper)/10 bg-(--ink)/90 backdrop-blur"
          : "bg-transparent"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth";
            window.scrollTo({ top: 0, behavior });
          }}
          className="font-display text-lg font-semibold tracking-tight text-(--paper)"
        >
          Abhisar<span className="text-(--ember)">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              aria-current={active === link.id ? "location" : undefined}
              className={cn(
                "font-code text-xs uppercase tracking-widest transition-colors",
                active === link.id
                  ? "text-(--ember)"
                  : "text-(--paper-dim) hover:text-(--paper)"
              )}
            >
              {link.label}
            </button>
          ))}
          <a
            href="https://www.linkedin.com/in/abhisar-sharma-670107321/"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Let&apos;s Talk
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            title="Toggle color theme"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-(--paper)/15 text-(--paper) transition-colors hover:bg-(--paper)/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--ember)/50"
          >
            <Moon className="h-4 w-4 dark:hidden" aria-hidden="true" />
            <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
          </button>
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-(--paper) md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-(--paper)/10 bg-(--ink) px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => go(link.id)}
                aria-current={active === link.id ? "location" : undefined}
                className="text-left font-code text-sm uppercase tracking-widest text-(--paper-dim)"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={toggleTheme}
              className="flex min-h-11 items-center gap-2 text-left text-sm text-(--paper-dim) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--ember)/50"
            >
              <Moon className="h-4 w-4 dark:hidden" aria-hidden="true" />
              <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
              Toggle color theme
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  const typed = useTypewriter(TYPED_ROLES);

  return (
    <section
      id="top"
      className="relative flex min-h-dvh items-center px-6 pb-16 pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-(--paper) sm:text-6xl lg:text-7xl">
            Abhisar Sharma
          </h1>

          <div className="mt-5 flex h-8 items-center font-code text-lg text-(--paper-dim) sm:text-xl">
            <span>{typed}</span>
            <span className="caret ml-0.5 inline-block h-6 w-0.5 bg-(--ember)" />
          </div>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-(--paper-dim) sm:text-base">
            BTech Computer Science &amp; IT student at Symbiosis University of
            Applied Sciences, Indore — 5th semester, 8 CGPA. I build
            full-stack web architectures and mobile-first apps, and I&apos;m
            drawn to the interactive system logic underneath both.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className={cn(buttonVariants({ variant: "default" }))}
            >
              View My Work <ArrowDown className="h-4 w-4" />
            </button>
            <a
              href="https://www.linkedin.com/in/abhisar-sharma-670107321/"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              Connect on LinkedIn <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative rounded-2xl border border-(--paper)/10 bg-(--ink-raised) p-8">
            <div className="absolute -top-px left-8 right-8 h-px bg-linear-to-r from-transparent via-(--ember) to-transparent" />

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-(--ember) font-display text-xl font-semibold text-(--ink)">
                AS
              </div>
              <div>
                <div className="font-display text-lg font-semibold text-(--paper)">
                  Abhisar Sharma
                </div>
                <div className="flex items-center gap-1.5 font-code text-xs text-(--paper-dim)">
                  <MapPin className="h-3 w-3" /> Greater Indore, India
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                ["5th", "Semester"],
                ["8", "CGPA"],
                [String(projects.length), "Projects"],
              ].map(([n, l]) => (
                <div
                  key={l}
                  className="rounded-lg border border-(--paper)/10 py-3"
                >
                  <div className="font-display text-xl font-semibold text-(--ember)">
                    {n}
                  </div>
                  <div className="mt-1 font-code text-[10px] uppercase tracking-wider text-(--paper-dim)">
                    {l}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {["AI", "ML", "RAG"].map((t) => (
                <Badge key={t} variant="outline">
                  {t}
                </Badge>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          label="About Me"
          title="Building systems, not just screens."
        />

        <div className="max-w-3xl">
          <Reveal className="max-w-2xl space-y-5 text-[15px] leading-relaxed text-(--paper-dim) sm:text-base">
            <p>
              I am an aspiring{" "}
              <span className="text-(--paper)">AI/ML Engineer</span> and BTech
              Computer Science and Information Technology (CSIT) student at{" "}
              <span className="text-(--paper)">
                Symbiosis University of Applied Sciences
              </span>
              , Indore, passionate about building intelligent, data-driven and
              reliable software solutions.
            </p>
            <p>
              My interests lie at the intersection of Artificial Intelligence,
              Machine Learning, Deep Learning, Generative AI and Software
              Engineering. I aim to combine strong technical fundamentals with
              practical development to turn ideas into meaningful
              applications.
            </p>
          </Reveal>

          <div className="mt-12 space-y-8 border-l border-(--paper)/10 pl-6">
            {ABOUT_FOCUS.map((item) => (
<Reveal key={item.title}>
                <h3 className="font-display text-lg font-semibold text-(--paper)">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-(--paper-dim) sm:text-base">
                  {item.text}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 max-w-2xl space-y-5 text-[15px] leading-relaxed text-(--paper-dim) sm:text-base">
            <p>
              I believe in continuous learning, practical experimentation and
              building a strong understanding of the technologies I work with.
              I value problem-solving, collaboration, clear communication and
              writing maintainable software.
            </p>
            <p>
              My professional interests are focused on AI/ML Engineering, Data
              Science, Generative AI and Software Engineering, where I can
              contribute to meaningful technical challenges while continuing to
              grow as an engineer.
            </p>

            <div className="mt-8! flex flex-wrap gap-3">
              {[
                { icon: GraduationCap, label: "SUAS, Indore" },
                { icon: MapPin, label: "Greater Indore, India" },
                { icon: Briefcase, label: "MERN Intern @ UptoSkills" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-(--paper)/10 px-3.5 py-1.5 font-code text-xs text-(--paper-dim)"
                >
                  <Icon className="h-3.5 w-3.5 text-(--ember)" />
                  {label}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-(--paper)/6 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          label="Skills"
          title="The stack I build with."
          description="Technologies I reach for daily."
        />

        <Reveal>
          <Card className="transition-colors hover:border-(--paper)/25">
            <CardHeader>
              <CardTitle>Technologies across my projects</CardTitle>
              <CardDescription>
                The core stack, used across {projects.length} projects.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {CORE_TECH.map((technology) => (
                <Badge key={technology} variant="outline">
                  {technology}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Experience & Achievements                                          */
/* ------------------------------------------------------------------ */

function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-(--paper)/6 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          label="Experience & Achievements"
          title="What I've been doing."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h3 className="mb-6 font-code text-xs uppercase tracking-widest text-(--paper-dim)">
              Experience
            </h3>
            <div className="space-y-6 border-l border-(--paper)/10 pl-6">
              {EXPERIENCE.map((item) => (
                <div key={item.role} className="relative">
                  <span className="absolute -left-7.25 top-1.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-(--ember) bg-(--ink)" />
                  <div className="font-code text-xs text-(--ember)">
                    {item.period}
                  </div>
                  <div className="mt-1 font-display text-lg font-semibold text-(--paper)">
                    {item.role}
                  </div>
                  <div className="font-ui text-sm text-(--paper-dim)">
                    {item.org}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-(--paper-faint)">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h3 className="mb-6 font-code text-xs uppercase tracking-widest text-(--paper-dim)">
              Achievements
            </h3>
            <div className="space-y-4">
              {ACHIEVEMENTS.map((item) => (
                <Card
                  key={item.title}
                  className="transition-colors hover:border-(--paper)/25"
                >
                  <CardContent className="flex gap-4 p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-(--paper)/6">
                      <item.icon className="h-5 w-5 text-(--paper-dim)" />
                    </div>
                    <div>
                      <div className="font-ui text-sm font-semibold text-(--paper)">
                        {item.title}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-(--paper-faint)">
                        {item.desc}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Projects — renders directly from src/data/projects.ts              */
/* ------------------------------------------------------------------ */

function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-(--paper)/6 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          label="Projects"
          title="Selected work."
          description={`${projects.length} builds — led by AI and machine-learning work, backed by full-stack, mobile, and hardware projects.`}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 3) * 90}>
              <Card className="group flex h-full flex-col transition-colors hover:border-(--ember)/30">
                <CardHeader>
                  <div className="mb-2 font-code text-xs text-(--paper-faint)">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.tagline}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <p className="flex-1 text-sm leading-relaxed text-(--paper-dim)">
                    {project.description}
                  </p>
                  {project.credit && (
                    <p className="mt-4 border-l border-(--paper)/15 pl-3 text-xs leading-relaxed text-(--paper-dim)">
                      {project.credit}
                    </p>
                  )}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="outline">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-code text-xs text-(--paper) transition-transform group-hover:translate-x-0.5"
                    >
                      Live demo <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-code text-xs text-(--ember) transition-transform group-hover:translate-x-0.5"
                    >
                      {project.linkLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="font-code text-xs text-(--paper-faint)">
                      {project.linkLabel}
                    </span>
                  )}
                </CardFooter>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

// Contact form delivery: create a free form at formspree.io, then set
// NEXT_PUBLIC_FORMSPREE_ID (the part after /f/ in the form URL) in Vercel
// and in .env.local.
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;
const FORM_ENDPOINT = FORMSPREE_ID
  ? `https://formspree.io/f/${FORMSPREE_ID}`
  : null;

function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!FORM_ENDPOINT) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (res.ok) {
        form.reset();
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
<section
      id="contact"
      className="border-t border-(--paper)/6 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          label="Get In Touch"
          title="Let's build something."
          description="Open to internships, collaborations, and interesting problems. Reach out directly, or drop a note below."
        />

        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal className="space-y-3">
            {CONTACT_LINKS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-(--paper)/10 p-4 transition-colors hover:border-(--paper)/25"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-(--ember)/10">
                  <c.icon className="h-5 w-5 text-(--ember)" />
                </div>
                <div>
                  <div className="font-code text-[11px] uppercase tracking-wider text-(--paper-faint)">
                    {c.label}
                  </div>
                  <div className="font-ui text-sm font-medium text-(--paper)">
                    {c.value}
                  </div>
                </div>
              </a>
            ))}
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl border border-(--paper)/10 p-6"
            >
              <input
                type="hidden"
                name="_subject"
                value="New message from your portfolio"
              />
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block font-code text-xs uppercase tracking-wider text-(--paper-dim)"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="w-full rounded-lg border border-(--paper)/15 bg-transparent px-3.5 py-2.5 text-sm text-(--paper) outline-none transition-colors focus:border-(--ember) focus-visible:ring-2 focus-visible:ring-(--ember)/50"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block font-code text-xs uppercase tracking-wider text-(--paper-dim)"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-lg border border-(--paper)/15 bg-transparent px-3.5 py-2.5 text-sm text-(--paper) outline-none transition-colors focus:border-(--ember) focus-visible:ring-2 focus-visible:ring-(--ember)/50"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block font-code text-xs uppercase tracking-wider text-(--paper-dim)"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full resize-none rounded-lg border border-(--paper)/15 bg-transparent px-3.5 py-2.5 text-sm text-(--paper) outline-none transition-colors focus:border-(--ember) focus-visible:ring-2 focus-visible:ring-(--ember)/50"
                  placeholder="What are you building?"
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className={cn(buttonVariants({ variant: "default" }), "w-full")}
              >
                {status === "sending"
                  ? "Sending…"
                  : status === "sent"
                    ? "Message sent — thank you!"
                    : "Send Message"}
                {(status === "idle" || status === "error") && (
                  <Send className="h-4 w-4" />
                )}
              </button>
              {status === "sent" && (
                <p
                  role="status"
                  className="font-code text-xs text-(--paper-dim)"
                >
                  Got it — I&apos;ll reply to your email soon.
                </p>
              )}
              {status === "error" && (
                <p
                  role="alert"
                  className="font-code text-xs text-(--paper-dim)"
                >
                  Couldn&apos;t send that. Email me directly at{" "}
                  <a
                    href="mailto:abhisarsharma2006@gmail.com"
                    className="text-(--paper) underline underline-offset-2"
                  >
                    abhisarsharma2006@gmail.com
                  </a>
                  .
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="border-t border-(--paper)/6 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-code text-xs text-(--paper-faint)">
          © {new Date().getFullYear()} Abhisar Sharma. Built with Next.js &amp;
          shadcn/ui.
        </p>
        <div className="flex gap-6">
          {[
            { label: "GitHub", href: "https://github.com/Abhisar-else" },
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/abhisar-sharma-670107321/",
            },
            { label: "Email", href: "mailto:abhisarsharma2006@gmail.com" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-code text-xs text-(--paper-faint) transition-colors hover:text-(--ember)"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Portfolio() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-md focus:bg-(--ember) focus:px-4 focus:py-2 focus:font-code focus:text-sm focus:text-(--ink)"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}