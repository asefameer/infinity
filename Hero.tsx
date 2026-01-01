"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";

const subBrands = ["NOVA", "LIVE THE MOMENT", "XFORCE"];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const y = useTransform(scrollY, [0, 500], [0, 100]);

  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;

    // Animate letter spacing on scroll
    const handleScroll = () => {
      const scrollProgress = Math.min(window.scrollY / 500, 1);
      const letterSpacing = 0.05 + scrollProgress * 0.1;
      title.style.letterSpacing = `${letterSpacing}em`;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.section
      ref={heroRef}
      style={{ opacity, y }}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-32"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black/80" />

      {/* Main title */}
      <div className="relative z-10 text-center mb-16">
        <motion.h1
          ref={titleRef}
          className="text-[clamp(4rem,15vw,12rem)] font-bold tracking-[0.05em] leading-none mb-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          INFINITY
        </motion.h1>
        <motion.p
          className="text-2xl md:text-4xl font-light tracking-[0.2em] uppercase text-white/60"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        >
          PLATFORM
        </motion.p>
      </div>

      {/* Feature reel */}
      <motion.div
        className="relative w-full max-w-4xl mx-auto mb-16 aspect-video overflow-hidden border border-white/10 group"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-white/40 text-sm uppercase tracking-wider">
            Feature Reel
          </p>
        </div>
        {/* Placeholder for video/gif */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&h=600&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110" />
      </motion.div>

      {/* Sub-brand pills */}
      <motion.div
        className="flex flex-wrap items-center justify-center gap-4 mb-32"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        {subBrands.map((brand, index) => (
          <motion.span
            key={brand}
            className="px-6 py-3 border border-white/20 text-sm uppercase tracking-wider hover:border-white/40 hover:bg-white/5 transition-all cursor-pointer"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            data-cursor-hover
          >
            {brand}
          </motion.span>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <motion.div
          className="w-6 h-10 border border-white/30 rounded-full flex items-start justify-center p-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

