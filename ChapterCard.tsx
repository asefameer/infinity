"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface ChapterCardProps {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  theme: "futuristic" | "lifestyle" | "performance";
  watermark: string;
  stats: Array<{ label: string; value: string }>;
  mediaUrl: string;
}

const themeStyles = {
  futuristic: {
    bgGradient: "from-cyan-900/20 via-purple-900/20 to-pink-900/20",
    accent: "text-cyan-400",
    border: "border-cyan-500/20",
  },
  lifestyle: {
    bgGradient: "from-amber-900/20 via-orange-900/20 to-red-900/20",
    accent: "text-amber-400",
    border: "border-amber-500/20",
  },
  performance: {
    bgGradient: "from-blue-900/20 via-indigo-900/20 to-violet-900/20",
    accent: "text-blue-400",
    border: "border-blue-500/20",
  },
};

export default function ChapterCard({
  id,
  title,
  subtitle,
  description,
  theme,
  watermark,
  stats,
  mediaUrl,
}: ChapterCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const styles = themeStyles[theme];

  useEffect(() => {
    const card = cardRef.current;
    const media = mediaRef.current;
    if (!card || !media) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      media.style.transform = `translate(${(x - 50) * 0.1}%, ${(y - 50) * 0.1}%) scale(1.05)`;
    };

    const handleMouseLeave = () => {
      if (media) {
        media.style.transform = "translate(0, 0) scale(1)";
      }
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      id={id}
      ref={cardRef}
      className={`min-h-screen flex items-center justify-center relative overflow-hidden border-t ${styles.border}`}
    >
      {/* Background gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${styles.bgGradient} opacity-50`} />

      {/* Watermark */}
      <div className="absolute top-1/2 left-8 -translate-y-1/2 text-[200px] font-bold text-white/5 select-none">
        {watermark}
      </div>

      <div className="container mx-auto px-6 py-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <p className={`text-sm uppercase tracking-[0.3em] ${styles.accent}`}>
                {subtitle}
              </p>
              <h2 className="text-7xl md:text-8xl font-bold tracking-tight leading-none">
                {title}
              </h2>
              <p className="text-lg text-white/70 max-w-md leading-relaxed">
                {description}
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="border border-white/10 p-4 bg-black/30 backdrop-blur-sm"
                >
                  <p className="text-3xl font-bold mb-1">{stat.value}</p>
                  <p className="text-xs uppercase tracking-wider text-white/60">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex gap-4 pt-4">
              <motion.a
                href={`#${id}`}
                className="px-8 py-4 bg-white text-black font-semibold uppercase tracking-wider text-sm hover:bg-white/90 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-cursor-hover
                data-cursor-magnetic
              >
                Explore
              </motion.a>
              <motion.a
                href={`#${id}`}
                className="px-8 py-4 border border-white/30 font-semibold uppercase tracking-wider text-sm hover:border-white/50 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-cursor-hover
              >
                Learn More
              </motion.a>
            </div>
          </motion.div>

          {/* Right media */}
          <motion.div
            ref={mediaRef}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-[4/3] overflow-hidden rounded-sm"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
            <Image
              src={mediaUrl}
              alt={title}
              fill
              className="object-cover transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

