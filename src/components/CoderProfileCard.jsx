const coderData = {
  name: "Pablo Lopez",
  role: "Full-Stack Developer",
  seniority: "Junior",
  location: "São Paulo",
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Tailwind CSS",
    "Git",
  ],
  highlights: [
    "2 full-stack products shipped end-to-end",
    "Auth, payments & RESTful APIs, from scratch",
    "Analytical mindset from years in business operations",
  ],
};

export default function CoderProfileCard() {
  return (
    <div className="w-full mx-auto bg-card border border-border relative rounded-xl shadow-lg overflow-hidden">
      <div className="h-px w-full bg-linear-to-r from-transparent via-primary/60 to-transparent" />

      <div className="px-4 lg:px-8 py-5 flex justify-between items-center bg-background/60 border-b border-border">
        <div className="flex flex-row space-x-2">
          <div className="h-3 w-3 rounded-full bg-red-500/80" />
          <div className="h-3 w-3 rounded-full bg-orange-400/80" />
          <div className="h-3 w-3 rounded-full bg-green-400/80" />
        </div>
        <div className="text-xs text-muted-foreground font-mono">coder.js</div>
      </div>

      <div className="overflow-hidden px-4 lg:px-8 py-4 lg:py-8 relative">
        <div className="pointer-events-none absolute -top-24 -left-24 w-56 h-56 bg-primary/10 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-56 h-56 bg-primary/10 rounded-full blur-3xl" />

        <div className="relative flex">
          <div className="hidden md:flex flex-col items-end pr-4 text-muted-foreground font-mono text-xs">
            {Array.from({ length: 18 }, (_, i) => (
              <div key={i} className="leading-relaxed select-none opacity-50">
                {i + 1}
              </div>
            ))}
          </div>

          <code className="font-mono text-xs md:text-sm lg:text-base w-full">
            <div>
              <span className="mr-2 text-primary">const</span>
              <span className="mr-2 text-foreground">coder</span>
              <span className="mr-2 text-muted-foreground">=</span>
              <span className="text-muted-foreground">{"{"}</span>
            </div>
            <div className="pl-6">
              <span className="text-foreground/80">name:</span>{" "}
              <span className="text-muted-foreground">&#39;</span>
              <span className="text-primary">{coderData.name}</span>
              <span className="text-muted-foreground">&#39;,</span>
            </div>
            <div className="pl-6">
              <span className="text-foreground/80">role:</span>{" "}
              <span className="text-muted-foreground">&#39;</span>
              <span className="text-primary">{coderData.role}</span>
              <span className="text-muted-foreground">&#39;,</span>
            </div>
            <div className="pl-6">
              <span className="text-foreground/80">seniority:</span>{" "}
              <span className="text-muted-foreground">&#39;</span>
              <span className="text-primary">{coderData.seniority}</span>
              <span className="text-muted-foreground">&#39;,</span>
            </div>
            <div className="pl-6">
              <span className="text-foreground/80">skills:</span>
              <span className="text-muted-foreground">{"["}</span>
              <div className="pl-6 flex flex-wrap">
                {coderData.skills.map((skill, index) => (
                  <span key={skill} className="mr-1">
                    <span className="text-muted-foreground">&#39;</span>
                    <span className="text-primary/80">{skill}</span>
                    <span className="text-muted-foreground">&#39;</span>
                    {index < coderData.skills.length - 1 && (
                      <span className="text-muted-foreground">, </span>
                    )}
                  </span>
                ))}
              </div>
              <span className="text-muted-foreground">{"],"}</span>
            </div>
            <div className="pl-6">
              <span className="text-foreground/80">highlights:</span>
              <span className="text-muted-foreground">{"["}</span>
              <div className="pl-6 flex">
                {coderData.highlights.map((highlight, index) => (
                  <span key={highlight} className="mr-1">
                    <span className="text-muted-foreground">&#39;</span>
                    <span className="text-primary/80">{highlight}</span>
                    <span className="text-muted-foreground">&#39;</span>
                    {index < coderData.highlights.length - 1 && (
                      <span className="text-muted-foreground">, </span>
                    )}
                  </span>
                ))}
              </div>
              <span className="text-muted-foreground">{"],"}</span>
            </div>
            <div>
              <span className="text-muted-foreground">{"};"}</span>
            </div>
            <div>
              <span className="text-muted-foreground"> </span>
            </div>
          </code>
        </div>
      </div>

      <div className="px-4 lg:px-8 pb-4 mt-4 border-t border-border pt-3 text-xs text-muted-foreground flex justify-between items-center">
        <span>UTF-8</span>
        <span>JavaScript</span>
        <span>Ln 12, Col 2</span>
      </div>
    </div>
  );
}
