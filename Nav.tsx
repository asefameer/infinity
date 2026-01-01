"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Nav() {
  const navRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 100], [1, 0.95]);
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0.8)"]
  );

  return (
    <motion.nav
      ref={navRef}
      style={{ opacity, backgroundColor }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 backdrop-blur-sm"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.a
            href="/"
            className="text-xl font-bold tracking-wider"
            whileHover={{ scale: 1.05 }}
            data-cursor-hover
          >
            INFINITY
          </motion.a>
          <div className="hidden md:flex items-center gap-8">
            <a href="#nova" className="text-sm tracking-wide hover:text-white/80 transition-colors" data-cursor-hover>
              NOVA
            </a>
            <a href="#live" className="text-sm tracking-wide hover:text-white/80 transition-colors" data-cursor-hover>
              LIVE THE MOMENT
            </a>
            <a href="#xforce" className="text-sm tracking-wide hover:text-white/80 transition-colors" data-cursor-hover>
              XFORCE
            </a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

