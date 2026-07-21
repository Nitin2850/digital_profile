import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="text-center py-12 text-xs text-[#8b7d6b] border-t border-white/5 relative">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#b8956f] to-transparent opacity-30" />
        <div className="space-y-2">
          <p>Built by Nitin a Harry Potter fan</p>
          <p className="text-[#6b6355]">
            A dark, cinematic journey inspired by the wizarding world
          </p>
          <p className="gradient-text font-bold text-sm mt-4">
            © 2026 Nitin
          </p>
        </div>
      </footer>
    </>
  );
}
