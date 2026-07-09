import { ArrowRight, Download } from "lucide-react";
import { Button } from "../components/Button";
import { AnimatedButton } from "../components/AnimatedButton";

const GithubIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/hero-bg.png"
          alt="Hero Image Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/60 to-background" />
      </div>

      <div className="container mx-auto px-6 pt-13 md:pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <div className="animate-fade-in">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  Software Engineer - React Specialist
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in">
                Crafting <span className="text-primary glow-text">digital</span>
                <br />
                experiences with
                <br />
                <span className="font-serif italic font-normal text-white">
                  React
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                Hi, I'm Pablo, a passionate React developer dedicated to
                creating seamless and engaging web experiences. With a focus on
                performance and user-centric design, I bring ideas to life
                through clean and efficient code.
              </p>
            </div>
            <div className="flex gap-4 animate-fade-in h-16 animation-delay-400">
              <Button
                size="medium"
                className="group px-6 shadow-xl transition-all duration-300 hover:shadow-primary/40 hover:-translate-y-0.5"
                onClick={() => {
                  window.location.href = `mailto:${import.meta.env.VITE_CONTACT_EMAIL}`;
                }}
              >
                Contact Me
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <AnimatedButton
                onClick={() =>
                  window.open("/Pablo_Lopez_CV_FullStack_Online.pdf", "_blank")
                }
              >
                <span>Get Resume</span>
                <Download className="w-5 h-5 ml-4" />
              </AnimatedButton>
            </div>

            <div className="flex items-center gap-4 animate-fade-in animation-delay-400 align-middle">
              <span className="text-sm text-muted-foreground">Follow me: </span>
              {[
                {
                  Icon: GithubIcon,
                  href: "https://github.com/althalost",
                },
                {
                  Icon: LinkedinIcon,
                  href: "https://www.linkedin.com/in/pablo-elias-lópez-marcano-114345208",
                },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300 flex items-center justify-center"
                >
                  <social.Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="aspect-4/5 max-w-md mx-auto rounded-xl ring-1 ring-primary/70 p-5 glass bg-primary/10 animate-fade-in animation-delay-600">
              <img
                src="me.jpeg"
                alt="Pablo Lopez"
                className="aspect-4/5 rounded-xl object-cover"
              />
              <div className="absolute -bottom-4 right-4 glass-strong rounded-full px-4 py-3 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium">
                    Available for works
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
