"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ChapterCard from "./ChapterCard";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    id: "nova",
    title: "NOVA",
    subtitle: "Futuristic launches & drops",
    description: "Cutting-edge releases. Cosmic design. Neon aesthetics.",
    theme: "futuristic",
    watermark: "01",
    stats: [
      { label: "Launches", value: "24" },
      { label: "Drops", value: "156" },
      { label: "Community", value: "12K" },
    ],
    mediaUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop",
  },
  {
    id: "live",
    title: "LIVE THE MOMENT",
    subtitle: "Stories & highlights",
    description: "Capture memories. Share experiences. Live authentically.",
    theme: "lifestyle",
    watermark: "02",
    stats: [
      { label: "Stories", value: "1.2K" },
      { label: "Highlights", value: "89" },
      { label: "Moments", value: "∞" },
    ],
    mediaUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=600&fit=crop",
  },
  {
    id: "xforce",
    title: "XFORCE",
    subtitle: "Performance & tracking",
    description: "Train smarter. Track progress. Push limits.",
    theme: "performance",
    watermark: "03",
    stats: [
      { label: "Workouts", value: "5.4K" },
      { label: "PRs", value: "342" },
      { label: "Active", value: "8.1K" },
    ],
    mediaUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
  },
];

export default function ChapterRail() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !pinRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=300%",
        pin: pinRef.current,
        pinSpacing: true,
        anticipatePin: 1,
      });

      // Animate each chapter card
      chapters.forEach((chapter, index) => {
        const card = document.getElementById(chapter.id);
        if (!card) return;

        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 100,
            scale: 0.95,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              end: "top 20%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <div ref={pinRef} className="relative">
        {chapters.map((chapter) => (
          <ChapterCard key={chapter.id} {...chapter} />
        ))}
      </div>
    </div>
  );
}

