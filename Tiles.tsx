"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const tiles = [
  {
    id: "nova-tile",
    title: "NOVA",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=600&fit=crop",
    href: "#nova",
  },
  {
    id: "live-tile",
    title: "LIVE THE MOMENT",
    imageUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&h=600&fit=crop",
    href: "#live",
  },
  {
    id: "xforce-tile",
    title: "XFORCE",
    imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=600&fit=crop",
    href: "#xforce",
  },
  {
    id: "infinity-tile",
    title: "INFINITY",
    imageUrl: "https://images.unsplash.com/photo-1557683316-973673baf926?w=600&h=600&fit=crop",
    href: "#",
  },
];

export default function Tiles() {
  return (
    <section className="relative py-32 bg-black">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {tiles.map((tile, index) => (
            <TileCard key={tile.id} tile={tile} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TileCard({
  tile,
  index,
}: {
  tile: typeof tiles[0];
  index: number;
}) {
  const tileRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const tile = tileRef.current;
    if (!tile) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = tile.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      tile.style.setProperty("--mouse-x", `${x}%`);
      tile.style.setProperty("--mouse-y", `${y}%`);
    };

    tile.addEventListener("mousemove", handleMouseMove);

    return () => {
      tile.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <motion.a
      ref={tileRef}
      href={tile.href}
      className="group relative aspect-square overflow-hidden border border-white/10 bg-black/50 hover:border-white/30 transition-all duration-500"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      data-cursor-hover
      style={
        {
          "--mouse-x": "50%",
          "--mouse-y": "50%",
        } as React.CSSProperties
      }
    >
      {/* Glow effect on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(255, 255, 255, 0.15) 0%, transparent 50%)`,
        }}
      />

      {/* Image */}
      <div className="absolute inset-0">
        <Image
          src={tile.imageUrl}
          alt={tile.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6">
        <h3 className="text-2xl md:text-3xl font-bold mb-4 text-center tracking-tight">
          {tile.title}
        </h3>
        <motion.span
          className="text-sm uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={{ y: 10 }}
          whileHover={{ y: 0 }}
        >
          OPEN
        </motion.span>
      </div>
    </motion.a>
  );
}

