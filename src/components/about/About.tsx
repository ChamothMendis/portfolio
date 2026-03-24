"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

function RevealLine({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        initial={{ y: "110%", opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function StatCard({ num, label }: { num: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6 }}
      className="border border-white/10 p-6 group hover:border-white/30 transition-colors duration-500"
      data-hover
    >
      <p className="font-display text-5xl font-bold text-white mb-2 group-hover:text-ash-200 transition-colors">
        {num}
      </p>
      <p className="font-body text-[10px] tracking-[0.25em] uppercase text-ash-500">{label}</p>
    </motion.div>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="about" ref={sectionRef} className="relative bg-black min-h-screen flex items-center py-32 px-8 md:px-20 overflow-hidden">

      {/* Parallax large number */}
      <motion.div
        style={{ y }}
        className="absolute right-0 top-1/2 -translate-y-1/2 font-display text-[25vw] font-bold text-white/[0.02] select-none pointer-events-none leading-none pr-4"
        aria-hidden
      >
        01
      </motion.div>

      {/* Subtle vertical line */}
      <div className="absolute left-8 md:left-20 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

      <div className="relative max-w-6xl w-full mx-auto grid md:grid-cols-[1fr_1.2fr] gap-20 md:gap-32 items-center">

        {/* Left — Text */}
        <div>
          <RevealLine delay={0}>
            <p className="font-body text-[10px] tracking-[0.35em] uppercase text-ash-500 mb-10 flex items-center gap-3">
              <span className="hr-accent" /> Chapter I — Protagonist
            </p>
          </RevealLine>

          <div className="space-y-1 mb-10">
            <RevealLine delay={0.1}>
              <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] font-bold leading-none tracking-tight text-white">
                I don't just
              </h2>
            </RevealLine>
            <RevealLine delay={0.18}>
              <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] font-bold leading-none tracking-tight">
                <span className="text-ash-500 italic">write code.</span>
              </h2>
            </RevealLine>
            <RevealLine delay={0.26}>
              <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] font-bold leading-none tracking-tight text-white">
                I craft worlds.
              </h2>
            </RevealLine>
          </div>

          <RevealLine delay={0.38}>
          <p className="font-sans text-lg md:text-lg font-medium leading-snug tracking-tight text-white/50 max-w-md">
  I'm a Software Engineering undergraduate obsessed with the intersection of
  systems thinking and cinematic craft. Whether architecting scalable APIs or
  sculpting 3D scenes in WebGL — every detail earns its place.
</p>
          </RevealLine>
          <br></br>
          <RevealLine delay={0.46}>
          <p className="font-sans text-medium md:text-lg font-medium leading-snug tracking-tight text-white/50 max-w-md">
              Currently open to work and collaborations where quality is
              non-negotiable.
            </p>
          </RevealLine>

          <RevealLine delay={0.54}>
            <div className="flex items-center gap-6 mt-10">
              <a
                href="/resume.pdf"
                className="font-body text-[10px] tracking-[0.3em] uppercase text-white border border-white/20 px-6 py-3 hover:bg-white hover:text-black transition-all duration-300"
                data-hover
              >
                Resume ↗
              </a>
              <a
                href="https://github.com"
                target="_blank"
                className="font-body text-[10px] tracking-[0.3em] uppercase text-ash-500 hover:text-white transition-colors"
                data-hover
              >
                GitHub →
              </a>
            </div>
          </RevealLine>
        </div>

        {/* Right — Portrait + stats */}
        <div className="space-y-6">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full aspect-[4/5] overflow-hidden group"
          >
            {/* Placeholder — replace with <Image src="/me.jpg" ... /> */}
            <div className="w-full h-full bg-ash-900 flex items-center justify-center relative">
              {/* Grid overlay */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              <span className="font-display text-9xl font-bold text-white/10 select-none">
                YN
              </span>
            </div>

            {/* Hover tint */}
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Corner accents */}
            <span className="absolute top-0 left-0 w-6 h-6 border-t border-l border-white/40" />
            <span className="absolute top-0 right-0 w-6 h-6 border-t border-r border-white/40" />
            <span className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-white/40" />
            <span className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-white/40" />

            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <p className="font-body text-[9px] tracking-[0.3em] text-ash-400 uppercase">
                Based in — Your City, Country
              </p>
            </div>
          </motion.div>

         
        </div>
      </div>
    </section>
  );
}
