"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount]       = useState(5);
  const [phase, setPhase]       = useState<"count"|"flash"|"done">("count");
  const [linePos, setLinePos]   = useState(0);
  const canvasRef               = useRef<HTMLCanvasElement>(null);

  // Scratchy film-grain on canvas during countdown
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let raf: number;

    const draw = () => {
      // ⚠️ GUARD CLAUSE: Wait for the browser to apply CSS dimensions
      if (canvas.offsetWidth === 0 || canvas.offsetHeight === 0) {
        raf = requestAnimationFrame(draw);
        return;
      }

      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const id = ctx.createImageData(canvas.width, canvas.height);
      
      for (let i = 0; i < id.data.length; i += 4) {
        const v = Math.random() * 80;
        id.data[i] = id.data[i+1] = id.data[i+2] = v;
        id.data[i+3] = 28;
      }
      ctx.putImageData(id, 0, 0);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Countdown + scratch line
  useEffect(() => {
    if (phase !== "count") return;
    const interval = setInterval(() => {
      setCount(c => {
        if (c <= 1) {
          clearInterval(interval);
          setPhase("flash");
          setTimeout(() => { setPhase("done"); onComplete(); }, 500);
          return 0;
        }
        return c - 1;
      });
    }, 520);

    const lineInterval = setInterval(() => {
      setLinePos(Math.random() * 100);
    }, 80);

    return () => { clearInterval(interval); clearInterval(lineInterval); };
  }, [phase, onComplete]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="loader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[99999] bg-black flex items-center justify-center overflow-hidden"
        >
          {/* Film grain canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

          {/* Vertical scratch line */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-white/20 pointer-events-none transition-none"
            style={{ left: `${linePos}%`, filter: "blur(0.5px)" }}
          />

          {/* Horizontal scratch lines */}
          {[20, 45, 70, 88].map(p => (
            <div key={p} className="absolute left-0 right-0 h-px bg-white/10 pointer-events-none"
              style={{ top: `${p}%`, opacity: Math.random() > 0.5 ? 1 : 0 }} />
          ))}

          {/* Frame number top-left */}
          <div className="absolute top-6 left-8 font-body text-[9px] tracking-[0.3em] text-white/30 uppercase">
            FRAME {String(count * 24).padStart(4, "0")}
          </div>

          {/* Frame number top-right */}
          <div className="absolute top-6 right-8 font-body text-[9px] tracking-[0.3em] text-white/30 uppercase">
            35mm · 24fps
          </div>

          {phase === "flash" ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-white"
            />
          ) : (
            <div className="relative flex flex-col items-center gap-8">
              {/* Circle countdown — like a real film leader */}
              <div className="relative w-40 h-40">
                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                  <motion.circle
                    cx="50" cy="50" r="45"
                    fill="none"
                    stroke="rgba(255,255,255,0.6)"
                    strokeWidth="1"
                    strokeDasharray={`${2 * Math.PI * 45}`}
                    strokeDashoffset={`${2 * Math.PI * 45 * (1 - count / 5)}`}
                    strokeLinecap="round"
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                  {/* Cross lines */}
                  <line x1="50" y1="5" x2="50" y2="95" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                  <line x1="5" y1="50" x2="95" y2="50" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                  <circle cx="50" cy="50" r="3" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
                </svg>
                {/* Big number */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={count}
                      initial={{ opacity: 0, scale: 1.4 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.3 }}
                      className="font-display text-7xl font-bold text-white"
                    >
                      {count}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              <p className="font-body text-[9px] tracking-[0.5em] text-white/25 uppercase">
                Loading Portfolio
              </p>
            </div>
          )}

          {/* Sprocket holes — left */}
          <div className="absolute left-3 top-0 bottom-0 flex flex-col justify-around py-4">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="w-3 h-4 rounded-sm border border-white/15" />
            ))}
          </div>
          {/* Sprocket holes — right */}
          <div className="absolute right-3 top-0 bottom-0 flex flex-col justify-around py-4">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="w-3 h-4 rounded-sm border border-white/15" />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}