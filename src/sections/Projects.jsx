import { useState } from "react";
import { GithubIcon, ExternalLinkIcon } from "../components/Icons";

const projects = [
  {
    file: "screendiff.config.ts",
    name: "ScreenDiff Compare",
    type: "Screen Size Visualizer",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest"],
    description:
      "Tool that turns diagonal + aspect ratio into real-world dimensions and draws screens to scale, side by side or overlapped, so you can actually see the difference before buying.",
    live: "screendiff-amber.vercel.app",
    github: "github.com/Althalost/screendiff",
    image: "projects/ScreenDiffCompare.png",
  },
  {
    file: "hunotask.config.js",
    name: "Hunotask",
    type: "Agile Task Manager",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Clerk"],
    description:
      "Full-stack Kanban task manager with secure auth and paid plans, built on Supabase with row-level security policies.",
    live: "hunotask.online",
    github: "github.com/Althalost/HUNO-Task",
    image: "projects/HunoTaskGif.gif",
  },
  {
    file: "huno-ecommerce.config.js",
    name: "Huno E-commerce",
    type: "Fashion Storefront",
    stack: ["React", "Strapi", "REST API", "State Management"],
    description:
      "Front-end for an urban fashion store with global cart state and a headless CMS driving the product catalog.",
    live: null,
    github: "github.com/Althalost/Huno-Ecommerce",
    image: "projects/HunoEcommerce.jpeg",
  },
];

function circularDiff(i, active, n) {
  let diff = i - active;
  if (diff > n / 2) diff -= n;
  if (diff < -n / 2) diff += n;
  return diff;
}

export function Projects() {
  const [active, setActive] = useState(0);
  const project = projects[active];
  const n = projects.length;

  const goPrev = () => setActive((a) => (a - 1 + n) % n);
  const goNext = () => setActive((a) => (a + 1) % n);

  return (
    <section
      id="projects"
      className="container mx-auto px-2 md:px-6 py-16 md:py-24 scroll-mt-24"
    >
      <div className="space-y-4 md:mb-8 animate-fade-in">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          Projects
        </span>
        <h2 className="text-4xl md:text-5xl font-bold leading-tight">
          Things I&#39;ve{" "}
          <span className="font-serif italic font-normal text-primary glow-text">
            built
          </span>
        </h2>
      </div>

      <div className="grid lg:grid-cols-2 md:gap-6 items-stretch animate-fade-in animation-delay-200">
        <div className="order-2 lg:order-1 bg-card border border-border rounded-xl shadow-lg overflow-hidden flex flex-col">
          <div className="h-px w-full bg-linear-to-r from-transparent via-primary/60 to-transparent" />

          <div className="flex items-center bg-background/60 border-b border-border overflow-x-auto">
            <div className="flex items-center gap-2 px-4 py-3 shrink-0">
              <div className="h-3 w-3 rounded-full bg-red-500/80" />
              <div className="h-3 w-3 rounded-full bg-orange-400/80" />
              <div className="h-3 w-3 rounded-full bg-green-400/80" />
            </div>
            <div className="flex">
              {projects.map((p, i) => (
                <button
                  key={p.file}
                  onClick={() => setActive(i)}
                  aria-current={i === active}
                  className={`px-4 md:py-3 text-xs font-mono border-r border-border whitespace-nowrap transition-colors ${
                    i === active
                      ? "bg-card text-foreground"
                      : "text-muted-foreground hover:text-foreground/80"
                  }`}
                >
                  {p.file}
                </button>
              ))}
            </div>
          </div>

          <div
            key={active}
            className="relative p-6 lg:p-8 flex flex-col justify-between flex-1 md:h-105 overflow-y-auto animate-fade-in"
          >
            <div className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 bg-primary/10 rounded-full blur-3xl" />

            <code className="font-mono text-xs md:text-sm block relative leading-relaxed">
              <div>
                <span className="text-primary">const</span>{" "}
                <span className="text-foreground">project</span>{" "}
                <span className="text-muted-foreground">=</span>{" "}
                <span className="text-muted-foreground">{"{"}</span>
              </div>
              <div className="pl-6">
                <span className="text-foreground/80">name:</span>{" "}
                <span className="text-muted-foreground">&#39;</span>
                <span className="text-primary">{project.name}</span>
                <span className="text-muted-foreground">&#39;,</span>
              </div>
              <div className="pl-6">
                <span className="text-foreground/80">type:</span>{" "}
                <span className="text-muted-foreground">&#39;</span>
                <span className="text-primary">{project.type}</span>
                <span className="text-muted-foreground">&#39;,</span>
              </div>
              <div className="pl-6">
                <span className="text-foreground/80">stack:</span>
                <span className="text-muted-foreground">{"["}</span>
                <div className="pl-6 flex flex-wrap">
                  {project.stack.map((tech, i) => (
                    <span key={tech} className="mr-1">
                      <span className="text-muted-foreground">&#39;</span>
                      <span className="text-primary/80">{tech}</span>
                      <span className="text-muted-foreground">&#39;</span>
                      {i < project.stack.length - 1 && (
                        <span className="text-muted-foreground">, </span>
                      )}
                    </span>
                  ))}
                </div>
                <span className="text-muted-foreground">{"],"}</span>
              </div>
              <div className="pl-6">
                <span className="text-foreground/80">description:</span>{" "}
                <span className="text-muted-foreground">&#39;</span>
                <span className="text-foreground/70">
                  {project.description}
                </span>
                <span className="text-muted-foreground">&#39;,</span>
              </div>
              <div>
                <span className="text-muted-foreground">{"};"}</span>
              </div>
            </code>

            <div className="flex flex-wrap gap-3 mt-6 relative">
              {project.live && (
                <a
                  href={`https://${project.live}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass hover:border-primary/50 hover:text-primary text-sm transition-colors"
                >
                  <ExternalLinkIcon className="w-4 h-4" />
                  {project.live}
                </a>
              )}
              <a
                href={`https://${project.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass hover:border-primary/50 hover:text-primary text-sm transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                Source
              </a>
            </div>
          </div>

          <div className="px-4 lg:px-8 py-3 border-t border-border text-xs text-muted-foreground flex justify-between items-center">
            <span>UTF-8</span>
            <span>TypeScript</span>
            <span>
              project {active + 1} / {n}
            </span>
          </div>
        </div>

        <div
          className="order-1 lg:order-2 relative flex items-center justify-center h-80 sm:h-96 md:h-105 outline-none"
          style={{ perspective: "1400px" }}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") goPrev();
            if (e.key === "ArrowRight") goNext();
          }}
        >
          {projects.map((p, i) => {
            const diff = circularDiff(i, active, n);
            const abs = Math.abs(diff);
            const isActive = diff === 0;
            const hidden = abs > 1;

            return (
              <button
                key={p.file}
                onClick={() => setActive(i)}
                aria-label={`Ver proyecto ${p.name}`}
                aria-hidden={!isActive}
                tabIndex={-1}
                className="absolute top-1/2 left-1/2 rounded-2xl overflow-hidden border border-border shadow-2xl transition-all duration-500 ease-out"
                style={{
                  width: "80%",
                  aspectRatio: "16 / 10",
                  zIndex: 20 - abs,
                  opacity: hidden ? 0 : isActive ? 1 : 0.45,
                  pointerEvents: hidden ? "none" : "auto",
                  cursor: isActive ? "default" : "pointer",
                  transform: `translate(-50%, -50%) translateX(${diff * 42}%) scale(${
                    isActive ? 1 : 0.82
                  }) rotateY(${diff * -18}deg)`,
                }}
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover object-top"
                />
                {!isActive && (
                  <div className="absolute inset-0 bg-background/60" />
                )}
              </button>
            );
          })}

          <button
            onClick={goPrev}
            aria-label="Proyecto anterior"
            className="absolute left-0 md:-left-2 z-30 grid place-items-center w-10 h-10 rounded-full glass border border-border hover:border-primary/50 hover:text-primary transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={goNext}
            aria-label="Siguiente proyecto"
            className="absolute right-0 md:-right-2 z-30 grid place-items-center w-10 h-10 rounded-full glass border border-border hover:border-primary/50 hover:text-primary transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
