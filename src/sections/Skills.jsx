import GlowLine from "../components/GlowLine";

const skillsArray = [
  { name: "React", slug: "react" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "MySql", slug: "mysql" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "MongoDB", slug: "mongodb" },
  { name: "Redis", slug: "redis" },
  { name: "Vercel", slug: "vercel" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
  { name: "Jest", slug: "jest" },
  { name: "Git", slug: "git" },
];

function MarqueeRow({ items, reverse = false, duration = "26s" }) {
  return (
    <div
      className="flex w-max will-change-transform hover:[animation-play-state:paused]"
      style={{
        animation: `marquee ${duration} linear infinite`,
        animationDirection: reverse ? "reverse" : "normal",
      }}
    >
      {[...items, ...items, ...items].map((skill, idx) => (
        <div
          key={idx}
          className="group shrink-0 flex items-center gap-2 mx-2 px-5 py-2.5 rounded-full glass hover:border-primary/50 transition-colors"
        >
          <img
            src={`https://cdn.simpleicons.org/${skill.slug}/8b7cf6`}
            alt=""
            className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity"
          />
          <span className="text-sm font-medium text-foreground/80 group-hover:text-foreground transition-colors whitespace-nowrap">
            {skill.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      className="relative mt-10 animate-fade-in animation-delay-300"
    >
      <GlowLine orientation="horizontal" position="100%" color="primary" />
      <GlowLine orientation="horizontal" position="26%" color="primary" />
      <div className="pointer-events-none absolute inset-x-0 -top-10 h-32 bg-primary/20 blur-3xl" />

      <p className="relative text-sm md:text-sm pb-6 text-white/90 font-bold mt-4 text-center tracking-wide animate-bounce z-0">
        Technologies I work with
      </p>
      <div className="relative mx-4 md:mx-12 rounded-3xl glass-strong py-8 overflow-hidden">
        <div className="space-y-4 mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <MarqueeRow items={skillsArray} duration="28s" />
          <MarqueeRow
            items={[...skillsArray].reverse()}
            reverse
            duration="24s"
          />
        </div>
      </div>
    </section>
  );
}
