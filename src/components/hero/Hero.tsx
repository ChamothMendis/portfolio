"use client";

import { useRef, useMemo, useEffect, useState, Suspense } from "react";
import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber";
import { motion } from "framer-motion";
import * as THREE from "three";

// ⚠️ REPLACE THIS URL WITH THE PATH TO YOUR ACTUAL IMAGE 
const BOSS_IMAGE_URL = "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop";

/* ══════════════════════════════════════════════════════
   SHADER: The Boss Portrait (Chromatic Aberration + Luma)
══════════════════════════════════════════════════════ */
function BossPortrait() {
  const meshRef = useRef<THREE.Mesh>(null);
  const mouse = useRef(new THREE.Vector2(0, 0));
  const targetMouse = useRef(new THREE.Vector2(0, 0));
  const velocity = useRef(0);
  
  const { viewport, size } = useThree();
  const texture = useLoader(THREE.TextureLoader, BOSS_IMAGE_URL);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      targetMouse.current.x = (e.clientX / size.width) * 2 - 1;
      targetMouse.current.y = -(e.clientY / size.height) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [size]);

  const mat = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uTexture: { value: texture },
      uTime:    { value: 0 },
      uMouse:   { value: new THREE.Vector2(0, 0) },
      uVelocity:{ value: 0 }, // Drives the RGB split
    },
    vertexShader: `
      varying vec2 vUv;
      uniform vec2 uMouse;
      void main() {
        vUv = uv;
        vec3 pos = position;
        
        // Fluid, premium tilt
        pos.x += uMouse.x * 0.15;
        pos.y += uMouse.y * 0.15;
        
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uTexture;
      uniform float uTime;
      uniform vec2 uMouse;
      uniform float uVelocity;
      varying vec2 vUv;

      float rand(vec2 n) { 
        return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
      }

      void main() {
        vec2 uv = vUv;
        
        // --- Velocity-Based Chromatic Aberration (RGB Split) ---
        // The faster the mouse moves, the wider the color split
        float splitAmount = uVelocity * 0.1; 
        
        vec4 colorR = texture2D(uTexture, vec2(uv.x + splitAmount, uv.y));
        vec4 colorG = texture2D(uTexture, uv);
        vec4 colorB = texture2D(uTexture, vec2(uv.x - splitAmount, uv.y));

        vec3 texColor = vec3(colorR.r, colorG.g, colorB.b);

        // --- Grayscale & Premium Contrast ---
        float luma = dot(texColor, vec3(0.299, 0.587, 0.114));
        float contrastLuma = smoothstep(0.2, 0.8, luma); 

        // --- Edge Fading (Vignette for the texture) ---
        float edgeAlpha = smoothstep(0.0, 0.15, uv.x) * smoothstep(1.0, 0.85, uv.x) * smoothstep(0.0, 0.15, uv.y) * smoothstep(1.0, 0.85, uv.y);

        // Subtle film grain
        float staticNoise = rand(uv + uTime) * 0.08;
        vec3 finalColor = vec3(contrastLuma) - staticNoise;

        gl_FragColor = vec4(finalColor, edgeAlpha * colorG.a);
      }
    `,
    transparent: true,
  }), [texture]);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Calculate mouse velocity for the RGB split effect
    const dx = targetMouse.current.x - mouse.current.x;
    const dy = targetMouse.current.y - mouse.current.y;
    velocity.current = Math.sqrt(dx * dx + dy * dy);
    
    // Ease mouse position
    mouse.current.x += dx * 0.08;
    mouse.current.y += dy * 0.08;

    mat.uniforms.uTime.value = state.clock.elapsedTime;
    mat.uniforms.uMouse.value.copy(mouse.current);
    mat.uniforms.uVelocity.value = velocity.current;
  });

  // Keep a clean portrait aspect ratio
  const height = viewport.height * 0.85;
  const width = height * 0.75;

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <planeGeometry args={[width, height, 64, 64]} />
      <primitive object={mat} attach="material" />
    </mesh>
  );
}

/* ══════════════════════════════════════════════════════
   Data Grid: Architectural Point Cloud
══════════════════════════════════════════════════════ */
function DataGrid() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 2000;
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;     // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30; // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20 - 5; // z
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    // Slow, imposing rotation of the entire data field
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.03} 
        color="#ffffff" 
        transparent 
        opacity={0.3} 
        sizeAttenuation={true} 
      />
    </points>
  );
}

/* ══════════════════════════════════════════════════════
   HERO - The Deep Matrix Concept
══════════════════════════════════════════════════════ */
export default function Hero() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setTimeout(() => setReady(true), 150);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#050505] text-white selection:bg-white selection:text-black font-sans">

      {/* 1. DEEP BACKGROUND TYPOGRAPHY (Ghosted Outline) */}
      <div className="absolute inset-0 z-0 flex flex-col justify-center items-center pointer-events-none opacity-20">
        <h1 className="text-[clamp(6rem,15vw,20rem)] font-black leading-[0.8] tracking-tighter uppercase text-transparent [-webkit-text-stroke:2px_white] whitespace-nowrap">
          CHAMOTH
        </h1>
        <h1 className="text-[clamp(6rem,15vw,20rem)] font-black leading-[0.8] tracking-tighter uppercase text-transparent [-webkit-text-stroke:2px_white] whitespace-nowrap ml-12 md:ml-32">
          MENDIS
        </h1>
      </div>

      {/* 2. 3D CANVAS (Portrait & Data Grid) */}
      <div className="absolute inset-0 z-10 cursor-crosshair">
        <Canvas camera={{ position: [0, 0, 7], fov: 60 }} gl={{ antialias: true, alpha: true }}>
          <DataGrid />
          <Suspense fallback={null}>
            <BossPortrait />
          </Suspense>
        </Canvas>
      </div>

      {/* 3. FOREGROUND HUD & CONTENT */}
      <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between p-6 md:p-10">
        
        {/* Top Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.2 }}
          className="flex justify-between items-start font-mono text-[10px] tracking-[0.2em] text-white/60 uppercase"
        >
          <div className="flex flex-col gap-1">
            <span>SYS.STATUS // <span className="text-white animate-pulse">ONLINE</span></span>
            <span>VER_1.0.4</span>
          </div>
          <div className="flex flex-col gap-1 text-right">
            <span>LAT: 06.9271</span>
            <span>LNG: 79.8612</span>
          </div>
        </motion.div>

        {/* Center Badge Overlay */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }} animate={ready ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1, delay: 0.6 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-[20vh] md:mt-[30vh]"
        >
          <div className="backdrop-blur-md bg-black/40 border border-white/20 p-4 md:p-6 text-center">
            <h2 className="font-mono text-[10px] md:text-xs tracking-[0.4em] text-white font-bold mb-2">
              LEAD ENGINEER
            </h2>
            <p className="font-mono text-[8px] md:text-[9px] tracking-widest text-white/50 max-w-[200px]">
              CONSTRUCTING UNCOMPROMISING SYSTEMS IN THE DIGITAL VOID.
            </p>
          </div>
        </motion.div>

        {/* Bottom Footer Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.4 }}
          className="flex justify-between items-end pointer-events-auto"
        >
          <a href="#initiate" className="group flex items-center gap-4 hover:text-white/70 transition-colors">
            <span className="font-mono text-[10px] tracking-widest uppercase border border-white/30 px-6 py-3 group-hover:bg-white group-hover:text-black transition-all">
              [ INITIATE ]
            </span>
          </a>

          <a href="#connect" className="group flex items-center gap-4 hover:text-white/70 transition-colors">
            <span className="font-mono text-[10px] tracking-widest uppercase border border-white/30 px-6 py-3 group-hover:bg-white group-hover:text-black transition-all">
              [ CONNECT ]
            </span>
          </a>
        </motion.div>

      </div>

      {/* Subtle Scanline / Noise Overlay */}
      <div className="absolute inset-0 z-30 pointer-events-none opacity-[0.04] mix-blend-overlay"
        style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }} 
      />
    </section>
  );
}