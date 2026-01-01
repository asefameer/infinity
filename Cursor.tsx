"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const isHovering = useRef(false);
  const magneticTarget = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let dotX = 0;
    let dotY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Magnetic effect for primary CTAs
      if (magneticTarget.current) {
        const rect = magneticTarget.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.sqrt(
          Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
        );
        const maxDistance = 100;
        
        if (distance < maxDistance) {
          const strength = (1 - distance / maxDistance) * 0.3;
          mouseX += (centerX - e.clientX) * strength;
          mouseY += (centerY - e.clientY) * strength;
        }
      }
    };

    const animate = () => {
      // Smooth cursor follow
      cursorX += (mouseX - cursorX) * 0.1;
      cursorY += (mouseY - cursorY) * 0.1;
      
      // Dot follows faster
      dotX += (mouseX - dotX) * 0.3;
      dotY += (mouseY - dotY) * 0.3;

      cursor.style.transform = `translate(${cursorX - 20}px, ${cursorY - 20}px)`;
      dot.style.transform = `translate(${dotX - 4}px, ${dotY - 4}px)`;

      requestAnimationFrame(animate);
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverTarget = target.closest("a, button, [data-cursor-hover]") as HTMLElement;
      const isPrimary = hoverTarget?.closest("[data-cursor-magnetic]") || 
                       hoverTarget?.classList.contains("bg-white");
      
      if (hoverTarget) {
        isHovering.current = true;
        cursor.style.width = "60px";
        cursor.style.height = "60px";
        cursor.style.borderColor = "rgba(255, 255, 255, 0.5)";
        
        if (isPrimary) {
          magneticTarget.current = hoverTarget;
        }
      }
    };

    const handleMouseLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverTarget = target.closest("a, button, [data-cursor-hover]");
      
      if (hoverTarget) {
        isHovering.current = false;
        cursor.style.width = "40px";
        cursor.style.height = "40px";
        cursor.style.borderColor = "rgba(255, 255, 255, 0.3)";
        magneticTarget.current = null;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseenter", handleMouseEnter, true);
    document.addEventListener("mouseleave", handleMouseLeave, true);

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleMouseEnter, true);
      document.removeEventListener("mouseleave", handleMouseLeave, true);
    };
  }, []);

  return (
    <>
      <motion.div
        ref={cursorRef}
        className="hidden md:block fixed top-0 left-0 w-10 h-10 rounded-full border border-white/30 pointer-events-none z-[10000] mix-blend-difference"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
      <motion.div
        ref={dotRef}
        className="hidden md:block fixed top-0 left-0 w-2 h-2 rounded-full bg-white pointer-events-none z-[10001] mix-blend-difference"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </>
  );
}

