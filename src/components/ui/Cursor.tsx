"use client";

import { useEffect, useRef } from "react";

export function Cursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;
    let mouseX = 0, mouseY = 0;
    let isHovering = false;
    let isClicking = false;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onDown = () => {
      isClicking = true;
      ringRef.current?.classList.add("clicking");
    };
    const onUp = () => {
      isClicking = false;
      ringRef.current?.classList.remove("clicking");
    };

    const checkHover = (e: MouseEvent) => {
      const el = e.target as Element;
      const hoverable = el.closest('a, button, [data-hover], .skill-pill, .project-card-inner');
      if (hoverable && !isHovering) {
        isHovering = true;
        ringRef.current?.classList.add("hovering");
      } else if (!hoverable && isHovering) {
        isHovering = false;
        ringRef.current?.classList.remove("hovering");
      }
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mousemove", checkHover);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);

    const loop = () => {
      // Dot follows instantly
      dotX = mouseX;
      dotY = mouseY;
      // Ring lerps behind
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;

      if (dotRef.current) {
        dotRef.current.style.left  = dotX + "px";
        dotRef.current.style.top   = dotY + "px";
      }
      if (ringRef.current) {
        ringRef.current.style.left = ringX + "px";
        ringRef.current.style.top  = ringY + "px";
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mousemove", checkHover);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div id="cursor-dot"  ref={dotRef}  />
      <div id="cursor-ring" ref={ringRef} />
    </>
  );
}
