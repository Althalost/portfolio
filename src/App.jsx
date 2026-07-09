import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Skills } from "@/sections/Skills";
import { Timeline } from "@/sections/Timeline";
import { Projects } from "@/sections/Projects";
import { Contact } from "@/sections/Contact";
import { Navbar } from "@/layout/Navbar";

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-background">
      <Navbar />
      <main className="w-full flex flex-col">
        <Hero />
        <Skills />
        <About />
        <Timeline />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
