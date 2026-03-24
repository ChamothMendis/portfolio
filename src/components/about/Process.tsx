"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const STEPS = [
  {
    num: "01",
    title: "Understand",
    body: "Every great product starts with deep listening. I dissect the problem space, identify constraints, and map out what success looks like — before a single line is written.",
    keyword: "RESEARCH",
  },
  {
    num: "02",
    title: "Architect",
    body: "Systems before syntax. I design for scalability first — schema, API contracts, data flow. The code that ships is the code that survives edge cases at 3am.",
    keyword: "DESIGN",
  },
  {
    num: "03",
    title: "Build",
    body: "Execution with craft. Clean commits, readable abstractions, and performance budgets respected. I write code as if the next engineer is a serial killer who knows my address.",
    keyword: "SHIP",
  },
  {
    num: "04",
    title: "Refine",
    body: "Shipping is the start. I iterate on real feedback, instrument with analytics, and obsessively shave milliseconds until the experience feels inevitable.",
    keyword: "ITERATE",
  },
];

function StepCard({ step, index }: { step: typeof STEPS[0]; index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
      className="relative grid md:grid-cols-[80px_1fr] gap-6 group"
    >
      {/* Number */}
      <div className="flex flex-col items-center">
        <span className="font-display text-[2.5rem] font-bold text-white/[0.07] group-hover:text-white/15 transition-colors duration-500 leading-none">
          {step.num}
        </span>
        {index < STEPS.length - 1 && (
          <div className="flex-1 w-px bg-gradient-to-b from-white/10 to-transparent mt-2 hidden md:block" />
        )}
      </div>

      {/* Content */}
      <div className="pb-12">
        <div className="flex items-center gap-4 mb-3">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
            {step.title}
          </h3>
          <span className="font-body text-[8px] tracking-[0.3em] uppercase text-ash-700 border border-white/8 px-2 py-1 hidden md:inline">
            {step.keyword}
          </span>
        </div>
        <p className="font-body text-sm leading-relaxed text-ash-500 max-w-md font-light">
          {step.body}
        </p>
      </div>
    </motion.div>
  );
}

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section
      ref={sectionRef}
      className="relative bg-black py-32 px-8 md:px-20 border-t border-white/5 overflow-hidden"
    >
      {/* Parallax label */}
      <motion.div
        style={{ y }}
        className="absolute left-0 top-1/2 -translate-y-1/2 font-display text-[22vw] font-bold text-white/[0.018] leading-none select-none pointer-events-none whitespace-nowrap"
        aria-hidden
      >
        PROCESS
      </motion.div>

      <div className="relative max-w-3xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="font-body text-[10px] tracking-[0.35em] uppercase text-ash-500 flex items-center gap-3 mb-4">
              <span className="hr-accent" /> How I Work
            </p>
            <h2 className="font-display text-[clamp(2rem,4vw,4rem)] font-bold text-white tracking-tight">
              The Method.
            </h2>
          </motion.div>
        </div>

        {/* Steps */}
        <div>
          {STEPS.map((s, i) => <StepCard key={s.num} step={s} index={i} />)}
        </div>
      </div>
    </section>
  );
}
