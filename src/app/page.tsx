import ScrollyCanvas from '@/components/ScrollyCanvas';
import Overlay from '@/components/Overlay';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Resume from '@/components/Resume';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="bg-black text-white selection:bg-indigo-500/40 min-h-screen">

      {/* 500vh Scrollytelling sequence restoring original core mechanic */}
      <div className="relative h-[500vh] w-full">
        <ScrollyCanvas />
        <Overlay />
      </div>
      <About />
      <Skills />
      <Projects />
      <Resume />
      <Contact />

      {/* Footer */}
      <footer className="py-8 bg-zinc-950 border-t border-white/5 flex flex-col items-center justify-center text-zinc-500 text-sm gap-2 z-20 relative">
        <p className="tracking-widest uppercase text-xs">&copy; {new Date().getFullYear()} Muhammed Muhsin Abdul Basheer.</p>
        <p>Built with Next.js, Framer Motion &amp; Three.js</p>
      </footer>
    </main>
  );
}
