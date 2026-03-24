"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface Project {
  id:     string;
  num:    string;
  title:  string;
  desc:   string;
  tech:   string[];
  year:   string;
  url:    string;
  accent: string;
}

const PROJECTS: Project[] = [
  {
    id: "MJ 3D",
    num: "01",
    title: "MJ 3D Experience",
    desc: "Context-aware AI assistant with real-time streaming, RAG pipeline, and semantic search over 500k documents.",
    tech: ["Next.js", "GPT-4o", "Pinecone", "Prisma"],
    year: "2024",
    url:  "https://mjtribute.vercel.app/",
    accent: "from-ash-900 via-ash-800 to-ash-900",
  },
  {
    id: "orbit",
    num: "02",
    title: "Orbit API",
    desc: "Distributed REST & GraphQL API handling 50k req/s with Redis caching, Postgres sharding, and zero-downtime deploys.",
    tech: ["Node.js", "PostgreSQL", "Redis", "Docker"],
    year: "2024",
    url:  "#",
    accent: "from-black via-ash-900 to-black",
  },
  {
    id: "parallax",
    num: "03",
    title: "Parallax OS",
    desc: "Browser-based 3D file manager built in WebAssembly + C++. Drag, drop, and navigate your filesystem in 3D space.",
    tech: ["C++", "WebAssembly", "WebGL", "Three.js"],
    year: "2023",
    url:  "#",
    accent: "from-ash-800 via-ash-900 to-black",
  },
  {
    id: "vanta",
    num: "04",
    title: "Vanta ML",
    desc: "Real-time anomaly detection platform. Custom PyTorch model achieving 97.3% accuracy on streaming sensor data.",
    tech: ["Python", "PyTorch", "FastAPI", "Kafka"],
    year: "2023",
    url:  "#",
    accent: "from-black via-ash-800 to-ash-900",
  },
  {
    id: "cipher",
    num: "05",
    title: "Cipher UI",
    desc: "Open-source React component library with 60+ accessible components, used by 1.2k developers worldwide.",
    tech: ["React", "TypeScript", "Storybook", "Radix"],
    year: "2023",
    url:  "#",
    accent: "from-ash-900 via-black to-ash-800",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="project-card-inner flex-shrink-0 relative w-[280px] md:w-[320px] h-[480px] overflow-hidden cursor-none group bg-black"
      style={{ border: "1px solid rgba(255,255,255,0.07)" }}
      data-hover
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} transition-all duration-700 ${hovered ? "scale-110" : "scale-100"}`} />

      {/* Typographic Thumbnail (The Title as Art) */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none z-0">
        <h2 
          className={`font-display font-black uppercase text-center text-white leading-[0.8] tracking-tighter w-[140%] transition-all duration-1000 ease-out ${
            hovered ? "scale-105 opacity-[0.12]" : "scale-100 opacity-[0.03]"
          }`}
          style={{ 
            fontSize: "clamp(4.5rem, 6rem, 7rem)", 
            wordWrap: "break-word" 
          }}
          aria-hidden="true"
        >
          {project.title}
        </h2>
      </div>

      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-10 transition-opacity duration-500 group-hover:opacity-20 pointer-events-none z-0"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Scanline */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30 z-0"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.2) 3px, rgba(0,0,0,0.2) 4px)",
        }}
      />

      {/* Number */}
      <div className="absolute top-6 left-6 z-10 mix-blend-overlay pointer-events-none">
        <span className="font-display text-[5rem] font-bold text-white/30 leading-none select-none">
          {project.num}
        </span>
      </div>

      {/* Year tag */}
      <div className="absolute top-6 right-6 z-10 pointer-events-none">
        <span className="font-body text-[9px] tracking-[0.3em] text-white/50 uppercase bg-black/50 backdrop-blur-sm px-3 py-1 border border-white/10">
          {project.year}
        </span>
      </div>

      {/* Diagonal accent line */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5 z-0"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0) 40%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 60%)",
          backgroundSize: "400% 400%",
          animation: hovered ? "shimmer 1.5s ease-in-out" : "none",
        }}
      />

      {/* Content overlay — slides up on hover */}
      <div
        className={`absolute bottom-0 left-0 right-0 z-20 p-6 transition-all duration-500 ease-out ${
          hovered ? "translate-y-0" : "translate-y-[45%]"
        }`}
        style={{
          background: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.8) 60%, transparent 100%)",
        }}
      >
        <h3 className="font-display text-2xl font-bold text-white tracking-tight mb-3">
          {project.title}
        </h3>

        <p
          className={`font-body text-xs leading-relaxed text-ash-300 mb-4 transition-all duration-500 ${
            hovered ? "opacity-100 max-h-24" : "opacity-0 max-h-0"
          } overflow-hidden`}
        >
          {project.desc}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="font-body text-[9px] tracking-[0.15em] uppercase text-ash-400 border border-white/20 bg-black/50 px-2 py-1">
              {t}
            </span>
          ))}
        </div>

        <a
          href={project.url}
          className="inline-flex items-center gap-3 font-body text-[10px] tracking-[0.25em] uppercase text-white hover:text-ash-300 transition-colors group/link"
          data-hover
        >
          <span className="w-5 h-px bg-white group-hover/link:w-10 transition-all duration-300" />
          View Project
        </a>
      </div>

      {/* Corner brackets on hover */}
      <div className={`absolute inset-3 pointer-events-none transition-opacity duration-300 z-10 ${hovered ? "opacity-100" : "opacity-0"}`}>
        <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/50" />
        <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/50" />
        <span className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/50" />
        <span className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/50" />
      </div>
    </motion.div>
  );
}

export function Projects() {
  const sectionRef  = useRef<HTMLElement>(null);
  const stripRef    = useRef<HTMLDivElement>(null);
  const headerRef   = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  // Drag-to-scroll
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX]         = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (stripRef.current?.offsetLeft ?? 0));
    setScrollLeft(stripRef.current?.scrollLeft ?? 0);
  };
  const onMouseUp   = () => setIsDragging(false);
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !stripRef.current) return;
    e.preventDefault();
    const x = e.pageX - (stripRef.current.offsetLeft ?? 0);
    stripRef.current.scrollLeft = scrollLeft - (x - startX) * 1.4;
  };

  return (
    <section id="projects" ref={sectionRef} className="bg-black py-32 border-t border-white/5 overflow-hidden">

      {/* Header */}
      <div ref={headerRef} className="px-8 md:px-20 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex items-end justify-between"
        >
          <div>
            <p className="font-body text-[10px] tracking-[0.35em] uppercase text-ash-500 flex items-center gap-3 mb-4">
              <span className="hr-accent" /> Chapter III — Filmography
            </p>
            <h2 className="font-display text-[clamp(2rem,4vw,4rem)] font-bold text-white tracking-tight">
              Selected Work.
            </h2>
          </div>
          <p className="font-body text-[10px] tracking-[0.2em] text-ash-600 uppercase hidden md:block">
            Drag to explore →
          </p>
        </motion.div>
      </div>

      {/* Horizontal scroll strip */}
      <div
        ref={stripRef}
        className={`flex gap-5 overflow-x-auto px-8 md:px-20 pb-4 ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onMouseMove={onMouseMove}
      >
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}

        {/* "More coming" card */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex-shrink-0 w-[200px] h-[480px] border border-dashed border-white/10 flex items-center justify-center relative overflow-hidden bg-black"
        >
           {/* Scanline for the empty card */}
          <div
            className="absolute inset-0 pointer-events-none opacity-30"
            style={{
              backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.2) 3px, rgba(0,0,0,0.2) 4px)",
            }}
          />
          <p className="font-body text-[9px] tracking-[0.25em] text-ash-600 uppercase text-center px-6 relative z-10">
            More<br />coming<br />soon
          </p>
        </motion.div>
      </div>
    </section>
  );
}