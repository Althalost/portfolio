import { Button } from "@/components/Button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Timeline", href: "#timeline" },
  { name: "Projects", href: "#projects" },
];

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-transparent glass shadow-md z-50">
      <div className="container mx-auto px-4 py-3">
        <nav className="flex items-center justify-between">
          <div className="text-xl font-bold">
            <a
              href="#"
              className="tracking-light hover:text-primary focus:ring-0"
            >
              PL<span className="text-primary">.</span>
            </a>
          </div>
          <div className="hidden md:flex">
            <ul className="flex space-x-4 glass rounded-full py-1 items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden md:flex">
            <Button
              size="small"
              onClick={() => {
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Contact Me
            </Button>
          </div>

          <button
            className="md:hidden relative z-50 p-2 text-foreground transition-all duration-300 ease-in-out hover:text-primary"
            onClick={handleMobileMenuToggle}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <div
              className={`transition-transform duration-300 ease-in-out ${mobileMenuOpen ? "rotate-90 scale-110" : "rotate-0"}`}
            >
              {mobileMenuOpen ? (
                <X
                  size={24}
                  className="animate-in fade-in zoom-in-50 duration-200"
                />
              ) : (
                <Menu
                  size={24}
                  className="animate-in fade-in zoom-in-50 duration-200"
                />
              )}
            </div>
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden glass-strong animate-fade-in">
            <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
              <ul className="flex flex-col gap-4 ">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-lg text-muted-foreground hover:text-foreground py-2"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              <Button
                size="full"
                onClick={() => {
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Contact Me
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
