"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const CREDITS = [
  { role: "Directed by",         value: "Chamoth Mendis"                        },
  { role: "Starring",            value: "React · Three.js · Tailwind CSS"  },
  { role: "Visual Effects",      value: "WebGL · Framer Motion · GSAP"     },
  { role: "Backend",             value: "No Backend"      },
  { role: "Deployment",          value: "Vercel"             },
  { role: "Special Thanks",      value: "Open Source Community"             },
  { role: "A Production of",     value: "Mendiz Studios"                 },
];

/* ── Animated text that fills letter by letter ── */
function FillText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false });
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    if (inView) setFilled(true);
  }, [inView]);

  return (
    <span ref={ref} className="relative inline-block overflow-hidden">
      {/* outline base */}
      <span
        className="font-display font-bold tracking-tighter select-none"
        style={{
          WebkitTextStroke: "1px rgba(255,255,255,0.3)",
          color: "transparent",
        }}
        aria-hidden
      >
        {text}
      </span>
      {/* filling overlay */}
      <span
        className="font-display font-bold tracking-tighter absolute inset-0 overflow-hidden text-white transition-[width] ease-out"
        style={{
          width: filled ? "100%" : "0%",
          transitionDuration: "1.8s",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </span>
    </span>
  );
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end end"] });
  const creditsY = useTransform(scrollYProgress, [0, 1], [120, -40]);
  const inView = useInView(sectionRef, { once: false, margin: "-100px" });

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-black min-h-screen flex flex-col items-center justify-center overflow-hidden border-t border-white/5 py-32 px-8"
    >
      {/* Bg giant number */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="font-display text-[40vw] font-bold text-white/[0.012] leading-none">
          FIN
        </span>
      </div>

      {/* Radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(255,255,255,0.03) 0%, transparent 70%)" }} />

      {/* Credits roll */}
      <motion.div
        style={{ y: creditsY }}
        className="relative z-10 text-center mb-16 space-y-5"
      >
        {/* Film roll top */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-3 mb-10"
        >
          {[...Array(12)].map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full border border-white/20" />
          ))}
        </motion.div>

        {CREDITS.map((c, i) => (
          <motion.div
            key={c.role}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 + i * 0.12, duration: 0.7 }}
            className="space-y-1"
          >
            <p className="font-body text-[9px] tracking-[0.35em] uppercase text-ash-600">
              {c.role}
            </p>
            <p className="font-body text-sm tracking-[0.1em] text-ash-300">
              {c.value}
            </p>
          </motion.div>
        ))}

        {/* Film roll bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="flex items-center justify-center gap-3 mt-10"
        >
          {[...Array(12)].map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full border border-white/20" />
          ))}
        </motion.div>
      </motion.div>

      {/* Section label */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="font-body text-[10px] tracking-[0.35em] uppercase text-ash-500 flex items-center gap-3 mb-6 relative z-10"
      >
        <span className="hr-accent" /> Chapter IV — End Credits
      </motion.p>

      {/* Giant CTA email */}
      <div className="relative z-10 text-center">
        <p className="font-body text-[10px] tracking-[0.3em] uppercase text-ash-600 mb-4">
          Ready to make something?
        </p>
        <motion.a
          href="mailto:you@example.com"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="block font-display text-[clamp(2.5rem,9vw,8rem)] font-bold leading-none tracking-tighter text-center"
          data-hover
          style={{ lineHeight: 0.9 }}
        >
          <FillText text="LET'S TALK." />
        </motion.a>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="font-body text-[10px] tracking-[0.25em] text-ash-700 mt-4 uppercase"
        >
          you@example.com
        </motion.p>
      </div>

      {/* Social links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1, duration: 0.6 }}
        className="relative z-10 flex items-center gap-8 mt-20"
      >
        {[
          { label: "GitHub",   href: "https://github.com"   },
          { label: "LinkedIn", href: "https://linkedin.com" },
          { label: "Twitter",  href: "https://x.com"        },
          { label: "Résumé",   href: "/resume.pdf"          },
        ].map((s, i) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-[10px] tracking-[0.25em] uppercase text-ash-600 hover:text-white transition-colors relative group"
            data-hover
          >
            {s.label}
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-white/40 group-hover:w-full transition-all duration-300" />
          </a>
        ))}
      </motion.div>

      {/* Bottom footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-6 left-0 right-0 flex justify-between items-center px-8 md:px-20 z-10"
      >
        <p className="font-body text-[9px] tracking-widest text-ash-800 uppercase">
          © {new Date().getFullYear()} Your Name
        </p>
        <p className="font-body text-[9px] tracking-widest text-ash-800 uppercase">
          Built with Next.js + Three.js
        </p>
      </motion.div>
    </section>
  );
}
