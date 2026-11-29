"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

export default function Slideshow({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const show = useCallback(
    (index: number) => {
      setActive(((index % projects.length) + projects.length) % projects.length);
    },
    [projects.length],
  );

  /* Auto-advance */
  useEffect(() => {
    if (paused || projects.length <= 1) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      show(active + 1);
    }, 5000);
    return () => clearInterval(id);
  }, [active, paused, show, projects.length]);

  const current = projects[active];

  /* Touch swipe */
  const swipeRef = useRef<{ x: number; y: number } | null>(null);

  return (
    <aside
      className="self-start min-w-0"
      aria-label="Project preview"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        ref={containerRef}
        className="relative aspect-video overflow-hidden rounded-[10px] border border-rule bg-soft shadow-[0_2px_5px_#00000008] touch-pan-y"
        onPointerDown={(e) => {
          if (e.pointerType !== "touch" || !e.isPrimary || (e.target as HTMLElement).closest("a"))
            return;
          swipeRef.current = { x: e.clientX, y: e.clientY };
          containerRef.current?.setPointerCapture(e.pointerId);
        }}
        onPointerUp={(e) => {
          if (!swipeRef.current) return;
          const dx = e.clientX - swipeRef.current.x;
          const dy = e.clientY - swipeRef.current.y;
          swipeRef.current = null;
          if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy)) {
            show(active + (dx < 0 ? 1 : -1));
          }
        }}
        onPointerCancel={() => {
          swipeRef.current = null;
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            show(active - 1);
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            show(active + 1);
          }
        }}
        tabIndex={0}
        role="region"
        aria-label="Featured project slideshow"
      >
        <Image
          src={current.image}
          alt={current.imageAlt}
          fill
          className="object-contain select-none pointer-events-none"
          priority
        />
        <Link
          href={`/projects/${current.slug}`}
          className="
            absolute bottom-2 left-1/2 -translate-x-1/2
            grid place-items-center min-h-[44px] whitespace-nowrap
            no-underline text-ink
            bg-gradient-to-br from-[#ffffffdb] to-[#ffffff91]
            border border-[#ffffffd9]
            shadow-[inset_0_1px_0_#fffe,0_2px_8px_#1112]
            backdrop-blur-[12px] backdrop-saturate-[1.35]
            hover:from-[#fffffff7] hover:to-[#ffffffbf]
            px-3.5 py-1.5 rounded-3xl
          "
        >
          View work
        </Link>
      </div>
    </aside>
  );
}
