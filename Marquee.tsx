"use client";

import { motion } from "framer-motion";

const items = ["INFINITY", "NOVA", "LIVE THE MOMENT", "XFORCE"];

export default function Marquee() {
  // Calculate approximate width of one set
  const itemWidth = items.reduce((acc, item) => acc + item.length * 8 + 32, 0) + 16; // rough estimate
  
  return (
    <div className="fixed top-[73px] left-0 right-0 z-40 bg-black/90 border-b border-white/10 overflow-hidden">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: [0, -itemWidth],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 20,
            ease: "linear",
          },
        }}
      >
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-8 px-8">
            {items.map((item, j) => (
              <span
                key={`${i}-${j}`}
                className="text-xs font-medium tracking-[0.2em] text-white/60 uppercase"
              >
                {item}
              </span>
            ))}
            <span className="text-xs font-medium tracking-[0.2em] text-white/60">
              •
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

