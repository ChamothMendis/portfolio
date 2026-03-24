"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/* ── Scroll progress bar ── */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "left" }}
      className="fixed top-0 left-0 right-0 h-[1px] bg-white/40 z-[9500] origin-left"
    />
  );
}

/* ── Section tracker dots ── */
const SECTIONS = ["#hero", "#about", "#skills", "#projects", "#contact"];

export function SectionDots() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach((sel, i) => {
      const el = document.querySelector(sel);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(i); },
        { threshold: 0.4 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[9000] hidden xl:flex flex-col gap-3 items-center">
      {SECTIONS.map((s, i) => (
        <a key={s} href={s} data-hover>
          <motion.div
            animate={{
              width:  active === i ? 20 : 4,
              height: 4,
              backgroundColor: active === i ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.2)",
            }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-full"
          />
        </a>
      ))}
    </div>
  );
}

/* ── Live clock (cinematic HUD feel) ── */
export function LiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = () => {
      const d = new Date();
      setTime(d.toLocaleTimeString("en-US", { hour12: false }));
    };
    fmt();
    const t = setInterval(fmt, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="fixed bottom-6 left-8 z-[9000] hidden md:block pointer-events-none">
      <p className="font-body text-[9px] tracking-[0.25em] text-white/15 tabular-nums">
        {time}
      </p>
    </div>
  );
}
