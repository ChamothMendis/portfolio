"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Cursor }        from "@/components/ui/Cursor";
import { GrainOverlay }  from "@/components/ui/GrainOverlay";
import { NavBar }        from "@/components/ui/NavBar";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { ScrollProgress, SectionDots, LiveClock } from "@/components/ui/HUD";
import { About }         from "@/components/about/About";
import { Process }       from "@/components/about/Process";
import { Skills }        from "@/components/skills/Skills";
import { Projects }      from "@/components/projects/Projects";
import { Contact }       from "@/components/contact/Contact";

// Hero needs WebGL — only load client-side
const Hero = dynamic(() => import("@/components/hero/Hero"), {
  ssr: false,
  loading: () => (
    <div className="h-screen w-full bg-black flex items-center justify-center">
      <div className="text-ash-600 font-body text-xs tracking-[0.3em] uppercase animate-pulse">
        Loading…
      </div>
    </div>
  ),
});

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) return;
    let lenis: import("lenis").default | null = null;
    (async () => {
      const Lenis = (await import("lenis")).default;
      lenis = new Lenis({
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        touchMultiplier: 2,
      });
      function raf(time: number) {
        lenis?.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    })();
    return () => { lenis?.destroy(); };
  }, [loaded]);

  return (
    <>
      <LoadingScreen onComplete={() => setLoaded(true)} />
      <main className="relative bg-black min-h-screen overflow-x-hidden">
        <Cursor />
        <GrainOverlay />
        <ScrollProgress />
        <SectionDots />
        <LiveClock />
        <NavBar />
        <Hero />
        <About />
        <Process />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
