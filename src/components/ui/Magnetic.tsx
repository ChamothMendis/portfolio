"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
  as?: "a" | "button" | "div";
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
}

export function Magnetic({
  children,
  strength = 0.35,
  className = "",
  as: Tag = "div",
  href,
  onClick,
  target,
  rel,
}: MagneticProps) {
  const ref  = useRef<HTMLElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    setPos({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    });
  };

  const onLeave = () => setPos({ x: 0, y: 0 });

  const props: Record<string, unknown> = {
    ref,
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    className: `inline-block ${className}`,
    ...(href   ? { href, target, rel } : {}),
    ...(onClick ? { onClick } : {}),
  };

  return (
    // @ts-expect-error dynamic tag
    <Tag {...props} data-hover>
      <motion.span
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
        className="block"
      >
        {children}
      </motion.span>
    </Tag>
  );
}
