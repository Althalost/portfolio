import { useState } from "react";

const GraduationIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 14l9-5-9-5-9 5 9 5z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
    />
  </svg>
);

const MessageIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
    />
  </svg>
);

const ChartIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
    />
  </svg>
);

const CodeIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
);

const iconMap = {
  education: <GraduationIcon />,
  support: <MessageIcon />,
  analytics: <ChartIcon />,
  dev: <CodeIcon />,
};

const items = [
  {
    period: "2020–24",
    title: "Computer Engineering",
    place: "Universidad Politécnica de Caracas",
    desc: "Software fundamentals. Not completed — relocated to Brazil.",
    tag: "Education",
    icon: "education",
  },
  {
    period: "2023–24",
    title: "B2C Customer Support",
    place: "Directa Group",
    desc: "CRM case handling, real-time data analysis. ~3.9/5 satisfaction.",
    tag: "Operations",
    icon: "support",
  },
  {
    period: "2025–26",
    title: "ERP Operations Analyst",
    place: "Biasi Tanques",
    desc: "Audited invoices up to R$1.2M, controlled output across 20+ tanks.",
    tag: "Operations",
    icon: "analytics",
  },
  {
    period: "2026",
    title: "Systems Analysis & Dev",
    place: "UNICID, São Paulo",
    desc: "Ongoing degree, expected 2027, alongside full-stack projects.",
    tag: "Education",
    icon: "education",
    current: true,
  },
  {
    period: "2026",
    title: "Hunotask & Huno E-commerce",
    place: "Personal projects",
    desc: "Full-stack: auth, payments, RLS, REST APIs — Next.js, TypeScript, Supabase.",
    tag: "Dev",
    icon: "dev",
    current: true,
  },
];

const themeStyles = {
  Education: {
    dot: "border-indigo-500/50 text-indigo-400 shadow-[0_0_15px_rgba(129,140,248,0.15)]",
  },
  Operations: {
    dot: "border-sky-500/50 text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.15)]",
  },
  Dev: {
    dot: "border-violet-500/50 text-violet-400 shadow-[0_0_15px_rgba(167,139,250,0.15)]",
  },
};

export function Timeline() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="timeline"
      className="container mx-auto px-6 py-8 md:py-24 scroll-mt-24 relative overflow-hidden border-b border-white/5"
    >
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-200 h-80 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 space-y-12">
        <div className="space-y-4">
          <div className="animate-fade-in">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary select-none">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              Timeline
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in">
            Career{" "}
            <span className="font-serif italic font-normal text-primary glow-text">
              roadmap
            </span>
          </h2>
        </div>

        <div className="relative flex flex-col md:flex-row md:items-start w-full gap-2 md:gap-0 animate-fade-in animation-delay-200">
          <div
            className="absolute bg-white/5 
            left-4.5 top-9 bottom-6 w-px 
            md:left-0 md:right-0 md:top-4.5 md:h-px md:w-full md:bottom-auto"
          />

          {items.map((item, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="relative flex flex-row md:flex-col flex-1 text-left py-3 md:py-0 md:pr-4 group focus:outline-none"
            >
              <span
                className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-4 ring-[#0a0a12] bg-[#11111a] border transition-all duration-300 ${
                  themeStyles[item.tag].dot
                } ${
                  active === i
                    ? "scale-110 border-white text-white shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                    : "group-hover:border-white/60"
                }`}
              >
                {iconMap[item.icon]}
              </span>

              <div className="ml-4 md:ml-0 md:mt-4 w-full">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-muted-foreground/60">
                    {item.period}
                  </span>
                  {item.current && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
                  )}
                </div>
                <h3
                  className={`text-sm font-medium leading-snug mt-0.5 transition-colors ${active === i ? "text-white" : "text-slate-300 group-hover:text-white"}`}
                >
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {item.place}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="w-full transition-all duration-300 ease-in-out animate-fade-in animation-delay-400">
          <div className="glass rounded-xl p-6 flex flex-col sm:flex-row sm:items-start gap-4">
            <div className="text-xs px-3 py-1.5 rounded-md font-mono border border-white/10 glass text-primary font-medium self-start">
              {items[active].tag}
            </div>

            <div className="flex-1">
              <span className="text-xs font-mono text-muted-foreground">
                {items[active].period}
              </span>
              <h4 className="text-base font-semibold text-white mt-0.5">
                {items[active].title}{" "}
                <span className="text-sm font-normal text-muted-foreground">
                  @ {items[active].place}
                </span>
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed mt-3 max-w-3xl">
                {items[active].desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
