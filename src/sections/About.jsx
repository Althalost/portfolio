import CoderProfileCard from "../components/CoderProfileCard";

const facts = [
  { label: "Location", value: "São Paulo, Brazil" },
  { label: "Focus", value: "React, Next.js & TypeScript" },
  { label: "Background", value: "ERP/CRM Operations → Software Dev" },
  { label: "Availability", value: "Immediate" },
];

export function About() {
  return (
    <section
      id="about"
      className="container mx-auto px-6 py-8 md:py-24 scroll-mt-24"
    >
      <div className="grid lg:grid-cols-2 gap-12 items-stretch">
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in">
              From business processes to{" "}
              <span className="font-serif italic font-normal text-primary glow-text">
                clean code
              </span>
            </h2>
          </div>

          <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
            <p>
              I'm a Full-Stack developer based in São Paulo, focused on React,
              Next.js and TypeScript. I build complete products — secure
              authentication, payment integrations, RESTful APIs — with an eye
              for clean, maintainable code.
            </p>
            <p>
              Before moving into software, I spent years working inside ERP and
              CRM environments, analyzing data flows and business processes.
              That background still shapes how I build today: I think about how
              the code fits the real needs of the business behind it, not just
              the ticket in front of me.
            </p>
            <p>
              I moved from Caracas to São Paulo in 2024, and I'm currently
              finishing my degree in Systems Analysis and Development while
              shipping full-stack projects on the side. Available immediately.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 animate-fade-in animation-delay-400">
            {facts.map((fact) => (
              <div key={fact.label} className="glass rounded-xl px-4 py-3">
                <p className="text-xs text-muted-foreground uppercase tracking-wide">
                  {fact.label}
                </p>
                <p className="text-sm font-medium mt-1">{fact.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex flex-col animate-fade-in animation-delay-600">
          <CoderProfileCard />
        </div>
      </div>
    </section>
  );
}
