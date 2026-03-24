"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

const ROW1 = ["React", "Next.js", "Java", "Node.js", "Python", "SQL", " JAVASCRIPT", "HTML", "ML", ];
const ROW2 = ["Three.js", "WebGL", "Tailwind CSS", "SEO", "Digital Marketing", "MongoDB", "Git", "REST APIs", "Figma"];

function SkillPill({ label, outline = false }: { label: string; outline?: boolean }) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={`
        skill-pill inline-block font-display text-[clamp(1.4rem,3vw,2.8rem)] font-bold uppercase tracking-tight
        mx-3 transition-all duration-300 cursor-default select-none whitespace-nowrap
        ${outline
          ? "text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.35)] hover:[-webkit-text-stroke:1.5px_rgba(255,255,255,1)] hover:text-white"
          : "text-white/20 hover:text-white"
        }
      `}
      data-hover
    >
      {label}
    </motion.span>
  );
}

/* ── Orbiting rings canvas accent ── */
function OrbitalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let raf: number;
    let t = 0;

    const rings = [
      { r: 90,  speed: 0.3,  particles: 12, offset: 0    },
      { r: 140, speed: -0.2, particles: 18, offset: 1.1  },
      { r: 180, speed: 0.15, particles: 24, offset: 2.2  },
    ];

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width  / 2;
      const cy = canvas.height / 2;

      rings.forEach(ring => {
        // Draw ring
        ctx.beginPath();
        ctx.arc(cx, cy, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255,255,255,0.04)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Particles along ring
        for (let i = 0; i < ring.particles; i++) {
          const angle = (i / ring.particles) * Math.PI * 2 + t * ring.speed + ring.offset;
          const px = cx + Math.cos(angle) * ring.r;
          const py = cy + Math.sin(angle) * ring.r;
          const brightness = Math.sin(t * 2 + i) * 0.5 + 0.5;
          ctx.beginPath();
          ctx.arc(px, py, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${0.1 + brightness * 0.5})`;
          ctx.fill();
        }

        // Leading glow dot
        const leadAngle = t * ring.speed + ring.offset;
        const lx = cx + Math.cos(leadAngle) * ring.r;
        const ly = cy + Math.sin(leadAngle) * ring.r;
        const grd = ctx.createRadialGradient(lx, ly, 0, lx, ly, 8);
        grd.addColorStop(0, "rgba(255,255,255,0.8)");
        grd.addColorStop(1, "rgba(255,255,255,0)");
        ctx.beginPath();
        ctx.arc(lx, ly, 8, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
      });

      t += 0.008;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}

export function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="relative bg-black overflow-hidden py-32 border-t border-white/5">

      {/* Orbital visual — right side */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[420px] h-[420px] opacity-60 pointer-events-none hidden lg:block">
        <OrbitalCanvas />
      </div>

      {/* Section header */}
      <div className="px-8 md:px-20 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-body text-[10px] tracking-[0.35em] uppercase text-ash-500 flex items-center gap-3 mb-4">
            <span className="hr-accent" /> Chapter II — Special Effects
          </p>
          <h2 className="font-display text-[clamp(2rem,4vw,4rem)] font-bold text-white tracking-tight">
            The Stack.
          </h2>
        </motion.div>
      </div>

      {/* Marquee rows */}
      <div className="space-y-4">
        {/* Row 1 — left */}
        <div className="flex overflow-hidden">
          <div className="flex animate-marquee-left">
            {[...ROW1, ...ROW1].map((s, i) => (
              <SkillPill key={i} label={s} outline />
            ))}
          </div>
        </div>

        {/* Row 2 — right */}
        <div className="flex overflow-hidden">
          <div className="flex animate-marquee-right">
            {[...ROW2, ...ROW2].map((s, i) => (
              <SkillPill key={i} label={s} />
            ))}
          </div>
        </div>

        {/* Row 3 — left again (slower) */}
        <div className="flex overflow-hidden" style={{ opacity: 0.4 }}>
          <div className="flex" style={{ animation: "marqueeLeft 55s linear infinite" }}>
            {[...ROW1.slice(3), ...ROW2.slice(5), ...ROW1.slice(3), ...ROW2.slice(5)].map((s, i) => (
              <SkillPill key={i} label={s} outline />
            ))}
          </div>
        </div>
      </div>

      {/* Category tags */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 2 } : {}}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="px-8 md:px-20 mt-16 flex flex-wrap gap-3"
      >
        {["Frontend","Backend","DevOps","3D / Creative","Data","Systems"].map((cat) => (
          <span
            key={cat}
            className="font-body text-[10px] tracking-[0.2em] uppercase text-ash-400 border border-white/15 px-4 py-2 hover:border-white/30 hover:text-ash-300 transition-all duration-300"
            data-hover
          >
            {cat}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
